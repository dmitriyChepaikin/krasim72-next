import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";
import { CtaBand } from "@/components/site";
import { services } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Услуги порошковой покраски",
  description: "Порошковая покраска металла, дисков, конструкций и ограждений, декоративные покрытия и пескоструйная обработка в Тюмени.",
  path: "/uslugi",
});

export default function ServicesPage() {
  return <>
    <section className="page-hero"><div className="container"><Breadcrumbs crumbs={[{ label: "Главная", href: "/" }, { label: "Услуги", href: "/uslugi" }]} /><div className="page-hero__row"><h1>Услуги<br />покраски</h1><p>От подготовки поверхности до финального контроля. Выберите направление или пришлите задачу - подскажем оптимальную технологию.</p></div></div></section>
    <section className="section section--white"><div className="container"><div className="services-grid">{services.map((s)=><Link className="service-card reveal" href={`/uslugi/${s.slug}`} key={s.slug}><div className="service-card__image"><Image src={s.image} alt={s.title} width={720} height={600}/><span className="service-card__price">{s.price}</span></div><div className="service-card__body"><h3>{s.title}</h3><p>{s.short}</p><div className="service-card__link">Подробнее <span><ArrowUpRight size={17}/></span></div></div></Link>)}</div></div></section>
    <CtaBand />
    <JsonLd data={breadcrumbJsonLd([{ name: "Главная", href: "/" }, { name: "Услуги", href: "/uslugi" }])} />
  </>;
}
