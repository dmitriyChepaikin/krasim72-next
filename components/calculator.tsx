"use client";

import Link from "next/link";
import { Calculator, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { CustomSelect } from "@/components/custom-select";

const calculatorServices = {
  profile: { label: "Алюминий и оцинкованная сталь", rate: 420, unit: "м²" },
  metal: { label: "Изделия из чёрного металла", rate: 500, unit: "м²" },
  fences: { label: "Заборы, решётки и ограждения", rate: 800, unit: "м²" },
  wheels: { label: "Автомобильные диски", rate: 3062.5, unit: "шт." },
  decor: { label: "Декор под дерево или камень", rate: 1750, unit: "м²" },
  sandblast: { label: "Пескоструйная обработка", rate: 950, unit: "м²" },
  constructions: { label: "Металлоконструкции", rate: 500, unit: "м²" },
} as const;

const calculatorServiceOptions = Object.entries(calculatorServices).map(([value, item]) => ({
  value,
  label: item.label,
  description: `${item.rate.toLocaleString("ru-RU")} ₽/${item.unit}`,
}));

const complexityOptions = [
  { value: "1", label: "Простая", description: "без коэффициента" },
  { value: "1.15", label: "Средняя", description: "+15% к стоимости окраски" },
  { value: "1.3", label: "Сложная", description: "+30% к стоимости окраски" },
];

type ServiceKey = keyof typeof calculatorServices;

export function CostCalculator() {
  const [service, setService] = useState<ServiceKey>("profile");
  const [quantityInput, setQuantityInput] = useState("10");
  const [complexity, setComplexity] = useState("1");
  const [sandblast, setSandblast] = useState(false);
  const selected = calculatorServices[service];
  const canAddSandblast = selected.unit === "м²" && service !== "sandblast";
  const minimum = selected.unit === "шт." ? 1 : 0.1;
  const maximum = selected.unit === "шт." ? 100 : 5000;
  const quantity = Number(quantityInput.replace(",", "."));
  const quantityError = useMemo(() => {
    if (!quantityInput.trim()) return "Введите объём.";
    if (!Number.isFinite(quantity) || quantity < minimum) return `Минимум - ${minimum.toLocaleString("ru-RU")} ${selected.unit}.`;
    if (selected.unit === "шт." && !Number.isInteger(quantity)) return "Количество дисков указывается целым числом.";
    if (quantity > maximum) return `Онлайн-лимит - ${maximum.toLocaleString("ru-RU")} ${selected.unit}. Больший объём - по заявке.`;
    return "";
  }, [maximum, minimum, quantity, quantityInput, selected.unit]);

  const calculation = useMemo(() => {
    if (quantityError) return null;
    const complexityFactor = Number(complexity);
    const painting = quantity * selected.rate * complexityFactor;
    const preparation = canAddSandblast && sandblast ? quantity * 950 : 0;
    const discount = selected.unit === "м²" && quantity >= 100 && quantity <= 250 ? painting * 0.1 : 0;
    const total = Math.max(1000, painting + preparation - discount);
    return {
      total: Math.ceil(total / 50) * 50,
      discount,
      requiresAgreement: selected.unit === "м²" && quantity > 250,
    };
  }, [canAddSandblast, complexity, quantity, quantityError, sandblast, selected]);

  const requestUrl = calculation
    ? `/kontakti?service=${encodeURIComponent(selected.label)}&estimate=${calculation.total}&quantity=${quantity}%20${encodeURIComponent(selected.unit)}#request`
    : `/kontakti?service=${encodeURIComponent(selected.label)}#request`;

  const normalizePastedValue = (value: string) => {
    const normalized = value.replace(/\s/g, "").replace(",", ".").replace(/[^\d.]/g, "");
    const [whole = "", ...fraction] = normalized.split(".");
    return fraction.length ? `${whole}.${fraction.join("").slice(0, 2)}` : whole;
  };

  return (
    <div className="calculator-card">
      <div className="calculator-card__form">
        <span className="eyebrow">ОНЛАЙН-РАСЧЁТ</span>
        <h2>Предварительная стоимость</h2>
        <p>Расчёт использует базовые тарифы действующего прайс-листа. Точную цену технолог назовёт после осмотра изделия или фотографии.</p>

        <div className="calculator-fields">
          <div className="field-group">
            <span>Что нужно обработать</span>
            <CustomSelect ariaLabel="Что нужно обработать" value={service} options={calculatorServiceOptions} onChange={(nextValue) => setService(nextValue as ServiceKey)} />
          </div>
          <label className="calculator-quantity">
            <span>Объём, {selected.unit}</span>
            <input
              type="number"
              inputMode={selected.unit === "шт." ? "numeric" : "decimal"}
              min={minimum}
              max={maximum}
              step={selected.unit === "шт." ? "1" : "0.1"}
              value={quantityInput}
              aria-invalid={Boolean(quantityError)}
              aria-describedby="calculator-quantity-help"
              onChange={(event) => setQuantityInput(event.target.value)}
              onPaste={(event) => {
                event.preventDefault();
                setQuantityInput(normalizePastedValue(event.clipboardData.getData("text")));
              }}
              onBlur={() => {
                if (!quantityError && quantityInput) setQuantityInput(String(quantity));
              }}
            />
            <small id="calculator-quantity-help" className={quantityError ? "field-message field-message--error" : "field-message"}>
              {quantityError || `Допустимый диапазон: ${minimum.toLocaleString("ru-RU")}–${maximum.toLocaleString("ru-RU")} ${selected.unit}`}
            </small>
          </label>
          <div className="field-group">
            <span>Сложность формы</span>
            <CustomSelect ariaLabel="Сложность формы" value={complexity} options={complexityOptions} onChange={setComplexity} />
          </div>
          {canAddSandblast && <label className="calculator-check"><input type="checkbox" checked={sandblast} onChange={(event) => setSandblast(event.target.checked)} /><span><strong>Нужен пескоструй</strong><small>Удаление ржавчины или старой краски - от 950 ₽/м²</small></span></label>}
        </div>
      </div>

      <aside className="calculator-result" aria-live="polite">
        <Calculator size={32} />
        <small>ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ</small>
        <div className={`calculator-result__price ${quantityError ? "calculator-result__price--invalid" : ""}`}>
          {calculation ? <><span>≈</span><strong>{new Intl.NumberFormat("ru-RU").format(calculation.total)} ₽</strong></> : <strong>Нужна индивидуальная смета</strong>}
        </div>
        <ul>
          <li><CheckCircle2 /> Базовый тариф: {selected.rate.toLocaleString("ru-RU")} ₽/{selected.unit}</li>
          <li><CheckCircle2 /> {calculation?.discount ? "Объёмная скидка 10% учтена" : calculation?.requiresAgreement ? "Скидка свыше 250 м² согласуется отдельно" : "Скидка применяется при объёме от 100 м²"}</li>
          <li><CheckCircle2 /> Минимальная сумма заказа - 1 000 ₽</li>
        </ul>
        <Link className="button button--light" href={requestUrl}>{calculation ? "Уточнить расчёт" : "Запросить индивидуальный расчёт"}</Link>
        <p>Результат не является публичной офертой. На цену влияют состояние металла, геометрия, цвет, фактура и срочность.</p>
      </aside>
    </div>
  );
}
