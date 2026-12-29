<?php
/**
 * send.php — приёмник заявок со статического сайта krasim72.ru.
 *
 * Кладётся в корень хостинга (рядом с index.html). PHP 7.4+, расширения не требуются.
 * Формы сайта шлют POST multipart/form-data на /send.php с полем «form»:
 *   lead        — заявка: variant, name, contact, service, description, file[] (до 5 файлов по 10 МБ)
 *   callback    — обратный звонок: name, phone
 *   cooperation — сотрудничество: name, phone
 *   director    — письмо директору: name, reason, comment
 * Ответ — JSON: {"ok":true,"message":"…"} или {"ok":false,"error":"…"}.
 *
 * Настройки можно переопределить файлом send.config.php рядом со скриптом
 * (см. send.config.example.php): там же задаются данные SMTP, если хостинг
 * не отправляет почту штатной функцией mail().
 */

declare(strict_types=1);

mb_internal_encoding('UTF-8');

// ==== Настройки по умолчанию ====
$CONFIG = [
    // От чьего имени приходят письма — почтовый ящик на хостинге.
    'mail_from'       => 'site@okno72.ru',
    'mail_from_name'  => 'Сайт «Полимерные покрытия»',
    // Куда приходят заявки. Для тестов указан ваш адрес; потом замените на рабочий.
    'mail_to'         => 'dmitriy7444@mail.ru',
    'subject_prefix'  => '[krasim72.ru]',

    // 'mail' — штатная функция mail() хостинга; 'smtp' — прямая отправка (см. send.config.example.php).
    'send_mode'       => 'mail',
    // Используется только при send_mode = 'smtp'; все ключи обязательны вместе.
    'smtp'            => [
        'host'      => '',
        'port'      => 465,
        // 'ssl' (обычно порт 465), 'tls' (STARTTLS, обычно 587) или '' без шифрования.
        'secure'    => 'ssl',
        'user'      => '',
        'password'  => '',
    ],

    // Домены сайта: заявки с чужих Origin/Referer отклоняются. Хост, с которого открыт сам
    // send.php, разрешён всегда — сайт может лежать и на другом домене (тестовый домен хостинга).
    // Пусто — не проверять.
    'site_hosts'      => ['krasim72.ru', 'okno72.ru'],
    // Дополнительные разрешённые источники целиком, например 'http://localhost:3000'.
    'allowed_origins' => [],

    // Файлы — те же лимиты, что в форме на сайте.
    'max_files'       => 5,
    'max_file_size'   => 10 * 1024 * 1024,
    'allowed_ext'     => ['jpg', 'jpeg', 'png', 'webp', 'pdf', 'doc', 'docx', 'xls', 'xlsx'],

    // Защита от роботов: поле-ловушка «website» и лимит заявок с одного IP.
    'rate_limit'      => 10,
    'rate_window'     => 600,

    // Папка технических логов рядом со скриптом (внутри создаётся .htaccess с запретом доступа).
    'log_dir'         => __DIR__ . '/send-logs',
    'log_enabled'     => true,
];

// send.config.php возвращает массив — перекрывает значения выше.
if (is_file(__DIR__ . '/send.config.php')) {
    $override = require __DIR__ . '/send.config.php';
    if (is_array($override)) {
        $CONFIG = array_merge($CONFIG, $override);
    }
}

// ==== Помощники ====

function respond(array $data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

// Однострочное поле: без тегов и переносов, с обрезкой длины (идёт и в письмо, и в заголовки).
function clean_line($value, int $maxLen): string
{
    if (!is_string($value)) {
        return '';
    }
    $value = trim((string)preg_replace('/[\r\n\t]+/u', ' ', strip_tags($value)));
    return mb_substr($value, 0, $maxLen);
}

// Многострочное поле (описание, комментарий): переносы сохраняем.
function clean_multiline($value, int $maxLen): string
{
    if (!is_string($value)) {
        return '';
    }
    $value = str_replace("\r\n", "\n", trim(strip_tags($value)));
    return mb_substr($value, 0, $maxLen);
}

// Кодировка не-ASCII значений заголовков письма (RFC 2047) и параметров filename (RFC 5987).
function encode_mime_header(string $text): string
{
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

function ascii_fallback(string $name): string
{
    if (preg_match('/^[!-~]+$/', $name)) {
        return $name;
    }
    if (function_exists('iconv')) {
        $converted = @iconv('UTF-8', 'ASCII//TRANSLIT', $name);
        if (is_string($converted)) {
            $name = $converted;
        }
    }
    return preg_replace('/[^!-~]+/', '_', $name) ?? 'file';
}

function ensure_log_dir(string $dir): void
{
    if (is_dir($dir)) {
        return;
    }
    @mkdir($dir, 0755, true);
    // Закрываем папку логов от чтения из веба (Apache 2.4).
    @file_put_contents($dir . '/.htaccess', "Require all denied\n");
}

function log_write(array $CONFIG, string $event, string $details = ''): void
{
    if (empty($CONFIG['log_enabled'])) {
        return;
    }
    ensure_log_dir($CONFIG['log_dir']);
    $line = sprintf(
        "[%s] %s ip=%s %s\n",
        date('Y-m-d H:i:s'),
        $event,
        $_SERVER['REMOTE_ADDR'] ?? '-',
        $details
    );
    @file_put_contents($CONFIG['log_dir'] . '/send-' . date('Y-m') . '.log', $line, FILE_APPEND | LOCK_EX);
}

// Простой лимит: не больше rate_limit заявок за rate_window секунд с одного IP.
function rate_limit_ok(array $CONFIG, string $ip): bool
{
    $limit = (int)($CONFIG['rate_limit'] ?? 0);
    if ($limit <= 0) {
        return true;
    }
    $window = max(60, (int)($CONFIG['rate_window'] ?? 600));
    ensure_log_dir($CONFIG['log_dir']);
    $file = $CONFIG['log_dir'] . '/rate-' . md5($ip) . '.json';
    $state = ['start' => time(), 'count' => 0];
    if (is_file($file)) {
        $saved = json_decode((string)file_get_contents($file), true);
        if (is_array($saved) && (int)($saved['start'] ?? 0) + $window > time()) {
            $state = $saved;
        }
    }
    $state['count'] = (int)($state['count'] ?? 0) + 1;
    @file_put_contents($file, json_encode($state), LOCK_EX);
    return $state['count'] <= $limit;
}

// Хост в нижнем регистре и без порта; IPv6 в квадратных скобках остаётся как есть.
function normalize_host(string $host): string
{
    $host = strtolower(trim($host));
    if ($host !== '' && $host[0] === '[') {
        return $host;
    }
    return (string)preg_replace('/:\d+$/', '', $host);
}

// Разрешён ли источник заявки (Origin или Referer): домены сайта и их www., хост, с которого
// открыт сам send.php, либо полный адрес из allowed_origins.
function origin_allowed(array $CONFIG, string $origin): bool
{
    $allowedOrigins = array_map('strtolower', (array)($CONFIG['allowed_origins'] ?? []));
    if (in_array(strtolower($origin), $allowedOrigins, true)) {
        return true;
    }
    $host = normalize_host((string)(parse_url($origin, PHP_URL_HOST) ?? ''));
    if ($host === '') {
        return false;
    }
    $allowedHosts = [];
    $configuredHosts = array_merge(
        (array)($CONFIG['site_hosts'] ?? []),
        [(string)($_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? '')]
    );
    foreach ($configuredHosts as $siteHost) {
        $siteHost = normalize_host((string)$siteHost);
        if ($siteHost !== '') {
            $allowedHosts[] = $siteHost;
            $allowedHosts[] = 'www.' . $siteHost;
        }
    }
    return in_array($host, $allowedHosts, true);
}

function mime_for_ext(string $ext): string
{
    $map = [
        'jpg'  => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png'  => 'image/png',
        'webp' => 'image/webp',
        'pdf'  => 'application/pdf',
        'doc'  => 'application/msword',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xls'  => 'application/vnd.ms-excel',
        'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];
    return $map[$ext] ?? 'application/octet-stream';
}

// Файлы заявки из $_FILES в едином виде. PHP складывает их по-разному: одна часть «file»
// даёт скаляры, «file[]» — массивы; несколько частей «file» не собрать вовсе (остаётся
// последняя), поэтому форма шлёт «file[]», а одиночный «file» тоже принимается.
function uploaded_files(): array
{
    if (empty($_FILES['file'])) {
        return [];
    }
    $item = (array)$_FILES['file'];
    if (!is_array($item['name'] ?? null)) {
        return [[
            'name' => (string)($item['name'] ?? ''),
            'tmp_name' => (string)($item['tmp_name'] ?? ''),
            'error' => (int)($item['error'] ?? UPLOAD_ERR_NO_FILE),
            'size' => (int)($item['size'] ?? 0),
        ]];
    }
    $files = [];
    foreach (array_keys($item['name']) as $index) {
        $files[] = [
            'name' => (string)($item['name'][$index] ?? ''),
            'tmp_name' => (string)($item['tmp_name'][$index] ?? ''),
            'error' => (int)($item['error'][$index] ?? UPLOAD_ERR_NO_FILE),
            'size' => (int)($item['size'][$index] ?? 0),
        ];
    }
    return $files;
}

// Собирает приложенные файлы заявки; при нарушении лимитов пишет $error и возвращает пустой массив.
function collect_files(array $CONFIG, string &$error = ''): array
{
    $files = [];
    foreach (uploaded_files() as $upload) {
        $originalName = $upload['name'];
        if ($upload['error'] === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        if (in_array($upload['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true)) {
            $error = 'Файл «' . basename($originalName) . '» слишком большой — пришлите его на почту.';
            return [];
        }
        if ($upload['error'] !== UPLOAD_ERR_OK) {
            $error = 'Не удалось загрузить файл «' . basename($originalName) . '».';
            return [];
        }
        $size = $upload['size'];
        if ($size <= 0) {
            continue;
        }
        if ($size > (int)$CONFIG['max_file_size']) {
            $error = 'Файл «' . basename($originalName) . '» больше 10 МБ — пришлите его на почту.';
            return [];
        }
        if (count($files) >= (int)$CONFIG['max_files']) {
            $error = 'Можно приложить не более ' . $CONFIG['max_files'] . ' файлов.';
            return [];
        }
        $tmpPath = $upload['tmp_name'];
        if ($tmpPath === '' || !is_uploaded_file($tmpPath)) {
            $error = 'Загрузка файла прошла некорректно.';
            return [];
        }
        $ext = strtolower((string)pathinfo($originalName, PATHINFO_EXTENSION));
        if (!in_array($ext, $CONFIG['allowed_ext'], true)) {
            $error = 'Тип файла «' . basename($originalName) . '» не поддерживается.';
            return [];
        }
        $files[] = [
            'name' => basename($originalName),
            'size' => $size,
            'mime' => mime_for_ext($ext),
            'data' => (string)file_get_contents($tmpPath),
        ];
    }
    return $files;
}

// Письмо: [заголовки без пустой строки на конце, тело]. Вложения — multipart/mixed.
// Важно: тело только во втором элементе — mail() отклоняет заголовки с двойным переносом.
function build_message(string $fromEmail, string $fromName, string $replyTo, string $subject, string $bodyText, array $files): array
{
    $eol = "\r\n";
    $headers = 'From: ' . encode_mime_header($fromName) . ' <' . $fromEmail . '>' . $eol;
    if ($replyTo !== '') {
        $headers .= 'Reply-To: ' . $replyTo . $eol;
    }
    $headers .= 'MIME-Version: 1.0' . $eol
        . 'X-Mailer: krasim72-send' . $eol;

    if (!$files) {
        $headers .= 'Content-Type: text/plain; charset=UTF-8' . $eol
            . 'Content-Transfer-Encoding: base64' . $eol;
        return [$headers, chunk_split(base64_encode($bodyText))];
    }

    $boundary = 'kr72_' . bin2hex(random_bytes(16));
    $headers .= 'Content-Type: multipart/mixed; boundary="' . $boundary . '"' . $eol;

    $textPart = 'Content-Type: text/plain; charset=UTF-8' . $eol
        . 'Content-Transfer-Encoding: base64' . $eol . $eol
        . chunk_split(base64_encode($bodyText));

    $body = '--' . $boundary . $eol . $textPart . $eol;
    foreach ($files as $file) {
        $safeName = ascii_fallback($file['name']);
        $body .= '--' . $boundary . $eol
            . 'Content-Type: ' . $file['mime'] . $eol
            . 'Content-Disposition: attachment; filename="' . $safeName . '"'
            . '; filename*=UTF-8\'\'' . rawurlencode($file['name']) . $eol
            . 'Content-Transfer-Encoding: base64' . $eol . $eol
            . chunk_split(base64_encode($file['data'])) . $eol;
    }
    $body .= '--' . $boundary . '--' . $eol;
    return [$headers, $body];
}

// Отправка через SMTP (fsockopen). Кратко: EHLO → [STARTTLS] → [AUTH LOGIN] → MAIL/RCPT/DATA → QUIT.
function smtp_send(array $smtp, string $fromEmail, string $toEmail, string $headers, string $body, string &$error = ''): bool
{
    $host = (string)($smtp['host'] ?? '');
    if ($host === '') {
        $error = 'SMTP: не задан хост сервера.';
        return false;
    }
    $secure = strtolower((string)($smtp['secure'] ?? ''));
    $transport = $secure === 'ssl' ? 'ssl://' : '';
    $socket = @fsockopen($transport . $host, (int)($smtp['port'] ?? 465), $errno, $errstr, 15);
    if (!$socket) {
        $error = "SMTP: не удалось подключиться к {$host} — {$errstr}";
        return false;
    }
    stream_set_timeout($socket, 15);

    $readResponse = function () use ($socket): string {
        $data = '';
        while (($line = fgets($socket, 515)) !== false) {
            $data .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return $data;
    };
    $check = function (string $response, array $expectedCodes, string $step) use (&$error): bool {
        $code = (int)substr($response, 0, 3);
        if (!in_array($code, $expectedCodes, true)) {
            $error = "SMTP ({$step}): " . trim($response);
            return false;
        }
        return true;
    };

    $greeting = $readResponse();
    if (!$check($greeting, [220], 'подключение')) {
        fclose($socket);
        return false;
    }

    $ehloHost = (string)($_SERVER['SERVER_NAME'] ?? 'krasim72.ru');
    fwrite($socket, 'EHLO ' . $ehloHost . "\r\n");
    $capabilities = $readResponse();
    if (!$check($capabilities, [250], 'EHLO')) {
        fclose($socket);
        return false;
    }

    if ($secure === 'tls') {
        if (stripos($capabilities, 'STARTTLS') === false) {
            $error = 'SMTP: сервер не поддерживает STARTTLS.';
            fclose($socket);
            return false;
        }
        fwrite($socket, "STARTTLS\r\n");
        if (!$check($readResponse(), [220], 'STARTTLS')) {
            fclose($socket);
            return false;
        }
        if (!@stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            $error = 'SMTP: не удалось установить шифрование.';
            fclose($socket);
            return false;
        }
        fwrite($socket, 'EHLO ' . $ehloHost . "\r\n");
        $capabilities = $readResponse();
        if (!$check($capabilities, [250], 'EHLO после TLS')) {
            fclose($socket);
            return false;
        }
    }

    $user = (string)($smtp['user'] ?? '');
    if ($user !== '' && stripos($capabilities, 'AUTH') !== false) {
        fwrite($socket, "AUTH LOGIN\r\n");
        if (!$check($readResponse(), [334], 'AUTH')) {
            fclose($socket);
            return false;
        }
        fwrite($socket, base64_encode($user) . "\r\n");
        if (!$check($readResponse(), [334], 'AUTH LOGIN: логин')) {
            fclose($socket);
            return false;
        }
        fwrite($socket, base64_encode((string)($smtp['password'] ?? '')) . "\r\n");
        if (!$check($readResponse(), [235], 'AUTH LOGIN: пароль')) {
            fclose($socket);
            return false;
        }
    }

    fwrite($socket, 'MAIL FROM:<' . $fromEmail . ">\r\n");
    if (!$check($readResponse(), [250], 'MAIL FROM')) {
        fclose($socket);
        return false;
    }
    fwrite($socket, 'RCPT TO:<' . $toEmail . ">\r\n");
    if (!$check($readResponse(), [250, 251], 'RCPT TO')) {
        fclose($socket);
        return false;
    }
    fwrite($socket, "DATA\r\n");
    if (!$check($readResponse(), [354], 'DATA')) {
        fclose($socket);
        return false;
    }

    // Тело письма: экранируем строки, начинающиеся с точки (правило протокола).
    $payload = preg_replace('/^\./m', '..', $headers . "\r\n" . $body);
    fwrite($socket, $payload . "\r\n.\r\n");
    if (!$check($readResponse(), [250], 'передача письма')) {
        fclose($socket);
        return false;
    }

    fwrite($socket, "QUIT\r\n");
    fclose($socket);
    return true;
}

// Отправляет письмо выбранным в настройках способом; пишет $error при неудаче.
function send_email(array $CONFIG, string $subject, string $bodyText, array $files, string $replyTo, string &$error = ''): bool
{
    $fromEmail = (string)$CONFIG['mail_from'];
    $toEmail = (string)$CONFIG['mail_to'];
    list($headers, $body) = build_message($fromEmail, (string)$CONFIG['mail_from_name'], $replyTo, $subject, $bodyText, $files);

    if ((string)($CONFIG['send_mode'] ?? 'mail') === 'smtp') {
        return smtp_send((array)$CONFIG['smtp'], $fromEmail, $toEmail, $headers, $body, $error);
    }

    $subjectEncoded = encode_mime_header($subject);
    $additionalParams = '';
    // Параметр -f задаёт конверт-адрес отправителя; на Windows он не поддерживается.
    if (stripos(PHP_OS, 'WIN') !== 0) {
        $additionalParams = '-f ' . escapeshellarg($fromEmail);
    }
    $sent = @mail($toEmail, $subjectEncoded, $body, $headers, $additionalParams);
    if (!$sent) {
        $error = 'mail(): хостинг вернул ошибку при отправке.';
    }
    return $sent;
}

// ==== Основной сценарий ====

// Поддержка CORS: формы могут отправляться с другого источника (например, локальная разработка).
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '' && origin_allowed($CONFIG, $origin)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    respond([], 204);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(['ok' => false, 'error' => 'Метод не поддерживается.'], 405);
}

// Заявка с чужого сайта — отклоняем. Источник: Origin, иначе Referer; нет ни того, ни другого
// (например, curl) — проверку не делаем.
if ((array)($CONFIG['site_hosts'] ?? []) !== []) {
    $requestOrigin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
    if ($requestOrigin === '') {
        $requestOrigin = (string)($_SERVER['HTTP_REFERER'] ?? '');
    }
    if ($requestOrigin !== '' && !origin_allowed($CONFIG, $requestOrigin)) {
        log_write($CONFIG, 'blocked-origin', 'origin=' . clean_line($requestOrigin, 200));
        respond(['ok' => false, 'error' => 'Запрос отклонён.'], 403);
    }
}

$ip = (string)($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
if (!rate_limit_ok($CONFIG, $ip)) {
    log_write($CONFIG, 'rate-limited');
    respond(['ok' => false, 'error' => 'Слишком много заявок с одного адреса. Попробуйте позже.'], 429);
}

// JSON-запросы принимаем для совместимости: поля те же, что и в multipart.
$contentType = (string)($_SERVER['CONTENT_TYPE'] ?? '');
if ($_POST === [] && stripos($contentType, 'application/json') !== false) {
    $json = json_decode((string)file_get_contents('php://input'), true);
    if (is_array($json)) {
        foreach ($json as $key => $value) {
            if (is_string($value) || is_numeric($value)) {
                $_POST[(string)$key] = (string)$value;
            }
        }
    }
} elseif ($_POST === [] && stripos($contentType, 'multipart/form-data') !== false) {
    // PHP отбрасывает весь POST, если он превышает post_max_size в настройках хостинга.
    respond(['ok' => false, 'error' => 'Заявка слишком большая. Уменьшите число файлов или напишите нам на почту.'], 413);
}

// Ловушка для ботов: скрытое поле «website» человек не заполнит.
if (clean_line($_POST['website'] ?? '', 100) !== '') {
    log_write($CONFIG, 'honeypot');
    respond(['ok' => true, 'message' => 'OK']);
}

$form = clean_line($_POST['form'] ?? '', 20);
$formLabels = [
    'lead'        => 'Заявка с сайта',
    'callback'    => 'Обратный звонок',
    'cooperation' => 'Заявка на сотрудничество',
    'director'    => 'Письмо директору',
];
$successMessages = [
    'lead'        => 'Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время',
    'callback'    => 'Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время',
    'cooperation' => 'Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время',
    'director'    => 'Спасибо! Ваше сообщение было отправлено руководителю',
];
if (!isset($formLabels[$form])) {
    respond(['ok' => false, 'error' => 'Неизвестная форма заявки.'], 400);
}

$name = clean_line($_POST['name'] ?? '', 100);
if ($name === '') {
    respond(['ok' => false, 'error' => 'Укажите имя.'], 400);
}

// Телефон или почта: если есть «@» — это адрес, иначе телефон минимум из 10 цифр.
$contactError = 'Укажите телефон или электронную почту.';
$isEmailContact = static function (string $value): bool {
    return strpos($value, '@') !== false;
};

$fields = [];
$replyTo = '';

if ($form === 'lead') {
    $contact = clean_line($_POST['contact'] ?? '', 200);
    if ($contact === '') {
        respond(['ok' => false, 'error' => $contactError], 400);
    }
    if ($isEmailContact($contact) && !filter_var($contact, FILTER_VALIDATE_EMAIL)) {
        respond(['ok' => false, 'error' => 'Проверьте адрес электронной почты.'], 400);
    }
    if (!$isEmailContact($contact) && strlen(preg_replace('/\D/', '', $contact) ?? '') < 10) {
        respond(['ok' => false, 'error' => 'Укажите телефон полностью.'], 400);
    }
    $service = clean_line($_POST['service'] ?? '', 200);
    if ($service === '') {
        $service = 'Порошковая покраска металла';
    }
    $description = clean_multiline($_POST['description'] ?? '', 2000);
    $variant = clean_line($_POST['variant'] ?? '', 20) === 'service' ? 'со страницы услуги' : 'со страницы контактов';

    $fields = [
        'Имя' => $name,
        'Телефон или почта' => $contact,
        'Услуга' => $service,
        'Форма отправлена' => $variant,
    ];
    if ($description !== '') {
        $fields['Описание или вопрос'] = $description;
    }
    if ($isEmailContact($contact)) {
        $replyTo = $contact;
    }
    // Переменные для сообщений об ошибке создаются заранее: в PHP 8 передача несуществующей
    // переменной по ссылке в параметр string вызывает TypeError.
    $fileError = '';
    $files = collect_files($CONFIG, $fileError);
    if ($fileError !== '') {
        respond(['ok' => false, 'error' => $fileError], 400);
    }
} elseif ($form === 'callback' || $form === 'cooperation') {
    $phone = clean_line($_POST['phone'] ?? '', 200);
    if ($phone === '' || strlen(preg_replace('/\D/', '', $phone) ?? '') < 10) {
        respond(['ok' => false, 'error' => 'Укажите телефон полностью.'], 400);
    }
    $fields = ['Имя' => $name, 'Телефон' => $phone];
    $files = [];
} else {
    $reason = clean_line($_POST['reason'] ?? '', 200);
    $comment = clean_multiline($_POST['comment'] ?? '', 3000);
    if ($reason === '' || $comment === '') {
        respond(['ok' => false, 'error' => 'Заполните все обязательные поля.'], 400);
    }
    $fields = ['Имя' => $name, 'Причина обращения' => $reason, 'Комментарий' => $comment];
    $files = [];
}

// Текст письма.
$separator = str_repeat('—', 34);
$bodyLines = ['Новая заявка с сайта krasim72.ru', $separator, ''];
foreach ($fields as $fieldTitle => $fieldValue) {
    if (strpos($fieldValue, "\n") !== false) {
        $bodyLines[] = $fieldTitle . ':';
        $bodyLines[] = $fieldValue;
    } else {
        $bodyLines[] = $fieldTitle . ': ' . $fieldValue;
    }
    $bodyLines[] = '';
}
if ($files) {
    $bodyLines[] = 'Вложения (' . count($files) . '):';
    foreach ($files as $file) {
        $bodyLines[] = '  • ' . $file['name'] . ' — ' . (string)round($file['size'] / 1024) . ' КБ';
    }
} else {
    $bodyLines[] = 'Вложения: нет';
}
$bodyLines[] = '';
$bodyLines[] = $separator;
$bodyLines[] = 'Страница: ' . clean_line($_SERVER['HTTP_REFERER'] ?? '', 300);
$bodyLines[] = 'Дата: ' . date('d.m.Y H:i:s');
$bodyLines[] = 'IP: ' . $ip;
$bodyLines[] = 'Браузер: ' . clean_line($_SERVER['HTTP_USER_AGENT'] ?? '', 300);
$bodyText = implode("\n", $bodyLines);

$subject = trim((string)$CONFIG['subject_prefix'] . ' ' . $formLabels[$form] . ' — ' . $name);

$sendError = '';
if (!send_email($CONFIG, $subject, $bodyText, $files, $replyTo, $sendError)) {
    log_write($CONFIG, 'send-failed', $sendError . ' form=' . $form);
    respond(['ok' => false, 'error' => 'Не удалось отправить заявку. Попробуйте позже или позвоните нам: +7 (3452) 49-49-17.'], 500);
}

log_write($CONFIG, 'sent', 'form=' . $form . ' files=' . count($files));
respond(['ok' => true, 'message' => $successMessages[$form]]);
