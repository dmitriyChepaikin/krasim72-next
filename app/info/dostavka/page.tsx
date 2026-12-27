import Link from "next/link";
import { CreditCard, MapPin, Package, Truck } from "lucide-react";
import { CtaBand } from "@/components/site";
import { CatalogIntro, IconPreviewStrip } from "@/components/catalog-intro";
import { InfoBentoGrid, InfoSectionHead, InfoStepFlow } from "@/components/info-sections";
import { deliveryOptions, deliveryOrderSteps, deliveryPaymentMethods, deliveryTariffs } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Оплата и доставка",
  description: "Способы оплаты порошковой покраски и доставка по Тюмени и области: забор и развоз своим транспортом в день обращения, отправка транспортными компаниями, тарифы.",
  path: "/info/dostavka",
});

export default function DeliveryPage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Оплата и доставка", href: "/info/dostavka" }]}
        eyebrow="ЛОГИСТИКА"
        title={["Оплата", "и доставка"]}
        lead="Прозрачный порядок расчёта и логистики - до запуска заказа в производство."
        chips={["Без предоплаты", "Тюмень и область", "Доставка ТК"]}
        preview={(
          <IconPreviewStrip items={[
            { label: "Оплата", icon: <CreditCard /> },
            { label: "Забор", icon: <Truck /> },
            { label: "Регион", icon: <MapPin /> },
            { label: "Выдача", icon: <Package /> },
          ]} />
        )}
        notice={{
          eyebrow: "ПОРЯДОК",
          title: "Оплата перед запуском в работу",
          body: <p>Заказ оплачивается полностью перед отправкой в производство. Предоплата не требуется - сначала согласуем смету и срок, затем принимаем изделия и запускаем цикл после оплаты.</p>,
          cta: { href: "/kontakti#request", label: "Рассчитать и оформить заказ" },
        }}
      />

      <section className="section section--white">
        <div className="container">
          <InfoSectionHead eyebrow="ОПЛАТА" title="Способы расчёта" lead="Доступные варианты для физических и юридических лиц." />
          <InfoBentoGrid items={deliveryPaymentMethods.map((method, index) => ({
            icon: [CreditCard, Package, MapPin, Truck][index] ?? CreditCard,
            title: method.title,
            text: method.text,
          }))} />
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <InfoSectionHead eyebrow="ДОСТАВКА" title="Как получить и передать изделия" lead="Забор, доставка по региону, транспортные компании и самовывоз." />
          <InfoBentoGrid items={deliveryOptions.map((option, index) => ({
            icon: [MapPin, Truck, Package, CreditCard][index] ?? Truck,
            title: option.title,
            text: option.text,
          }))} />
          <p className="info-footnote reveal">Стоимость доставки уточняйте по телефону <a href="tel:+73452494917">+7 (3452) 49-49-17</a> или через <Link href="/kontakti">форму на странице контактов</Link>.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <InfoSectionHead eyebrow="ТАРИФЫ" title="Стоимость доставки" lead="Фиксированного тарифа нет: цена рейса зависит от габаритов, веса и района. Ориентиры по зонам - в таблице." />
          <div className="tariff-table reveal" role="table" aria-label="Стоимость доставки по зонам">
            <div className="tariff-table__row tariff-table__row--head" role="row">
              <span role="columnheader">Зона</span>
              <span role="columnheader">Транспорт</span>
              <span role="columnheader">Срок</span>
              <span role="columnheader">Стоимость</span>
            </div>
            {deliveryTariffs.map((item) => (
              <div className="tariff-table__row" role="row" key={`${item.zone}-${item.transport}`}>
                <span role="cell" data-label="Зона">{item.zone}</span>
                <span role="cell" data-label="Транспорт">{item.transport}</span>
                <span role="cell" data-label="Срок">{item.terms}</span>
                <span role="cell" data-label="Стоимость">{item.price}</span>
              </div>
            ))}
          </div>
          <p className="info-footnote reveal">Предварительную стоимость доставки менеджер назовёт вместе с расчётом заказа - по габаритам и весу партии.</p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <InfoSectionHead eyebrow="ЭТАПЫ" title="Порядок заказа" lead="От расчёта до получения готовых изделий." />
          <InfoStepFlow steps={deliveryOrderSteps} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
