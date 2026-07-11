import { PriceGroup, PriceRow } from "@/lib/site-data";

function PriceValue({ price }: { price: string }) {
  if (price.toLowerCase() === "индивидуально") {
    return <span className="price-card__badge">индивидуально</span>;
  }
  return <span className="price-card__price">{price}</span>;
}

function PriceCard({ row }: { row: PriceRow }) {
  return (
    <article className="price-card reveal">
      <h3 className="price-card__service">{row.service}</h3>
      <div className="price-card__meta">
        <span className="price-card__unit">{row.unit}</span>
        <PriceValue price={row.price} />
      </div>
      {row.note && <p className="price-card__note">{row.note}</p>}
    </article>
  );
}

export function PriceCardGroups({ groups }: { groups: PriceGroup[] }) {
  return (
    <div className="price-groups">
      {groups.map((group) => (
        <section className="price-group reveal" key={group.title} aria-labelledby={`price-group-${group.title}`}>
          <header className="price-group__head">
            <span className="eyebrow">{group.eyebrow}</span>
            <h3 id={`price-group-${group.title}`}>{group.title}</h3>
          </header>
          <div className="price-card-grid">
            {group.rows.map((row) => <PriceCard row={row} key={row.service} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
