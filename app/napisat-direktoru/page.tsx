import { pageMetadata } from "@/lib/seo";
import { CtaBand, DirectorForm } from "@/components/site";
import { PageHero } from "@/components/page-shell";

export const metadata = pageMetadata({
  title: "Написать директору",
  description: "Обращение к руководству «Полимерные покрытия»: предложения, жалобы, нестандартные запросы.",
  path: "/napisat-direktoru",
});

export default function DirectorPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Написать директору", href: "/napisat-direktoru" }]}
        title={<>Написать<br />директору</>}
        lead="Канал для предложений, жалоб и вопросов, которые требуют внимания руководства."
      />
      <section className="section section--tint" id="request">
        <div className="container service-detail">
          <div className="surface-panel reveal">
            <span className="eyebrow">ОБРАЩЕНИЕ</span>
            <h2>Мы читаем каждое письмо</h2>
            <p>Опишите ситуацию максимально конкретно - это ускорит ответ. Для срочных производственных вопросов лучше позвонить по телефону +7 (3452) 49-49-17.</p>
          </div>
          <DirectorForm />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
