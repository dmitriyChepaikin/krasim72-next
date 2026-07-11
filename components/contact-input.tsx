"use client";

import { useCallback, useEffect, useRef, useState, type InputHTMLAttributes } from "react";
import {
  type ContactMode,
  cursorAfterPhoneFormat,
  detectContactMode,
  digitsOnly,
  formatRuPhoneDisplay,
  isPhoneComplete,
  isValidContact,
  isValidEmail,
  shouldUsePhoneMask,
  toRuPhoneDigits,
} from "@/lib/phone-mask";

const PHONE_PLACEHOLDER = "+7 (___) ___-__-__";
const EMAIL_PLACEHOLDER = "name@example.com";

type ContactInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode" | "value" | "defaultValue" | "onChange" | "placeholder"> & {
  name: string;
  placeholder?: string;
};

export function ContactInput({
  name,
  required,
  placeholder: placeholderProp,
  autoComplete = "tel",
  onFocus,
  onBlur,
  ...props
}: ContactInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [display, setDisplay] = useState("");
  const [mode, setMode] = useState<ContactMode>("neutral");

  const phonePlaceholder = placeholderProp ?? PHONE_PLACEHOLDER;
  const activePlaceholder = mode === "email" ? EMAIL_PLACEHOLDER : phonePlaceholder;

  const applyPhoneValue = useCallback((raw: string, cursorDigitsBefore?: number) => {
    const formatted = formatRuPhoneDisplay(raw);
    setDisplay(formatted);
    setMode(formatted ? "phone" : "neutral");

    requestAnimationFrame(() => {
      const input = inputRef.current;
      if (!input || typeof cursorDigitsBefore !== "number") return;
      const nextCursor = cursorAfterPhoneFormat(formatted, cursorDigitsBefore);
      input.setSelectionRange(nextCursor, nextCursor);
    });
  }, []);

  const applyEmailValue = useCallback((raw: string) => {
    setDisplay(raw);
    setMode(raw ? "email" : "neutral");
  }, []);

  const syncValidity = useCallback(() => {
    const input = inputRef.current;
    if (!input) return;

    const trimmed = display.trim();
    if (!trimmed) {
      input.setCustomValidity(required ? "Укажите телефон или электронную почту" : "");
      return;
    }

    if (mode === "email" || detectContactMode(trimmed) === "email") {
      input.setCustomValidity(isValidEmail(trimmed) ? "" : "Укажите корректный e-mail");
      return;
    }

    if (mode === "phone" || detectContactMode(trimmed) === "phone") {
      input.setCustomValidity(isPhoneComplete(trimmed) ? "" : "Введите полный номер телефона");
      return;
    }

    input.setCustomValidity(isValidContact(trimmed) ? "" : "Укажите телефон или электронную почту");
  }, [display, mode, required]);

  useEffect(() => {
    syncValidity();
  }, [syncValidity]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.currentTarget.value;
    const nextMode = detectContactMode(nextValue);

    if (nextMode === "email") {
      applyEmailValue(nextValue);
      return;
    }

    if (nextMode === "phone" || shouldUsePhoneMask(nextValue)) {
      const trimmed = nextValue.trim();
      if (trimmed === "+" || trimmed === "+7") {
        setDisplay(trimmed);
        setMode("phone");
        return;
      }

      const input = event.currentTarget;
      const cursor = input.selectionStart ?? input.value.length;
      const digitsBeforeCursor = digitsOnly(input.value.slice(0, cursor)).length;
      applyPhoneValue(nextValue, digitsBeforeCursor);
      return;
    }

    setDisplay(nextValue);
    setMode("neutral");
  };

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    onFocus?.(event);
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    if (mode === "phone" && (display === "+" || display === "+7")) {
      setDisplay("");
      setMode("neutral");
    }
    syncValidity();
    onBlur?.(event);
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").trim();
    if (!pasted) return;

    if (detectContactMode(pasted) === "email") {
      applyEmailValue(pasted);
      return;
    }

    if (shouldUsePhoneMask(pasted)) {
      applyPhoneValue(pasted, toRuPhoneDigits(pasted).length);
      return;
    }

    setDisplay(pasted);
    setMode("neutral");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (mode !== "phone" || event.key !== "Backspace" || !inputRef.current) return;

    const input = inputRef.current;
    const cursor = input.selectionStart ?? 0;
    const selectionEnd = input.selectionEnd ?? cursor;
    if (cursor !== selectionEnd) return;

    if (cursor > 0 && !/\d/.test(input.value[cursor - 1])) {
      event.preventDefault();
      const digitsBefore = digitsOnly(input.value.slice(0, cursor - 1)).length;
      const rawDigits = toRuPhoneDigits(input.value).slice(0, -1);
      applyPhoneValue(rawDigits, digitsBefore);
    }
  };

  const inputType = mode === "email" ? "email" : mode === "phone" ? "tel" : "text";
  const inputMode = mode === "email" ? "email" : mode === "phone" ? "numeric" : "text";

  return (
    <input
      {...props}
      ref={inputRef}
      type={inputType}
      inputMode={inputMode}
      autoComplete={mode === "email" ? "email" : autoComplete}
      name={name}
      required={required}
      placeholder={activePlaceholder}
      value={display}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onPaste={handlePaste}
      onKeyDown={handleKeyDown}
    />
  );
}
