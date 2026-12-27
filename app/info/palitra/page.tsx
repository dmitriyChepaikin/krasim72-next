import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/site";
import { CatalogIntro, RalPreviewStrip } from "@/components/catalog-intro";
import { RalPalette } from "@/components/ral-palette";
import { JsonLd, faqJsonLd } from "@/components/json-ld";
import { ralEffects, verifiedFacts } from "@/lib/site-data";
import { ralColors } from "@/lib/ral-colors";

export const metadata = pageMetadata({
  title: "Каталог цветов RAL",
  description: "Более 150 оттенков RAL, антик, муар, шагрень, металлики и спецэффекты для порошковой покраски.",
  path: "/info/palitra",
});

const previewSwatches = [
  ralColors[0],
  ralColors[12],
  ralColors[24],
  ralColors[36],
  ralColors[48],
  ralColors[60],
  ralColors[72],
  ralColors[84],
].filter(Boolean);

export default function PalettePage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Палитра RAL", href: "/info/palitra" }]}
        eyebrow="ПАЛИТРА RAL"
        title={["Палитра", "RAL"]}
        lead={`Более ${verifiedFacts.ralColors} оттенков и фактур для порошковой покраски. Экранные образцы могут отличаться от реального цвета на металле.`}
        chips={["204 оттенка", "9 цветовых серий", "RAL Classic"]}
        preview={<RalPreviewStrip swatches={previewSwatches} />}
        notice={{
          eyebrow: "ВАЖНО",
          title: "Цвет на экране и вживую",
          body: (
            <>
              <p>Оттенки ниже - электронные образцы стандарта RAL. На мониторе или при печати цвет может незначительно отличаться от покрытия на изделии.</p>
              <p>Для точного выбора рекомендуем каталог RAL K-7 или физический образец перед запуском партии. Для дисков - <Link href="/uslugi/pokraska-diskov">подбор цвета по RAL</Link>.</p>
            </>
          ),
          cta: { href: "/kontakti", label: "Запросить физический образец" },
        }}
      />
      <section className="section section--white">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">КАТАЛОГ RAL</span><h2>Цветовые серии</h2><p>204 оттенка из основных групп RAL Classic - от жёлтых и бежевых до металликов.</p></div></div>
          <RalPalette />
        </div>
      </section>
      <section className="section section--tint">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">ФАКТУРЫ</span><h2>Краски со спецэффектами</h2><p>Помимо стандартных RAL доступны текстурированные и декоративные покрытия.</p></div></div>
          <div className="value-grid">
            {ralEffects.map((effect) => (
              <article className="value-card reveal surface-panel" key={effect.title}>
                <h3>{effect.title}</h3>
                <p>{effect.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqJsonLd([{ question: "Сколько цветов RAL доступно?", answer: `На производстве доступно более ${verifiedFacts.ralColors} оттенков RAL и специальные фактуры: антик, муар, шагрень, металлики.` }])} />
    </>
  );
}
