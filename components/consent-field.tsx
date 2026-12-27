import Link from "next/link";

// Обязательное согласие на обработку персональных данных (152-ФЗ) - для всех форм сайта
export function ConsentField() {
  return (
    <label className="consent-field">
      <input required name="consent" type="checkbox" />
      <span>Я даю <Link href="/politika">согласие на обработку персональных данных</Link></span>
    </label>
  );
}
