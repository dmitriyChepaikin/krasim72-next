import Link from "next/link";
import { Fragment } from "react";

export type BreadcrumbItem = { label: string; href?: string };

// Последний пункт - текущая страница: в разметке это ссылка на себя (для Schema.org),
// а на экране - обычный текст с aria-current
export function Breadcrumbs({ crumbs }: { crumbs: BreadcrumbItem[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Навигация">
      {crumbs.map((crumb, index) => {
        const isCurrent = index === crumbs.length - 1;
        return (
          <Fragment key={`${crumb.label}-${index}`}>
            {index > 0 && <span className="breadcrumbs__sep" aria-hidden="true">→</span>}
            {crumb.href && !isCurrent ? (
              <Link href={crumb.href}>{crumb.label}</Link>
            ) : (
              <span className="breadcrumbs__current" aria-current="page">{crumb.label}</span>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
