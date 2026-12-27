import { pageMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/site";
import { InfoCardGrid, PageHero } from "@/components/page-shell";
import { infoHubLinks } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Информация о порошковой покраске",
  description: "Технология, гарантия, оплата и доставка, палитра RAL, декоры, краски, FAQ и документы «Полимерные покрытия».",
  path: "/info",
});

export default function InfoHubPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }]}
        title={<>Всё для<br />запуска заказа</>}
        lead="Собрали технические, коммерческие и правовые материалы в одном месте - без лишних переходов."
      />
      <section className="section section--sand">
        <div className="container">
          <InfoCardGrid items={infoHubLinks} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
