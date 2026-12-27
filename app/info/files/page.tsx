import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/site";
import { PageHero } from "@/components/page-shell";
import { downloadFiles } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Файлы для скачивания",
  description: "Образец заявки, договор, прайс-лист и каталог декоров «Полимерные покрытия».",
  path: "/info/files",
});

export default function FilesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Главная", href: "/" }, { label: "Информация", href: "/info" }, { label: "Файлы", href: "/info/files" }]}
        title={<>Документы<br />и шаблоны</>}
        lead="Бланки и справочные материалы для оформления заказа."
      />
      <section className="section section--white">
        <div className="container download-grid">
          {downloadFiles.map((file) => (
            <a className="download-card reveal" href={file.href} key={file.title} target={file.href.startsWith("http") ? "_blank" : undefined} rel={file.href.startsWith("http") ? "noopener noreferrer" : undefined}>
              <div>
                <h3>{file.title}</h3>
                <p>{file.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
