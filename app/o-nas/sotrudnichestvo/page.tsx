import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Building2, Clock, Handshake, Percent, ShieldCheck, Truck } from "lucide-react";
import { CooperationForm, CtaBand } from "@/components/site";
import { CatalogIntro, IconPreviewStrip } from "@/components/catalog-intro";
import {
  InfoAsidePanel,
  InfoBentoGrid,
  InfoChecklistGrid,
  InfoHighlightCard,
  InfoSectionHead,
  InfoStepFlow,
} from "@/components/info-sections";
import {
  cooperationAdvantages,
  cooperationAudience,
  cooperationRequirements,
  cooperationSteps,
  verifiedFacts,
} from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Сотрудничество",
  description: "Партнёрская программа, скидки, приоритет в очереди и 3 года гарантии для постоянных клиентов.",
  path: "/o-nas/sotrudnichestvo",
});

const advantageIcons = [Percent, Clock, Truck, Handshake, ShieldCheck, Building2, Truck] as const;

export default function CooperationPage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Компания", href: "/o-nas" }, { label: "Сотрудничество", href: "/o-nas/sotrudnichestvo" }]}
        eyebrow="ПАРТНЁРСТВО"
        title={["Сотрудничество", "для бизнеса"]}
        lead="Не важно, в какой сфере вы работаете - предложим индивидуальные условия порошковой покраски и декорирования для постоянных партнёров."
        chips={["B2B", "Приоритет", "Спеццены", "Экспресс-доставка", `${verifiedFacts.warrantyYears} года гарантии`]}
        preview={(
          <IconPreviewStrip items={[
            { label: "B2B", icon: <Handshake /> },
            { label: "Скидки", icon: <Percent /> },
            { label: "Очередь", icon: <Clock /> },
            { label: "Доставка", icon: <Truck /> },
          ]} />
        )}
        notice={{
          eyebrow: "ДЛЯ КОГО",
          title: "Постоянным клиентам - особые условия",
          body: (
            <p>
              ООО «Полимерные покрытия» предлагает выгодные условия для постоянных заказчиков.
              Две производственные линии и более {verifiedFacts.productionArea} площадей - крупнейшее предприятие такого формата в Тюмени.
              Оставьте заявку - менеджер свяжется и обсудит партнёрство с учётом вашей отрасли и задач.
            </p>
          ),
          cta: { href: "#request", label: "Оставить заявку" },
        }}
      />

      <section className="section section--white">
        <div className="container">
          <InfoSectionHead
            eyebrow="ПРЕИМУЩЕСТВА"
            title="Что получает партнёр"
            lead="Приоритет, специальные цены и сопровождение для регулярных заказчиков."
          />
          <div className="info-highlight-row">
            <InfoHighlightCard
              value={verifiedFacts.productionArea}
              label="производственных площадей"
              text="Два участка: подготовка, пескоструй, нанесение, декорирование и отгрузка. Полный цикл на одной площадке."
            />
            <InfoBentoGrid items={cooperationAdvantages.slice(0, 4).map((item, index) => ({
              icon: advantageIcons[index] ?? Handshake,
              title: item.title,
              text: item.text,
            }))} />
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <InfoSectionHead
            eyebrow="УСЛОВИЯ"
            title="Специальные условия сотрудничества"
            lead="Логистика, гарантия и работа с крупногабаритными изделиями."
          />
          <InfoBentoGrid items={cooperationAdvantages.slice(4).map((item, index) => ({
            icon: advantageIcons[index + 4] ?? ShieldCheck,
            title: item.title,
            text: item.text,
          }))} />
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <InfoSectionHead
            eyebrow="СТАРТ"
            title="Как начинается сотрудничество"
            lead="От заявки с контактами до регулярных поставок."
          />
          <InfoStepFlow steps={cooperationSteps} />
        </div>
      </section>

      <section className="section section--white">
        <div className="container info-split-layout">
          <div>
            <InfoSectionHead
              eyebrow="ТРЕБОВАНИЯ"
              title="Что нужно для партнёрства"
              lead="Базовые условия для стабильного и предсказуемого сотрудничества."
            />
            <InfoChecklistGrid items={cooperationRequirements} />
          </div>
          <InfoAsidePanel>
            <span className="eyebrow">ОТРАСЛИ</span>
            <h3>Кому подходит программа</h3>
            <InfoChecklistGrid items={cooperationAudience} />
            <p className="info-footnote reveal">
              Не нашли свою сферу? <Link href="/kontakti">Свяжитесь с нами</Link> - обсудим возможности индивидуально.
            </p>
          </InfoAsidePanel>
        </div>
      </section>

      <section className="section section--sand" id="request">
        <div className="container service-detail service-detail--cooperation">
          <div className="reveal">
            <span className="eyebrow">ЗАЯВКА</span>
            <h2>Обсудим партнёрство</h2>
            <p>Оставьте имя и телефон - менеджер перезвонит и предметно обсудит условия партнёрства.</p>
            <ul className="feature-list">
              <li>Перезвоним в рабочее время - обычно в течение 15 минут</li>
              <li>Индивидуальные цены и приоритет в очереди</li>
              <li>Гарантия {verifiedFacts.warrantyYears} года на отслоение покрытия</li>
            </ul>
            <p className="info-footnote">
              Или позвоните <a href="tel:+73452494917">+7 (3452) 49-49-17</a> и напишите на <a href="mailto:info@krasim72.ru">info@krasim72.ru</a>.
            </p>
          </div>
          <CooperationForm />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
