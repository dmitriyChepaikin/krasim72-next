import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { AlertTriangle, ClipboardCheck, Droplets, ShieldCheck, Wrench } from "lucide-react";
import { CtaBand } from "@/components/site";
import { CatalogIntro, IconPreviewStrip } from "@/components/catalog-intro";
import { BrandCardGrid, InfoAsidePanel, InfoBentoGrid, InfoChecklistGrid, InfoHighlightCard, InfoSectionHead, InfoStepFlow } from "@/components/info-sections";
import { verifiedFacts, warrantyClaimSteps, warrantyExclusions, warrantySections } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Гарантийные обязательства",
  description: "3 года гарантии на отслоение порошкового покрытия при соблюдении правил эксплуатации и технологических требований.",
  path: "/info/warranty",
});

const careTips = warrantySections[1].items ?? [];
const materialRequirements = warrantySections[2].items ?? [];

export default function WarrantyPage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Гарантия", href: "/info/warranty" }]}
        eyebrow="ГАРАНТИЯ"
        title={["Гарантийные", "обязательства"]}
        lead="Условия, при которых порошковое покрытие сохраняет защитные и декоративные свойства в эксплуатации."
        chips={[`${verifiedFacts.warrantyYears} года на отслоение`, "Профиль и металлоизделия", "При соблюдении ухода"]}
        preview={(
          <IconPreviewStrip items={[
            { label: "Срок", icon: <ShieldCheck /> },
            { label: "Уход", icon: <Droplets /> },
            { label: "Приёмка", icon: <ClipboardCheck /> },
            { label: "Сервис", icon: <Wrench /> },
          ]} />
        )}
        notice={{
          eyebrow: "ВАЖНО",
          title: "Гарантия действует при соблюдении условий",
          body: <p>Гарантия на отслоение покрытия не распространяется на ранее окрашенные/анодированные поверхности, дефектный металл и случаи нарушения правил эксплуатации. По спорным ситуациям обращайтесь к технологу до запуска партии.</p>,
          cta: { href: "/info/faq", label: "Читать ответы в FAQ" },
        }}
      />

      <section className="section section--white">
        <div className="container">
          <InfoSectionHead eyebrow="ПОКРЫТИЕ" title="Что гарантируем" lead="Ключевой срок и область действия гарантии на порошковое покрытие." />
          <div className="info-highlight-row">
            <InfoHighlightCard
              value={`${verifiedFacts.warrantyYears} года`}
              label="на отслоение покрытия"
              text={warrantySections[0].text ?? ""}
            />
            <InfoBentoGrid items={[
              { icon: ShieldCheck, title: "Профиль и изделия", text: "Гарантия распространяется на профиль, металлоизделия, диски и декорирование при соблюдении эксплуатации." },
              { icon: ClipboardCheck, title: "Контроль качества", text: "Перед выдачей проверяем подготовку, толщину слоя и равномерность покрытия." },
            ]} />
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <InfoSectionHead eyebrow="ИСКЛЮЧЕНИЯ" title="Когда гарантия не действует" lead="Типовые случаи, не покрываемые гарантийными обязательствами." />
          <InfoBentoGrid items={warrantyExclusions.map((item, index) => ({
            icon: [AlertTriangle, Wrench, Droplets, ShieldCheck][index] ?? AlertTriangle,
            title: item.title,
            text: item.text,
          }))} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container info-split-layout">
          <div>
            <InfoSectionHead eyebrow="УХОД" title="Правила эксплуатации" lead="Соблюдение этих требований сохраняет гарантию и внешний вид покрытия." />
            <InfoChecklistGrid items={careTips} />
          </div>
          <InfoAsidePanel>
            <span className="eyebrow">К ИЗДЕЛИЯМ</span>
            <h3>Требования к материалу заказчика</h3>
            <InfoChecklistGrid items={materialRequirements} />
          </InfoAsidePanel>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <InfoSectionHead eyebrow="ПРОЦЕСС" title="Как обратиться по гарантии" lead="Пошаговый порядок, если вы обнаружили дефект покрытия." />
          <InfoStepFlow steps={warrantyClaimSteps} />
          <p className="info-footnote reveal">Подробные ответы - в <Link href="/info/faq">разделе вопросов</Link>. По спорным случаям свяжитесь с менеджером: <a href="tel:+73452494917">+7 (3452) 49-49-17</a>.</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
