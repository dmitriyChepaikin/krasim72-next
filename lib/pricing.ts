// Цены сайта сведены в одном месте, чтобы калькулятор, прайс, карточки услуг
// и микроразметка не расходились. Числа - по прайсу базового сайта krasim72.ru.
export const prices = {
  // Плоские и профильные изделия из алюминия и оцинкованной стали
  aluminiumSteel: 450,
  // Отдельной строки для чёрного металла в прайсе базового сайта нет - значение уточнить
  blackSteel: 500,
  // Профиль: от, ₽ за погонный метр (площадь = периметр сечения × длина)
  linearMetre: 70,
  // Отдельной строки для ограждений в прайсе базового сайта нет - значение уточнить
  fences: 800,
  wheelsPerSet: 12250,
  decor: 1850,
  sandblast: 1050,
  // Объёмная скидка на окраску, м²
  volumeDiscount: { from: 100, to: 250, percent: 5 },
  minOrder: 1000,
} as const;

const numberFormat = new Intl.NumberFormat("ru-RU");

// 12250 -> "12 250"
export function formatPrice(value: number) {
  return numberFormat.format(value);
}
