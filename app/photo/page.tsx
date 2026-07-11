import type { Metadata } from "next";
import { CtaBand } from "@/components/site";
import { ProductionGallery, WorksGallery } from "@/components/gallery";
import { PageHero } from "@/components/page-shell";
import { galleryProduction, galleryWorks } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Галерея работ",
  description: "Примеры порошковой покраски профиля, дисков, дверей, труб, деталей и производственных участков в Тюмени.",
};

const categories = [...new Set(galleryWorks.map((item) => item.category))];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Работы" }]}
        title={<>Галерея<br />работ</>}
        lead="Реальные направления, материалы и покрытия - с привязкой к услугам."
      />
      <section className="section section--white">
        <div className="container container--gallery">
          <WorksGallery items={galleryWorks} categories={categories} />
        </div>
      </section>
      <section className="section">
        <div className="container container--gallery">
          <div className="section__head reveal">
            <div>
              <span className="eyebrow">ПРОИЗВОДСТВО</span>
              <h2>Наш цех</h2>
            </div>
            <p>Линии нанесения, печь полимеризации и участок декорирования.</p>
          </div>
          <ProductionGallery items={galleryProduction} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
