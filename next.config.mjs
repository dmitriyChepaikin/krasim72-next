/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/tseni", destination: "/stoimost", permanent: true },
      { source: "/aktsii-i-skidki", destination: "/stoimost#promotions", permanent: true },
      { source: "/uslugi/obrabotka", destination: "/uslugi/peskostrujnaya-obrabotka", permanent: true },
      { source: "/o-nas/company", destination: "/o-nas", permanent: true },
      { source: "/privacy-policy", destination: "/politika", permanent: true },
      { source: "/uslugi/pokraska-diskov/color", destination: "/info/palitra", permanent: true },
    ];
  },
};

export default nextConfig;
