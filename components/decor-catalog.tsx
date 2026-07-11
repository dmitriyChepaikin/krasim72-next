import Image from "next/image";
import { decorCatalog } from "@/lib/site-data";

export function DecorCatalogGrid({ group }: { group?: "wood" | "catalog" }) {
  const items = group ? decorCatalog.filter((item) => item.group === group) : decorCatalog;

  return (
    <div className="decor-grid">
      {items.map((item) => (
        <article className="decor-card reveal" key={`${item.code}-${item.name}`}>
          <div className="decor-card__media">
            <Image src={item.image} alt={`Декор ${item.name}`} fill sizes="(max-width: 780px) 100vw, (max-width: 1200px) 50vw, 33vw" />
          </div>
          <div className="decor-card__body">
            <span className="decor-card__code">{item.code}</span>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
