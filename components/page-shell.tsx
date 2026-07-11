import Link from "next/link";
import { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

type Crumb = { label: string; href?: string };

export function PageHero({ crumbs, title, lead, children }: { crumbs: Crumb[]; title: ReactNode; lead?: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
        <div className="page-hero__row">
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </div>
        {children}
      </div>
      <JsonLd data={breadcrumbJsonLd(crumbs.filter((c) => c.href).map((c) => ({ name: c.label, href: c.href! })))} />
    </section>
  );
}

export function InfoCardGrid({ items }: { items: { href: string; title: string; description: string }[] }) {
  return (
    <div className="info-card-grid">
      {items.map((item) => (
        <Link className="info-card reveal" href={item.href} key={item.href}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </Link>
      ))}
    </div>
  );
}

export function ProseSection({ eyebrow, title, children, tone = "white" }: { eyebrow?: string; title: ReactNode; children: ReactNode; tone?: "white" | "sand" | "tint" }) {
  const toneClass = tone === "white" ? "section--white" : tone === "sand" ? "section--sand" : "section--tint";
  return (
    <section className={`section ${toneClass}`}>
      <div className="container content-grid">
        <h2>{title}</h2>
        <div className="prose surface-panel">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {children}
        </div>
      </div>
    </section>
  );
}
