import Link from "next/link";
import { Calculator, CreditCard, Receipt, Tags } from "lucide-react";
import { CostCalculator } from "@/components/calculator";
import { CtaBand } from "@/components/site";
import { CatalogIntro, IconPreviewStrip } from "@/components/catalog-intro";
import { PriceCardGroups } from "@/components/price-cards";
import { formatPrice, prices } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";
import { priceGroups, promotions, verifiedFacts } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Калькулятор стоимости порошковой покраски",
  description: "Прайс порошковой покраски в Тюмени: цены на металл, профиль, диски, ограждения, декор и пескоструй, онлайн-калькулятор и скидки за объём.",
  path: "/stoimost",
});

export default function CostPage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Стоимость", href: "/stoimost" }]}
        eyebrow="СТОИМОСТЬ"
        title={["Сколько стоит", "покраска"]}
        lead="Предварительный расчёт по базовым тарифам. Итоговую смету подготовим после фото, чертежа или осмотра."
        chips={["Онлайн-расчёт", "Базовые тарифы", `Мин. заказ ${verifiedFacts.minOrder}`]}
        preview={(
          <IconPreviewStrip items={[
            { label: "Расчёт", icon: <Calculator /> },
            { label: "Тарифы", icon: <Tags /> },
            { label: "Оплата", icon: <CreditCard /> },
            { label: "Прайс", icon: <Receipt /> },
          ]} />
        )}
      />
      <section className="section section--tight-top">
        <div className="container">
          <CostCalculator />
        </div>
      </section>
      <section className="section section--white" id="promotions">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">АКЦИИ</span><h2>Скидки и спецусловия</h2></div></div>
          <div className="value-grid">{promotions.map((item) => <article className="value-card reveal" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">ПРАЙС</span><h2>Базовые тарифы</h2></div><p>Минимальная сумма заказа - {verifiedFacts.minOrder}. Макс. габариты: {verifiedFacts.ovenSize}, до {verifiedFacts.maxWeight}.</p></div>
          <PriceCardGroups groups={priceGroups} />
        </div>
      </section>
      <section className="section section--white">
        <div className="container content-grid">
          <h2><span>Что влияет</span><span>на итоговую цену</span></h2>
          <div className="prose surface-panel">
            <span className="eyebrow">УСЛОВИЯ РАСЧЁТА</span>
            <p>Площадь профиля считается как периметр сечения, умноженный на длину. Ограждения - с двух сторон; для частой решётки возможен коэффициент сложности.</p>
            <p>При площади {prices.volumeDiscount.from}–{prices.volumeDiscount.to} м² - скидка {prices.volumeDiscount.percent}%, свыше {prices.volumeDiscount.to} м² - индивидуально. Профиль - от {formatPrice(prices.linearMetre)} ₽/п. м., точную цену уточняйте по спецификации.</p>
            <p>Подробности по гарантии и доставке - в <Link href="/info/warranty">гарантийных обязательствах</Link> и <Link href="/info/dostavka">разделе оплаты</Link>.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
