"use client";

import Link from "next/link";
import { Check, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { isBodyScrollLocked, lockBodyScrollAt, unlockBodyScroll } from "@/lib/body-scroll-lock";
import { submitCallbackForm, TILDA_SUCCESS_MESSAGES } from "@/lib/form-submit";
import { PhoneInput } from "@/components/phone-input";
import { FormError } from "@/components/form-error";

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type CallbackModalProps = {
  open: boolean;
  onClose: () => void;
};

function CallbackForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="lead-form lead-form--compact callback-form"
      onSubmit={async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setError("");
        const result = await submitCallbackForm(event.currentTarget);
        setSubmitting(false);
        if (!result.ok) {
          setError(result.error);
          return;
        }
        setSent(true);
      }}
    >
      {sent ? (
        <div className="form-success">
          <span>
            <Check />
          </span>
          <strong>{TILDA_SUCCESS_MESSAGES.callback}</strong>
        </div>
      ) : (
        <>
          <label>
            <input required name="name" autoComplete="name" placeholder="Ваше имя" aria-label="Ваше имя" />
          </label>
          <label>
            <PhoneInput required name="phone" placeholder="Ваш телефон" aria-label="Ваш телефон" />
          </label>
          {error ? <FormError message={error} /> : null}
          <button className="button button--light callback-form__submit" type="submit" disabled={submitting}>
            {submitting ? "Отправка..." : "Отправить"} <Send size={18} aria-hidden="true" />
          </button>
          <p className="callback-form__policy">
            <Link href="/politika">Политика обработки данных</Link>
          </p>
        </>
      )}
    </form>
  );
}

export function CallbackModal({ open, onClose }: CallbackModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    lockBodyScrollAt(scrollY);

    return () => {
      if (isBodyScrollLocked()) {
        unlockBodyScroll();
      }
    };
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    delete dialog.dataset.focused;
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const modal = (
    <div
      ref={dialogRef}
      className="callback-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="callback-modal-title"
    >
      <button type="button" className="callback-modal__backdrop" aria-label="Закрыть" onClick={onClose} />
      <div className="callback-modal__panel">
        <button
          ref={closeButtonRef}
          type="button"
          className="callback-modal__close"
          aria-label="Закрыть диалоговое окно"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
        <div className="callback-modal__head">
          <h2 id="callback-modal-title" className="callback-modal__title">
            Заказать обратный звонок
          </h2>
          <p className="callback-modal__descr">Оставьте свои контактные данные и мы вам перезвоним</p>
        </div>
        <CallbackForm />
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
