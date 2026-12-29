// next build с output: "export" кладёт сайт в out/. Добавляем туда серверный
// скрипт заявок и .htaccess, чтобы папку out/ можно было загружать на хостинг целиком.
import { copyFileSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const outDir = join(root, "out");

// Файлы сегментного prefetch. Клиентский роутер Next 16 заранее подгружает страницы
// по ссылкам файлами вида kontakti/__next.kontakti.__PAGE__.txt: экспортер собирает имя
// заменой "/" в пути сегмента на точки, но сам путь берёт через path.relative(), который
// на Windows возвращает "\". Поэтому при сборке на Windows вместо файла получается каталог
// kontakti/__next.kontakti/ с файлом __PAGE__.txt, а браузер получает 404 на каждую ссылку.
// Раскладываем такие каталоги в плоские файлы — как это сделал бы экспорт на Linux.
function flattenSegmentDirs(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const path = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      flattenSegmentDirs(path);
      continue;
    }
    for (const rel of listFiles(path)) {
      renameSync(join(path, rel), join(dir, `${entry.name}.${rel.split(sep).join(".")}`));
    }
    rmSync(path, { recursive: true });
  }
}

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(join(dir, entry.name)).map((f) => join(entry.name, f)) : [entry.name],
  );
}

for (const file of ["send.php", ".htaccess"]) {
  copyFileSync(join(root, file), join(outDir, file));
  console.log(`out/${file} — скопирован`);
}

flattenSegmentDirs(outDir);
console.log("out/ — файлы сегментного prefetch приведены к плоскому виду");
