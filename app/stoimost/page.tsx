import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, CreditCard, Receipt, Tags } from "lucide-react";
import { CostCalculator } from "@/components/calculator";
import { CtaBand } from "@/components/site";
import { CatalogIntro, IconPreviewStrip } from "@/components/catalog-intro";
import { PriceCardGroups } from "@/components/price-cards";
import { priceGroups, promotions, verifiedFacts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Калькулятор стоимости порошковой покраски",
  description: "Предварительный расчёт и полный прайс порошковой покраски металла, профиля, дисков, ограждений и пескоструя в Тюмени.",
};

export default function CostPage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Стоимость" }]}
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
            <p>При площади 100–250 м² - скидка 10%, свыше 250 м² - индивидуально. Профиль от 40 ₽/п. м. - уточняйте по спецификации.</p>
            <p>Подробности по гарантии и доставке - в <Link href="/info/warranty">гарантийных обязательствах</Link> и <Link href="/info/dostavka">разделе оплаты</Link>.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
