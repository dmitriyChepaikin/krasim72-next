/** @type {import('next').NextConfig} */
const nextConfig = {
  // Статический экспорт: next build собирает готовый сайт в out/ для загрузки на хостинг.
  output: "export",
  turbopack: {
    root: process.cwd(),
  },
  images: {
    // На статическом хостинге нет Node-сервера для оптимизации — картинки идут как есть.
    unoptimized: true,
  },
};

export default nextConfig;
