import { company, companyRequisites } from "@/lib/site-data";

// Открытые реквизиты компании - на страницах «Контакты» и «О компании»
export function Requisites({ title = "Реквизиты компании" }: { title?: string }) {
  const rows = [
    ["Полное наименование", company.legalName],
    ["ИНН", companyRequisites.inn],
    ["КПП", companyRequisites.kpp],
    ["ОГРН", companyRequisites.ogrn],
    ["Адрес", company.address],
    ["Расчётный счёт", companyRequisites.account],
    ["Банк", companyRequisites.bank],
    ["Корреспондентский счёт", companyRequisites.corrAccount],
    ["БИК", companyRequisites.bik],
  ];
  return (
    <section className="section section--white" id="requisites">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="eyebrow">ДОКУМЕНТЫ</span>
            <h2>{title}</h2>
          </div>
          <p>Реквизиты для договоров и счетов. Образец договора и бланк заявки - в разделе «Файлы».</p>
        </div>
        <dl className="requisites reveal">
          {rows.map(([label, value]) => (
            <div className="requisites__row" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
