import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/site";
import { CatalogIntro, DecorPreviewStrip } from "@/components/catalog-intro";
import { DecorCatalogGrid } from "@/components/decor-catalog";
import { decorCatalog } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Каталог декоров",
  description: "Декоративные плёнки под дерево и камень для порошковой сублимации металла в Тюмени.",
  path: "/info/decor",
});

const previewItems = decorCatalog.filter((item) => item.group === "wood").slice(0, 4).map((item) => ({
  name: item.name,
  image: item.image,
}));

export default function DecorPage() {
  return (
    <>
      <CatalogIntro
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Каталог декоров", href: "/info/decor" }]}
        eyebrow="ДЕКОРИРОВАНИЕ"
        title={["Каталог", "декоров"]}
        lead="Древесные и каменные плёнки для сублимации профиля и металлоизделий. Выберите декор по образцу или номеру в каталоге."
        chips={["17+ вариантов", "Дуб, сосна, венге", "Сублимация под дерево"]}
        preview={<DecorPreviewStrip items={previewItems} />}
        notice={{
          eyebrow: "ПЕРЕД ЗАКАЗОМ",
          title: "Точность передачи рисунка",
          body: (
            <>
              <p>Электронные и типографические образцы не гарантируют точную передачу оттенка и структуры. Фактура дерева по ширине плёнки неоднородна - возможно отклонение от образца.</p>
              <p>Для заказа укажите название или номер декора. Подробнее об услуге - <Link href="/uslugi/dekorativnaya-pokraska">декоративная покраска</Link>.</p>
            </>
          ),
          cta: { href: "/kontakti", label: "Посмотреть образцы в офисе" },
        }}
      />
      <section className="section section--white">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">СТАНДАРТНЫЕ ДЕКОРЫ</span><h2>Древесные текстуры</h2><p>Базовые варианты декоративных плёнок для сублимации профиля и металлоизделий.</p></div></div>
          <DecorCatalogGrid group="wood" />
        </div>
      </section>
      <section className="section section--tint">
        <div className="container">
          <div className="section__head reveal"><div><span className="eyebrow">РАСШИРЕННЫЙ КАТАЛОГ</span><h2>Дополнительные декоры</h2><p>Номерные варианты из полного каталога плёнок - уточняйте наличие у менеджера.</p></div></div>
          <DecorCatalogGrid group="catalog" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
