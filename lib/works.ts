import { formatPrice, prices } from "@/lib/pricing";

// Портфолио: единый источник работ для страницы /photo, страниц услуг и главной.
// Добавили работу сюда - она автоматически появляется в галерее, в слайдере
// и в блоке «Примеры работ» на указанных услугах. Фото - реальные, с производства.

export type WorkPhoto = { src: string; alt: string };
export type Work = {
  slug: string;
  title: string;
  // Категория для фильтра в галерее
  category: string;
  // Услуги, на которых показывать работу
  services: string[];
  summary: string;
  description: string[];
  photos: WorkPhoto[];
  // Показывать в слайдере на /photo
  featured?: boolean;
};

const wheels = `${formatPrice(prices.wheelsPerSet)} ₽`;
const squareMetre = `${formatPrice(prices.aluminiumSteel)} ₽/м²`;
const linear = `от ${formatPrice(prices.linearMetre)} ₽/п. м`;
const sandblast = `от ${formatPrice(prices.sandblast)} ₽/м²`;

const wheelPhotos = (group: "silver" | "dark" | "color", alts: string[]): WorkPhoto[] =>
  alts.map((alt, index) => ({ src: `/images/wheels/wheels-${group}-${index + 1}.jpg`, alt }));

export const works: Work[] = [
  {
    slug: "diski-serebro",
    title: "Диски в серебре",
    category: "Диски",
    services: ["pokraska-diskov"],
    summary: "Литые и штампованные диски после восстановления в серебристый цвет, близкий к заводскому.",
    description: [
      "Литые и штампованные диски после полного цикла: химическая смывка старого покрытия, пескоструйная обработка, антикоррозийный грунт, финишный слой в серебристый цвет и защитный лак.",
      `Серебро близко к заводскому оттенку, поэтому восстановленные диски не выделяются на автомобиле. Комплект из четырёх литых дисков - от ${wheels}.`,
    ],
    photos: wheelPhotos("silver", [
      "Литой диск в серебристом цвете на подставке после порошковой покраски",
      "Стальной штампованный диск, окрашенный в серебро",
      "Литой диск в серебристом металлике после окраски",
      "Серебристый легкосплавный диск после восстановления порошковой краской",
      "Литой диск в светло-серебристом цвете после окраски",
      "Окрашенный в серебро автомобильный диск в цехе",
      "Литой диск после порошковой покраски в серебристый глянец",
    ]),
    featured: true,
  },
  {
    slug: "diski-grafit",
    title: "Диски в графите и чёрном",
    category: "Диски",
    services: ["pokraska-diskov"],
    summary: "Графит, чёрный глянец и мат, двухцветные схемы с полированной полкой.",
    description: [
      "Тёмные цвета - самый практичный выбор для дисков: графит и чёрный меньше показывают пыль и следы тормозов, а глянцевый лак упрощает мойку.",
      "Красим в один цвет или двумя: тёмный обод со светлым диском, чёрный с полированной полкой. Цена комплекта зависит от диаметра и числа слоёв.",
    ],
    photos: wheelPhotos("dark", [
      "Литой диск в тёмно-графитовом цвете после порошковой покраски",
      "Двухцветный диск: светлый диск и тёмный обод",
      "Чёрный литой диск после окраски в цехе",
      "Чёрный глянцевый автомобильный диск после покраски",
      "Диск в графите с серебристым ободом - двухцветная схема окраски",
      "Литой диск в сером графите",
      "Тёмно-серый диск после порошковой покраски",
      "Чёрный диск с полированной полкой после окраски",
      "Чёрный глянцевый литой диск в цехе",
    ]),
  },
  {
    slug: "diski-cvetnye",
    title: "Диски в белом, бронзе и ярких цветах",
    category: "Диски",
    services: ["pokraska-diskov"],
    summary: "Белый, бронза и нестандартные яркие оттенки для тех, кто хочет выделиться.",
    description: [
      "Белый, бронза и яркие цвета - для тех, кто хочет, чтобы диски выделялись. Нестандартные оттенки подбираем по RAL, металлики - по образцам в офисе.",
      "На многоцветные схемы уходит больше слоёв и маскировка, поэтому такие комплекты оцениваем индивидуально.",
    ],
    photos: wheelPhotos("color", [
      "Белый литой диск после порошковой покраски",
      "Литой диск в бронзовом цвете с тёмным ободом",
      "Диск, окрашенный в яркий розовый цвет",
    ]),
  },
  {
    slug: "profil-belyj",
    title: "Профиль в белом",
    category: "Профиль",
    services: ["pokraska-profilya"],
    summary: "Партия алюминиевого профиля после окраски в белый - длинномерные изделия целиком.",
    description: [
      "Партия алюминиевого профиля после окраски в белый: длинномерные изделия проходят линию целиком, до 6,8-7 метров, и хранятся на стеллаже до отгрузки.",
      `Стоимость считаем по погонному метру - ${linear}, или ${squareMetre} по площади поверхности.`,
    ],
    photos: [{ src: "/images/works/profile-white-1.jpg", alt: "Алюминиевый профиль, окрашенный в белый, на стеллаже в цехе" }],
  },
  {
    slug: "profil-derevo",
    title: "Профиль и окна под дерево",
    category: "Декор",
    services: ["dekorativnaya-pokraska", "pokraska-profilya"],
    summary: "Оконный и фасадный профиль с декором под орех и тёмное дерево после сублимации.",
    description: [
      "Профиль под дерево получают в два этапа: сначала наносят однотонную порошковую основу, затем методом вакуумной сублимации переносят рисунок декоративной плёнки.",
      "Декорируем профиль длиной до 6,5 м. На фото - оконный профиль с декором под орех и тёмное дерево рядом с профилем в белом.",
    ],
    photos: [
      { src: "/images/works/profile-wood-1.jpg", alt: "Уголок алюминиевого оконного профиля с декором под дерево" },
      { src: "/images/works/profile-wood-2.jpg", alt: "Профиль с декором под тёмное дерево на линии окраски" },
      { src: "/images/works/profile-wood-3.jpg", alt: "Профильные изделия с фактурой ореха после сублимации" },
      { src: "/images/works/profile-wood-4.jpg", alt: "Оконный профиль под дерево рядом с профилем в белом" },
    ],
    featured: true,
  },
  {
    slug: "dveri-pod-derevo",
    title: "Двери под дерево",
    category: "Двери",
    services: ["pokraska-dverej", "dekorativnaya-pokraska"],
    summary: "Входная и межкомнатная двери с рисунком дерева, перенесённым в полимерный слой.",
    description: [
      "Металлические двери с декором под дерево: рисунок переносится в полимерный слой и не отклеивается по кромкам, в отличие от плёнки.",
      "Перед запуском согласуем цвет, степень блеска и направление фактуры - особенно для дверей с видимой лицевой панелью.",
    ],
    photos: [
      { src: "/images/works/doors-wood-1.jpg", alt: "Двустворчатая входная дверь с декором под дерево и стеклом" },
      { src: "/images/works/doors-wood-2.jpg", alt: "Межкомнатная дверь с рисунком дерева после декорирования" },
    ],
    featured: true,
  },
  {
    slug: "dveri-chernye",
    title: "Чёрная двустворчатая дверь",
    category: "Двери",
    services: ["pokraska-dverej"],
    summary: "Ровный чёрный слой на большой плоскости - без подтёков и полос.",
    description: [
      "Двустворчатая дверь с горизонтальными ручками окрашена в чёрный: ровный слой на большой плоскости без подтёков и полос.",
      "Двери красим с двух сторон; перед окраской металл обезжиривается, а при необходимости зачищается пескоструем.",
    ],
    photos: [{ src: "/images/works/doors-black-1.jpg", alt: "Чёрная двустворчатая дверь с горизонтальными ручками после покраски" }],
  },
  {
    slug: "paneli-dekor",
    title: "Декоративные панели под дерево",
    category: "Декор",
    services: ["dekorativnaya-pokraska"],
    summary: "Панели с рисунком дерева в отделке интерьера - сублимация на плоских изделиях.",
    description: [
      "Декоративные панели под дерево в интерьере: рисунок переносится в порошковый слой и становится частью покрытия.",
      "Плоские изделия декорируем при габаритах до 2000 × 1000 мм, площадь считаем по развёртке.",
    ],
    photos: [
      { src: "/images/works/decor-panels-1.jpg", alt: "Стена из декоративных панелей под дерево в интерьере" },
      { src: "/images/works/decor-panels-2.jpg", alt: "Панели под дерево в отделке холла" },
    ],
  },
  {
    slug: "ograzhdeniya-belye",
    title: "Секции 3D-ограждения в белом",
    category: "Ограждения",
    services: ["pokraska-ograzhdenij"],
    summary: "Секции с волнистым верхом после окраски с двух сторон.",
    description: [
      "Секции 3D-ограждения с волнистым верхом окрашены в белый с двух сторон. Порошок прокрашивает частые вертикальные прутья и сварные узлы.",
      "Для улицы используем атмосферостойкие полиэфирные составы - покрытие не выгорает и не боится осадков.",
    ],
    photos: [{ src: "/images/works/fence-white-1.jpg", alt: "Секции 3D-ограждения, окрашенные в белый, на тележке в цехе" }],
    featured: true,
  },
  {
    slug: "truby",
    title: "Трубы и коллекторы",
    category: "Трубы",
    services: ["pokraska-trub"],
    summary: "Коллектор в красном и трубы наружной прокладки - ровный слой на торцах и соединениях.",
    description: [
      "Коллектор с ответвлениями окрашен в красный: равномерный слой на торцах и в местах соединений.",
      "Трубы красим диаметром до 1,3 м и длиной до 7 м, в один или два цвета; на втором фото - трубы наружной прокладки в красном, жёлтом и синем.",
    ],
    photos: [
      { src: "/images/works/pipes-1.jpg", alt: "Коллектор из труб, окрашенный в красный" },
      { src: "/images/works/pipes-2.jpg", alt: "Окрашенные трубы красного, жёлтого и синего цвета у забора" },
    ],
    featured: true,
  },
  {
    slug: "detali",
    title: "Пружины, крепёж и мелкие детали",
    category: "Детали",
    services: ["pokraska-detalej"],
    summary: "Мелкие детали на стеллажах - каждый элемент получает равномерный слой.",
    description: [
      "Мелкие детали - пружины, кронштейны, крепёж - красим на стеллажах, чтобы каждый элемент получил равномерный слой.",
      "Принимаем штучные и серийные партии; стоимость зависит от количества и сложности подвеса.",
    ],
    photos: [
      { src: "/images/works/details-1.jpg", alt: "Пружины, окрашенные в жёлтый, красный, синий и чёрный" },
      { src: "/images/works/details-2.jpg", alt: "Мелкие детали на стеллаже для порошковой окраски" },
      { src: "/images/works/details-3.jpg", alt: "Синий кронштейн на подвесе после окраски" },
    ],
  },
  {
    slug: "fasadnye-kassety",
    title: "Фасадные кассеты",
    category: "Листовой металл",
    services: ["pokraska-metalla"],
    summary: "Кассеты навесных фасадов: тёмно-синий с голубым и тёмно-коричневый.",
    description: [
      "Фасадные кассеты после порошковой окраски: тёмно-синий с голубыми полосами на одном здании и тёмно-коричневый на другом.",
      "Для фасадов используем архитектурные полиэфирные краски - они держат ультрафиолет и перепады температур.",
    ],
    photos: [
      { src: "/images/works/cassettes-1.jpg", alt: "Фасад здания с кассетами тёмно-синего и голубого цвета" },
      { src: "/images/works/cassettes-2.jpg", alt: "Тёмно-коричневые фасадные кассеты на здании" },
    ],
    featured: true,
  },
  {
    slug: "rama-avtomobilya",
    title: "Рама автомобиля",
    category: "Металлоконструкции",
    services: ["pokraska-konstrukcij", "pokraska-diskov"],
    summary: "Крупная автодеталь после окраски - покрытие в закрытых профилях и труднодоступных местах.",
    description: [
      "Рама автомобиля после порошковой окраски в чёрный: покрытие прокрашивает закрытые профили и труднодоступные места.",
      "Красим авто- и мотодетали, которые полностью состоят из металла и помещаются в печь.",
    ],
    photos: [{ src: "/images/works/car-frame-1.jpg", alt: "Рама автомобиля на подвесе после порошковой окраски" }],
  },
  {
    slug: "ekran-zheltyj",
    title: "Перфорированный экран в жёлтом",
    category: "Металлоконструкции",
    services: ["pokraska-konstrukcij", "pokraska-metalla"],
    summary: "Лист с перфорацией: слой ложится на отверстия и кромки без наплывов.",
    description: [
      "Перфорированный экран из листовой стали окрашен в жёлтый: слой ложится на отверстия и кромки без наплывов.",
      `Листовой металл - ${squareMetre} по прайсу; пескоструйная подготовка при необходимости - ${sandblast}.`,
    ],
    photos: [{ src: "/images/works/guard-yellow-1.jpg", alt: "Перфорированный экран из листовой стали, окрашенный в жёлтый" }],
  },
  {
    slug: "peregorodki",
    title: "Каркасы офисных перегородок",
    category: "Металлоконструкции",
    services: ["pokraska-konstrukcij", "pokraska-profilya"],
    summary: "Тонкие профили перегородок после окраски в тёмный цвет.",
    description: [
      "Каркасы стеклянных перегородок окрашены в тёмный цвет - ровное покрытие на тонких профилях.",
      "Профиль перегородок можно окрасить в любой цвет RAL, в том числе в два цвета по сторонам.",
    ],
    photos: [{ src: "/images/works/partitions-1.jpg", alt: "Каркасы стеклянных перегородок, окрашенные в тёмный цвет" }],
  },
];

export function worksForService(slug: string): Work[] {
  return works.filter((work) => work.services.includes(slug));
}

export function getWork(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export const workCategories = [...new Set(works.map((work) => work.category))];

// Работы для блока «Недавние работы» на главной: крупная и две небольшие плитки
export const homeWorkSlugs = ["ograzhdeniya-belye", "diski-grafit", "dveri-pod-derevo"];

// Фотографии цеха для галереи «Наш цех» (/photo) и страницы «О компании».
// Кадры film-*.jpg - стоп-кадры из фильма о производстве (без вшитых титров);
// порядок повторяет путь изделия: загрузка → навешивание → подготовка → окраска → печь → контроль → упаковка.
export type GalleryPhoto = { src: string; alt: string };
export type ProductionPhoto = GalleryPhoto;

const productionPhoto = (name: string, alt: string): ProductionPhoto => ({ src: `/images/production/${name}`, alt });

const shopOverall = productionPhoto("shop-3.jpg", "Общий вид цеха порошковой окраски «Полимерные покрытия»");
const shopLoading = productionPhoto("film-loading.jpg", "Загрузка алюминиевого профиля на конвейер линии");
const shopHanging = productionPhoto("film-hanging.jpg", "Мастер навешивает профиль на подвески конвейера перед окраской");
const shopChamber = productionPhoto("film-chamber.jpg", "Камера химической подготовки изделий на линии");
const shopPretreatment = productionPhoto("film-pretreatment.jpg", "Стеллажи с профилем опускаются в ванну подготовки поверхности");
const shopBath = productionPhoto("film-bath.jpg", "Ванна обезжиривания: раствор обрабатывает поверхность металла");
const shopLab = productionPhoto("film-lab.jpg", "Контроль растворов в лаборатории производства");
const shopSpraying = productionPhoto("film-spraying.jpg", "Нанесение порошковой краски электростатическим распылителем");
const shopPainter = productionPhoto("film-painter.jpg", "Маляр в респираторе у входа в камеру напыления");
const shopBooth = productionPhoto("booth-1.jpg", "Маляр в камере напыления порошковой краски");
const shopOven = productionPhoto("film-oven.jpg", "Печь полимеризации: изделия запекаются при 220 °C");
const shopOvenInside = productionPhoto("film-oven-inside.jpg", "Окрашенные изделия внутри печи полимеризации");
const shopCheck = productionPhoto("film-check.jpg", "Проверка покрытия после полимеризации");
const shopDecor = productionPhoto("film-decor.jpg", "Работа с декором под дерево на участке декорирования");
const shopPacking = productionPhoto("film-packing.jpg", "Упаковка готового профиля: ящик с изделиями поднимает кран-балка");
const shopFinished = productionPhoto("film-finished.jpg", "Готовые окрашенные профили на стеллажах отгрузки");

export const productionPhotos: ProductionPhoto[] = [
  shopOverall,
  shopLoading,
  shopHanging,
  shopChamber,
  shopPretreatment,
  shopBath,
  shopLab,
  shopSpraying,
  shopPainter,
  shopBooth,
  shopOven,
  shopOvenInside,
  shopCheck,
  shopDecor,
  shopPacking,
  shopFinished,
];

// Герой и четыре кадра участка на странице «О компании»
export const aboutHeroPhoto = shopOverall;
export const aboutShopPhotos: ProductionPhoto[] = [shopHanging, shopPretreatment, shopSpraying, shopPacking];
