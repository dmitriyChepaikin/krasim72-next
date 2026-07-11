const RU_PHONE_DIGIT_COUNT = 11;

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function toRuPhoneDigits(value: string): string {
  let digits = digitsOnly(value);
  if (!digits) return "";

  if (digits.startsWith("8")) {
    digits = `7${digits.slice(1)}`;
  } else if (!digits.startsWith("7")) {
    digits = `7${digits}`;
  }

  return digits.slice(0, RU_PHONE_DIGIT_COUNT);
}

export function formatRuPhoneDisplay(value: string): string {
  const digits = toRuPhoneDigits(value);
  if (!digits) return "";

  const local = digits.slice(1);
  let result = "+7";

  if (!local.length) return result;

  result += ` (${local.slice(0, 3)}`;
  if (local.length <= 3) return result;

  result += `) ${local.slice(3, 6)}`;
  if (local.length <= 6) return result;

  result += `-${local.slice(6, 8)}`;
  if (local.length <= 8) return result;

  result += `-${local.slice(8, 10)}`;
  return result;
}

export function formatPhoneForSubmit(value: string): string {
  const digits = toRuPhoneDigits(value);
  if (!digits) return "";
  return formatRuPhoneDisplay(digits);
}

export function countPhoneDigits(value: string): number {
  return toRuPhoneDigits(value).length;
}

export function isPhoneComplete(value: string): boolean {
  return countPhoneDigits(value) === RU_PHONE_DIGIT_COUNT;
}

export type ContactMode = "neutral" | "phone" | "email";

export function detectContactMode(value: string): ContactMode {
  const trimmed = value.trim();
  if (!trimmed) return "neutral";
  if (trimmed.includes("@")) return "email";
  if (/[a-zA-Z]/.test(trimmed)) return "email";
  if (/^\+|^8|\d/.test(trimmed)) return "phone";
  return "neutral";
}

export function shouldUsePhoneMask(value: string): boolean {
  return detectContactMode(value) === "phone";
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed.includes("@")) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function isValidContact(value: string): boolean {
  const mode = detectContactMode(value);
  if (mode === "email") return isValidEmail(value);
  if (mode === "phone") return isPhoneComplete(value);
  return false;
}

/** @deprecated Use detectContactMode === "email" */
export function isEmailLike(value: string): boolean {
  return detectContactMode(value) === "email";
}

export function normalizeContactForSubmit(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (detectContactMode(trimmed) === "email") return trimmed;
  return formatPhoneForSubmit(trimmed);
}

export function cursorAfterPhoneFormat(display: string, digitsBeforeCursor: number): number {
  if (digitsBeforeCursor <= 0) return display.startsWith("+7") ? 2 : 0;

  let digitsSeen = 0;
  for (let index = 0; index < display.length; index += 1) {
    if (!/\d/.test(display[index])) continue;
    digitsSeen += 1;
    if (digitsSeen === digitsBeforeCursor) return index + 1;
  }

  return display.length;
}
