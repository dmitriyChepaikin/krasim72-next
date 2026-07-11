import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

export function InfoSectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="section__head reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {lead && <p>{lead}</p>}
      </div>
    </div>
  );
}

export function InfoHighlightCard({ value, label, text }: { value: string; label: string; text: string }) {
  return (
    <article className="info-highlight reveal">
      <strong>{value}</strong>
      <span>{label}</span>
      <p>{text}</p>
    </article>
  );
}

export function InfoBentoGrid({ items }: { items: { icon: LucideIcon; title: string; text: string }[] }) {
  return (
    <div className="info-bento-grid">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <article className="info-bento-card reveal surface-panel" key={item.title}>
            <span className="info-bento-card__icon" aria-hidden="true"><Icon /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        );
      })}
    </div>
  );
}

export function InfoChecklistGrid({ items, title }: { title?: string; items: string[] }) {
  return (
    <div className="info-checklist reveal">
      {title && <h3>{title}</h3>}
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export function InfoStepFlow({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="info-step-flow">
      {steps.map((step, index) => (
        <li className="info-step-flow__item reveal" key={step.title}>
          <span className="info-step-flow__num">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function BrandCardGrid({ items }: { items: { name: string; origin: string; traits: string[]; description: string }[] }) {
  return (
    <div className="brand-card-grid">
      {items.map((brand) => (
        <article className="brand-card reveal surface-panel" key={brand.name}>
          <div className="brand-card__head">
            <h3>{brand.name}</h3>
            <span>{brand.origin}</span>
          </div>
          <div className="brand-card__traits">
            {brand.traits.map((trait) => <span key={trait}>{trait}</span>)}
          </div>
          <p>{brand.description}</p>
        </article>
      ))}
    </div>
  );
}

export function InfoAsidePanel({ children }: { children: ReactNode }) {
  return <aside className="info-aside-panel reveal surface-panel">{children}</aside>;
}
