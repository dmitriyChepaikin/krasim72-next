"use client";

import { useCallback, useEffect, useRef, useState, type InputHTMLAttributes } from "react";
import {
  countPhoneDigits,
  cursorAfterPhoneFormat,
  digitsOnly,
  formatRuPhoneDisplay,
  isPhoneComplete,
  toRuPhoneDigits,
} from "@/lib/phone-mask";

type PhoneInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode" | "value" | "defaultValue" | "onChange"> & {
  name: string;
};

export function PhoneInput({
  name,
  required,
  placeholder,
  "aria-label": ariaLabel,
  autoComplete = "tel",
  onFocus,
  onBlur,
  ...props
}: PhoneInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [display, setDisplay] = useState("");

  const applyValue = useCallback((raw: string, cursorDigitsBefore?: number) => {
    const formatted = formatRuPhoneDisplay(raw);
    setDisplay(formatted);

    requestAnimationFrame(() => {
      const input = inputRef.current;
      if (!input) return;

      if (typeof cursorDigitsBefore === "number") {
        const nextCursor = cursorAfterPhoneFormat(formatted, cursorDigitsBefore);
        input.setSelectionRange(nextCursor, nextCursor);
      }
    });
  }, []);

  const syncValidity = useCallback(() => {
    const input = inputRef.current;
    if (!input) return;

    const digits = countPhoneDigits(display);
    if (!digits) {
      input.setCustomValidity(required ? "Укажите номер телефона" : "");
      return;
    }

    if (!isPhoneComplete(display)) {
      input.setCustomValidity("Введите полный номер телефона");
      return;
    }

    input.setCustomValidity("");
  }, [display, required]);

  useEffect(() => {
    syncValidity();
  }, [syncValidity]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const cursor = input.selectionStart ?? input.value.length;
    const digitsBeforeCursor = digitsOnly(input.value.slice(0, cursor)).length;
    applyValue(input.value, digitsBeforeCursor);
  };

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    if (!display) applyValue("+7");
    onFocus?.(event);
  };

  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    if (display === "+7") setDisplay("");
    syncValidity();
    onBlur?.(event);
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text");
    applyValue(pasted, toRuPhoneDigits(pasted).length);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Backspace" || !inputRef.current) return;

    const input = inputRef.current;
    const cursor = input.selectionStart ?? 0;
    const selectionEnd = input.selectionEnd ?? cursor;

    if (cursor !== selectionEnd) return;

    if (cursor > 0 && !/\d/.test(input.value[cursor - 1])) {
      event.preventDefault();
      const digitsBefore = digitsOnly(input.value.slice(0, cursor - 1)).length;
      const rawDigits = toRuPhoneDigits(input.value).slice(0, -1);
      applyValue(rawDigits, digitsBefore);
    }
  };

  return (
    <input
      {...props}
      ref={inputRef}
      type="tel"
      inputMode="numeric"
      autoComplete={autoComplete}
      name={name}
      required={required}
      placeholder={placeholder}
      aria-label={ariaLabel}
      value={display}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onPaste={handlePaste}
      onKeyDown={handleKeyDown}
    />
  );
}
