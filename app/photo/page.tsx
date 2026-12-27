import { JsonLd, worksListJsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-shell";
import { PortfolioGrid, ProductionGallery } from "@/components/gallery";
import { CtaBand } from "@/components/site";
import { WorkSlider } from "@/components/work-slider";
import { pageMetadata } from "@/lib/seo";
import type { GalleryItem } from "@/lib/site-data";
import { productionPhotos, workCategories, works } from "@/lib/works";

const featured = works.filter((work) => work.featured);
const production: GalleryItem[] = productionPhotos.map((photo) => ({ ...photo, category: "Производство" }));

export const metadata = pageMetadata({
  title: "Портфолио работ",
  description:
    "Примеры порошковой покраски и декорирования металла в Тюмени: диски, профиль, двери, ограждения, трубы, детали и металлоконструкции - реальные фото с производства.",
  path: "/photo",
  image: featured[0]?.photos[0].src ?? "/images/hero.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Работы", href: "/photo" }]}
        title={<>Наши<br />работы</>}
        lead="Порошковая покраска и декорирование металла: реальные фотографии с нашего производства. Каждая работа открывается отдельной страницей с деталями."
      />
      {featured.length > 1 ? (
        <section className="section section--white">
          <div className="container">
            <div className="section__head reveal">
              <div>
                <span className="eyebrow">ИЗБРАННОЕ</span>
                <h2>Работы, которыми гордимся</h2>
              </div>
              <p>Листайте ленту стрелками или свайпом - карточка ведёт на страницу работы со всеми фото.</p>
            </div>
            <WorkSlider works={featured} />
          </div>
        </section>
      ) : null}
      <section className="section" id="portfolio">
        <div className="container container--gallery">
          <div className="section__head reveal">
            <div>
              <span className="eyebrow">ПОРТФОЛИО</span>
              <h2>Все работы по услугам</h2>
            </div>
            <p>Выберите направление - покажем работы именно по нему.</p>
          </div>
          <PortfolioGrid works={works} categories={workCategories} />
        </div>
      </section>
      <section className="section section--white">
        <div className="container container--gallery">
          <div className="section__head reveal">
            <div>
              <span className="eyebrow">ПРОИЗВОДСТВО</span>
              <h2>Наш цех</h2>
            </div>
            <p>Путь изделия по цеху: загрузка и навешивание, ванны подготовки, камера напыления, печь полимеризации, декорирование и упаковка.</p>
          </div>
          <ProductionGallery items={production} />
        </div>
      </section>
      <CtaBand />
      <JsonLd data={worksListJsonLd(works)} />
    </>
  );
}
