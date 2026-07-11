import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

type Crumb = { label: string; href?: string };

type CatalogIntroProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: [string, string];
  lead: string;
  chips: string[];
  preview: ReactNode;
  notice?: {
    eyebrow: string;
    title: string;
    body: ReactNode;
    cta?: { href: string; label: string };
  };
};

export function CatalogIntro({ crumbs, eyebrow, title, lead, chips, preview, notice }: CatalogIntroProps) {
  return (
    <section className="catalog-intro">
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />

        <div className="catalog-intro__hero reveal">
          <div className="catalog-intro__copy">
            <span className="eyebrow">{eyebrow}</span>
            <h1><span>{title[0]}</span><span>{title[1]}</span></h1>
            <p>{lead}</p>
            <div className="catalog-intro__chips" aria-label="Ключевые факты">
              {chips.map((chip) => <span className="catalog-intro__chip" key={chip}>{chip}</span>)}
            </div>
          </div>
          <div className="catalog-intro__preview" aria-hidden={false}>
            {preview}
          </div>
        </div>

        {notice && (
          <aside className="catalog-intro__notice reveal" aria-label={notice.title}>
            <div className="catalog-intro__notice-icon" aria-hidden="true"><Info /></div>
            <div className="catalog-intro__notice-copy">
              <span className="eyebrow">{notice.eyebrow}</span>
              <h2>{notice.title}</h2>
              <div className="catalog-intro__notice-body">{notice.body}</div>
            </div>
            {notice.cta && (
              <Link className="catalog-intro__notice-cta link-arrow" href={notice.cta.href}>
                {notice.cta.label} <ArrowUpRight size={16} />
              </Link>
            )}
          </aside>
        )}
      </div>
      <JsonLd data={breadcrumbJsonLd(crumbs.filter((c) => c.href).map((c) => ({ name: c.label, href: c.href! })))} />
    </section>
  );
}

export function IconPreviewStrip({ items }: { items: { label: string; icon: ReactNode }[] }) {
  return (
    <div className="catalog-preview-strip catalog-preview-strip--icons" aria-hidden="true">
      {items.map((item) => (
        <div className="catalog-preview-strip__icon" key={item.label} title={item.label}>
          {item.icon}
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function BrandPreviewStrip({ brands }: { brands: string[] }) {
  return (
    <div className="catalog-preview-strip catalog-preview-strip--brands" aria-label="Бренды красок">
      {brands.map((brand) => (
        <div className="catalog-preview-strip__brand" key={brand}>{brand.slice(0, 2)}</div>
      ))}
    </div>
  );
}

export function DecorPreviewStrip({ items }: { items: { name: string; image: string }[] }) {
  return (
    <div className="catalog-preview-strip catalog-preview-strip--decor">
      {items.map((item) => (
        <div className="catalog-preview-strip__item" key={item.image} title={item.name}>
          <Image src={item.image} alt={item.name} fill sizes="(max-width: 1024px) 80px, 120px" />
        </div>
      ))}
    </div>
  );
}

export function RalPreviewStrip({ swatches }: { swatches: { code: string; hex: string }[] }) {
  return (
    <div className="catalog-preview-strip catalog-preview-strip--ral" aria-label="Примеры оттенков RAL">
      {swatches.map((swatch) => (
        <div className="catalog-preview-strip__swatch" key={swatch.code} title={swatch.code} style={{ backgroundColor: swatch.hex }} />
      ))}
    </div>
  );
}
