import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CtaBand } from "@/components/site";
import { JsonLd, faqJsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-shell";
import { faqItems } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Часто задаваемые вопросы",
  description: "13 ответов о порошковой покраске: сроки, гарантия, доставка, подготовка, декоры и первый заказ.",
  path: "/info/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Вопросы и ответы", href: "/info/faq" }]}
        title={<>Всё важное<br />до старта работ</>}
        lead="Собрали ответы, которые чаще всего задают до первого заказа."
      />
      <section className="section section--white">
        <div className="container faq faq--page">
          {faqItems.map((item) => (
            <details className="reveal" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
          <p className="faq__more reveal">Не нашли ответ? <Link href="/kontakti#request">Оставьте заявку</Link> или <Link href="/napisat-direktoru">напишите директору</Link>.</p>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={faqJsonLd(faqItems)} />
    </>
  );
}
