import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Beaker, Layers, Palette, Sparkles } from "lucide-react";
import { CtaBand } from "@/components/site";
import { BrandPreviewStrip, CatalogIntro } from "@/components/catalog-intro";
import { BrandCardGrid, InfoBentoGrid, InfoSectionHead } from "@/components/info-sections";
import { paintSuppliers, ralEffects, verifiedFacts } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Порошковые краски и поставщики",
  description: "AkzoNobel, Jotun, Teknos, NEOKEM - краски для порошковой покраски металла в Тюмени.",
  path: "/info/kraski",
});

export default function PaintsPage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Краски", href: "/info/kraski" }]}
        eyebrow="МАТЕРИАЛЫ"
        title={["Краски", "и поставщики"]}
        lead="Работаем с проверенными брендами - сотни оттенков RAL и десятки декоративных эффектов для стабильного результата."
        chips={["4 бренда", `${verifiedFacts.ralColors} RAL`, "Спецэффекты"]}
        preview={<BrandPreviewStrip brands={paintSuppliers.map((supplier) => supplier.name)} />}
        notice={{
          eyebrow: "КАЧЕСТВО",
          title: "Состав определяет стойкость покрытия",
          body: <p>Порошок наносится электростатически и полимеризуется в печи без растворителей. Стабильный результат возможен только при правильной подготовке поверхности и качественных материалах от проверенных производителей.</p>,
          cta: { href: "/info/palitra", label: "Смотреть палитру RAL" },
        }}
      />

      <section className="section section--white">
        <div className="container">
          <InfoSectionHead eyebrow="БРЕНДЫ" title="Поставщики порошковых красок" lead="Каждый бренд закрывает свою нишу - от антикоррозии до декоративных эффектов." />
          <BrandCardGrid items={paintSuppliers} />
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <InfoSectionHead eyebrow="ФАКТУРЫ" title="Что доступно помимо RAL" lead="Текстуры и спецэффекты, которые можно согласовать с технологом." />
          <InfoBentoGrid items={ralEffects.map((effect, index) => ({
            icon: [Layers, Sparkles, Beaker, Palette, Sparkles][index] ?? Palette,
            title: effect.title,
            text: effect.text,
          }))} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container info-link-row reveal">
          <Link className="info-link-card surface-panel" href="/info/palitra">
            <span className="eyebrow">ПАЛИТРА</span>
            <h3>Каталог цветов RAL</h3>
            <p>204 оттенка и фильтры по цветовым сериям - от жёлтых до металликов.</p>
          </Link>
          <Link className="info-link-card surface-panel" href="/info/decor">
            <span className="eyebrow">ДЕКОРЫ</span>
            <h3>Каталог декоров</h3>
            <p>Древесные и каменные плёнки для сублимации профиля и металлоизделий.</p>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
