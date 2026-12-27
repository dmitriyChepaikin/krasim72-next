import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";
import { Requisites } from "@/components/requisites";
import { LeadForm, MessengerLinks } from "@/components/site";
import { pageMetadata } from "@/lib/seo";
import { company, verifiedFacts } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Контакты",
  description: `Адрес, телефон, режим работы и реквизиты производства порошковой покраски «Полимерные покрытия» в Тюмени: ${company.address}.`,
  path: "/kontakti",
});

export default function ContactsPage() {
  return <>
    <section className="page-hero"><div className="container"><Breadcrumbs crumbs={[{ label: "Главная", href: "/" }, { label: "Контакты", href: "/kontakti" }]} /><div className="page-hero__row"><h1>Будем<br/>на связи</h1><p>Позвоните или оставьте заявку. Для быстрой оценки подготовьте фото, размеры и количество изделий.</p></div></div></section>
    <section className="section section--white"><div className="container contacts-grid"><div className="contacts-card"><span className="eyebrow eyebrow--light">КОНТАКТЫ ПРОИЗВОДСТВА</span><div className="contact-row"><small><Phone size={14}/> ТЕЛЕФОН</small><a href={company.phoneHref}>{company.phone}</a></div><div className="contact-row"><small><Mail size={14}/> ПОЧТА</small><a href={`mailto:${company.email}`}>{company.email}</a></div><div className="contact-row"><small><MapPin size={14}/> АДРЕС</small><strong>{company.address}</strong></div><div className="contact-row"><small><Clock size={14}/> РЕЖИМ РАБОТЫ</small><strong>{company.hours}</strong><span>Обед {verifiedFacts.lunchBreak}</span><span>Кроме государственных праздников</span></div><div className="contact-messengers"><small>НАПИСАТЬ В МЕССЕНДЖЕР</small><MessengerLinks/></div></div><div className="map"><iframe title="«Полимерные покрытия», Тюмень, улица Тополиная, 6" src="https://yandex.ru/map-widget/v1/?ll=65.6686027%2C57.1206713&z=17&pt=65.6686027%2C57.1206713%2Cpm2rdm" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="map__label" aria-hidden="true"><strong>Полимерные покрытия</strong><span>ул. Тополиная, 6, офис 103</span></div><a className="map__fallback" href="https://yandex.ru/maps/?mode=routes&rtext=~57.1206713%2C65.6686027&rtt=auto" target="_blank" rel="noopener noreferrer">Открыть маршрут в Яндекс Картах ↗</a></div></div></section>
    <Requisites />
    <section className="section" id="request"><div className="container service-detail"><div><span className="eyebrow">РАССЧИТАТЬ ЗАКАЗ</span><h2>Оставьте заявку технологу</h2><p>Мы уточним детали, поможем выбрать покрытие и подготовим предварительный расчёт. Обычно отвечаем в течение 15 минут в рабочее время.</p><ul className="feature-list"><li>Консультация бесплатно</li><li>Стоимость фиксируем до начала работ</li><li>Гарантия {verifiedFacts.warrantyYears} года на отслоение покрытия</li></ul></div><LeadForm compact/></div></section>
    <JsonLd data={breadcrumbJsonLd([{ name: "Главная", href: "/" }, { name: "Контакты", href: "/kontakti" }])} />
  </>;
}
