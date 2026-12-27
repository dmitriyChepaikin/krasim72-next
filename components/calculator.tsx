"use client";

import Link from "next/link";
import { Calculator, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { CustomSelect } from "@/components/custom-select";
import { formatPrice, prices } from "@/lib/pricing";
import type { CalculatorKey } from "@/lib/service-content";

// Тарифы калькулятора - из общего прайса (lib/pricing.ts).
// unit "м²" - площадные работы (скидка за объём, пескоструй); иначе - счётный товар.
const calculatorServices = {
  profile: { label: "Алюминий, оцинковка, профиль", rate: prices.aluminiumSteel, unit: "м²" },
  metal: { label: "Изделия из чёрного металла", rate: prices.blackSteel, unit: "м²" },
  fences: { label: "Заборы, решётки и ограждения", rate: prices.fences, unit: "м²" },
  wheels: { label: "Автомобильные диски", rate: prices.wheelsPerSet, unit: "комплект" },
  decor: { label: "Декор под дерево или камень", rate: prices.decor, unit: "м²" },
  sandblast: { label: "Пескоструйная обработка", rate: prices.sandblast, unit: "м²" },
  constructions: { label: "Металлоконструкции", rate: prices.aluminiumSteel, unit: "м²" },
} as const satisfies Record<CalculatorKey, { label: string; rate: number; unit: string }>;

const calculatorServiceOptions = Object.entries(calculatorServices).map(([value, item]) => ({
  value,
  label: item.label,
  description: `${item.rate.toLocaleString("ru-RU")} ₽/${item.unit}`,
}));

const isArea = (unit: string) => unit === "м²";
// Что писать в сводке вместо строк про скидку за площадь
const countableNotes: Record<string, string> = {
  wheels: "В цену комплекта из 4 дисков входят смывка, пескоструй, грунт, цвет, лак и упаковка",
};

const complexityOptions = [
  { value: "1", label: "Простая", description: "без надбавки" },
  { value: "1.15", label: "Средняя", description: "+15% к стоимости окраски" },
  { value: "1.3", label: "Сложная", description: "+30% к стоимости окраски" },
];

// Расшифровка сложности формы - чтобы было понятно, какой вариант выбирать
const complexityHelp: Record<string, string> = {
  "1": "Листы, профиль, трубы, панели - ровные поверхности без сварных узлов и полостей.",
  "1.15": "Сварные рамы и каркасы, изделия с рёбрами, полками и закрытыми профилями.",
  "1.3": "Решётки, ковка, частые прутья, глубокие полости и труднодоступные места.",
};

const { from: discountFrom, to: discountTo, percent: discountPercent } = prices.volumeDiscount;

type ServiceKey = keyof typeof calculatorServices;

export function CostCalculator({ initialService = "profile" }: { initialService?: CalculatorKey }) {
  const [service, setService] = useState<ServiceKey>(initialService);
  const [quantityInput, setQuantityInput] = useState(isArea(calculatorServices[initialService].unit) ? "10" : "1");
  const [complexity, setComplexity] = useState("1");
  const [sandblast, setSandblast] = useState(false);
  const selected = calculatorServices[service];
  const area = isArea(selected.unit);
  const canAddSandblast = area && service !== "sandblast";
  const minimum = area ? 0.1 : 1;
  const maximum = area ? 5000 : 50;
  const quantity = Number(quantityInput.replace(",", "."));
  const quantityError = useMemo(() => {
    if (!quantityInput.trim()) return "Введите объём.";
    if (!Number.isFinite(quantity) || quantity < minimum) return `Минимум - ${minimum.toLocaleString("ru-RU")} ${selected.unit}.`;
    if (!area && !Number.isInteger(quantity)) return "Количество указывается целым числом.";
    if (quantity > maximum) return `Онлайн-лимит - ${maximum.toLocaleString("ru-RU")} ${selected.unit}. Больший объём - по заявке.`;
    return "";
  }, [area, maximum, minimum, quantity, quantityInput, selected.unit]);

  const calculation = useMemo(() => {
    if (quantityError) return null;
    const complexityFactor = Number(complexity);
    const painting = quantity * selected.rate * complexityFactor;
    const preparation = canAddSandblast && sandblast ? quantity * prices.sandblast : 0;
    const discount = area && quantity >= discountFrom && quantity <= discountTo ? painting * (discountPercent / 100) : 0;
    const total = Math.max(prices.minOrder, painting + preparation - discount);
    return {
      total: Math.ceil(total / 50) * 50,
      discount,
      requiresAgreement: area && quantity > discountTo,
    };
  }, [area, canAddSandblast, complexity, quantity, quantityError, sandblast, selected]);

  // При смене услуги возвращаем разумный объём по умолчанию
  const changeService = (nextValue: string) => {
    const next = nextValue as ServiceKey;
    setService(next);
    setQuantityInput(isArea(calculatorServices[next].unit) ? "10" : "1");
    setSandblast(false);
  };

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
            <CustomSelect ariaLabel="Что нужно обработать" value={service} options={calculatorServiceOptions} onChange={changeService} />
          </div>
          <label className="calculator-quantity">
            <span>{area ? "Объём, м²" : `Количество, ${selected.unit} (4 диска)`}</span>
            <input
              type="number"
              inputMode={area ? "decimal" : "numeric"}
              min={minimum}
              max={maximum}
              step={area ? "0.1" : "1"}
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
            <small className="field-message calculator-help" aria-live="polite">{complexityHelp[complexity]}</small>
          </div>
          {canAddSandblast && <label className="calculator-check"><input type="checkbox" checked={sandblast} onChange={(event) => setSandblast(event.target.checked)} /><span><strong>Нужен пескоструй</strong><small>Удаление ржавчины или старой краски - от {formatPrice(prices.sandblast)} ₽/м²</small></span></label>}
        </div>
      </div>

      <aside className="calculator-result" aria-live="polite">
        <Calculator size={32} />
        <small>ПРЕДВАРИТЕЛЬНЫЙ РАСЧЁТ</small>
        <div className={`calculator-result__price ${quantityError ? "calculator-result__price--invalid" : ""}`}>
          {calculation ? <><span>≈</span><strong>{formatPrice(calculation.total)} ₽</strong></> : <strong>Нужна индивидуальная смета</strong>}
        </div>
        <ul>
          <li><CheckCircle2 /> Базовый тариф: {selected.rate.toLocaleString("ru-RU")} ₽/{selected.unit}</li>
          <li><CheckCircle2 /> {!area ? countableNotes[service] ?? "Цена зависит от размера и числа слоёв покрытия" : calculation?.discount ? `Объёмная скидка ${discountPercent}% учтена` : calculation?.requiresAgreement ? `Скидка свыше ${discountTo} м² согласуется отдельно` : `Скидка ${discountPercent}% при объёме от ${discountFrom} м²`}</li>
          <li><CheckCircle2 /> Минимальная сумма заказа - {formatPrice(prices.minOrder)} ₽</li>
        </ul>
        <Link className="button button--light" href={requestUrl}>{calculation ? "Уточнить расчёт" : "Запросить индивидуальный расчёт"}</Link>
        <p>Результат не является публичной офертой. На цену влияют состояние металла, геометрия, цвет, фактура и срочность.</p>
      </aside>
    </div>
  );
}
