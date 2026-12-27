"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowUpRight, Check, ChevronDown, FileText, Menu, MessageCircle, Phone, Send, UploadCloud, X } from "lucide-react";
import { CallbackModal } from "@/components/callback-modal";
import { FaTelegramPlane, FaViber, FaWhatsapp } from "react-icons/fa";
import { nav, footerServices } from "@/lib/content";
import { companyLinks, infoHubLinks, maxMessengerHref } from "@/lib/site-data";
import { submitCooperationForm, submitDirectorForm, submitLeadForm, TILDA_SUCCESS_MESSAGES } from "@/lib/form-submit";
import { ConsentField } from "@/components/consent-field";
import { CustomSelect } from "@/components/custom-select";
import { ContactInput } from "@/components/contact-input";
import { PhoneInput } from "@/components/phone-input";
import { FormError } from "@/components/form-error";

const directorReasonOptions = [
  { value: "Сотрудничество", label: "Сотрудничество" },
  { value: "Жалоба", label: "Жалоба" },
  { value: "Предложение", label: "Предложение" },
];

function NavDropdown({ label, links, onNavigate }: { label: string; links: { href: string; title: string }[]; onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isDesktopHover = () => window.matchMedia("(hover: hover) and (min-width: 1201px)").matches;

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const closeMenu = () => {
    clearCloseTimer();
    setOpen(false);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setOpen(false), 180);
  };

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    if (!open) return;

    const handlePointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) closeMenu();
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMenu();
      rootRef.current?.querySelector<HTMLElement>("[role='menuitem']")?.focus();
    }
    if (event.key === "Escape") closeMenu();
  };

  const handleItemKeyDown = (event: ReactKeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const items = rootRef.current?.querySelectorAll<HTMLAnchorElement>("[role='menuitem']");
      items?.[Math.min(index + 1, items.length - 1)]?.focus();
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (index === 0) {
        triggerRef.current?.focus();
        return;
      }
      const items = rootRef.current?.querySelectorAll<HTMLAnchorElement>("[role='menuitem']");
      items?.[index - 1]?.focus();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      triggerRef.current?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      className={`nav-dropdown ${open ? "nav-dropdown--open" : ""}`}
      onMouseEnter={() => {
        if (isDesktopHover()) openMenu();
      }}
      onMouseLeave={() => {
        if (isDesktopHover()) scheduleClose();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="nav-dropdown__trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={handleTriggerKeyDown}
      >
        {label}
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div className="nav-dropdown__menu" role="menu" onMouseEnter={clearCloseTimer}>
        <div className="nav-dropdown__panel">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              role="menuitem"
              tabIndex={open ? 0 : -1}
              onClick={() => { closeMenu(); onNavigate?.(); }}
              onKeyDown={(event) => handleItemKeyDown(event, index)}
            >
              {link.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const callbackTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openCallback = (trigger: HTMLButtonElement) => {
    callbackTriggerRef.current = trigger;
    setOpen(false);
    setCallbackOpen(true);
  };

  const closeCallback = () => {
    setCallbackOpen(false);
    requestAnimationFrame(() => callbackTriggerRef.current?.focus({ preventScroll: true }));
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="logo" href="/" aria-label="Полимерные покрытия - на главную">
          <img className="logo__wordmark" src="/images/logo-wordmark.png" alt="Полимерные покрытия" width="900" height="299" decoding="sync" />
          <img className="logo__compact" src="/images/logo-mark.png" alt="" width="256" height="256" aria-hidden="true" decoding="sync" />
        </Link>
        <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Основная навигация">
          {nav.map((item) => (
            item.href === "/info" ? (
              <NavDropdown key={item.href} label={item.label} links={infoHubLinks} onNavigate={() => setOpen(false)} />
            ) : (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            )
          ))}
          <MessengerLinks className="messenger-links--header" />
          <a className="nav__phone" href="tel:+73452494917">+7 (3452) 49-49-17</a>
          <button
            type="button"
            className="button button--small header__calculate"
            onClick={(event) => openCallback(event.currentTarget)}
          >
            Заказать звонок
          </button>
        </nav>
        <button
          type="button"
          className="header__compact-cta header__calculate"
          onClick={(event) => openCallback(event.currentTarget)}
        >
          <Phone size={17} aria-hidden="true" />
          <span>Заказать звонок</span>
        </button>
        <button className="menu" aria-label={open ? "Закрыть меню" : "Открыть меню"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <CallbackModal open={callbackOpen} onClose={closeCallback} />
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link className="logo logo--light" href="/" aria-label="Полимерные покрытия - на главную"><img className="logo__wordmark" src="/images/logo-wordmark.png" alt="Полимерные покрытия" width="900" height="299" loading="lazy" decoding="async" /></Link>
          <p>Порошковая покраска металла<br />в Тюмени более 20 лет.</p>
        </div>
        <div><small>НАВИГАЦИЯ</small>{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/politika">Политика данных</Link></div>
        <div><small>УСЛУГИ</small>{footerServices.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</div>
        <div><small>КОМПАНИЯ</small>{companyLinks.slice(1).map((n) => <Link key={n.href} href={n.href}>{n.title}</Link>)}</div>
        <div><small>СВЯЗАТЬСЯ</small><a className="footer__phone" href="tel:+73452494917">+7 (3452) 49-49-17</a><a href="mailto:info@krasim72.ru">info@krasim72.ru</a><p>Тюмень, ул. Тополиная, 6, офис 103</p><p>Пн–Пт 8:30–17:30, обед 12:00–13:00</p></div>
      </div>
      <div className="container footer__bottom"><span>© 2026 ООО "Полимерные покрытия"</span><Link href="/politika">Политика обработки данных</Link></div>
    </footer>
  );
}

// Значок MAX: в react-icons его нет, поэтому рисуем пузырь с «M»
function MaxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.5 4h15A2.5 2.5 0 0 1 22 6.5v8a2.5 2.5 0 0 1-2.5 2.5h-5.6l-4.2 3.2c-.5.4-1.2 0-1.2-.6V17H4.5A2.5 2.5 0 0 1 2 14.5v-8A2.5 2.5 0 0 1 4.5 4Zm2 4.2c-.5 0-.9.4-.9.9v4.4c0 .5.4.9.9.9s.9-.4.9-.9v-2l1.3 1.6c.3.4.9.4 1.2 0l1.3-1.6v2c0 .5.4.9.9.9s.9-.4.9-.9V9.1c0-.8-1-1.2-1.5-.6l-2 2.4-2-2.4c-.2-.2-.6-.3-1-.3Z" />
    </svg>
  );
}

const messengerItems = [
  { label: "WhatsApp", icon: FaWhatsapp, href: "https://api.whatsapp.com/send?phone=79220031917", channel: "whatsapp" },
  { label: "Telegram", icon: FaTelegramPlane, href: "https://t.me/+79220031917", channel: "telegram" },
  { label: "Viber", icon: FaViber, href: "viber://chat?number=%2B79220031917", channel: "viber" },
  // MAX появляется, как только в lib/site-data.ts заполнена ссылка на чат компании
  ...(maxMessengerHref ? [{ label: "MAX", icon: MaxIcon, href: maxMessengerHref, channel: "max" }] : []),
];

export function MessengerLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`messenger-links ${className}`} aria-label="Написать в мессенджер">
      {messengerItems.map((item) => {
        const Icon = item.icon;
        return (
          <a key={item.channel} href={item.href} target="_blank" rel="noopener noreferrer" data-contact-channel={item.channel} aria-label={`Написать в ${item.label}`}>
            <span className={`messenger-icon messenger-icon--${item.channel}`} aria-hidden="true"><Icon /></span>
            <span className="messenger-name">{item.label}</span>
          </a>
        );
      })}
    </div>
  );
}

export function QuickContact() {
  return (
    <details className="quick-contact">
      <summary><MessageCircle size={20} /><span>Написать</span></summary>
      <div><MessengerLinks className="messenger-links--quick" /><a className="quick-contact__phone" href="tel:+73452494917" data-contact-channel="phone"><Phone size={16} /> Позвонить</a></div>
    </details>
  );
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_FILES = 5;
const acceptedExtensions = [".jpg", ".jpeg", ".png", ".webp", ".pdf", ".doc", ".docx", ".xls", ".xlsx"];
const inquiryServiceOptions = [
  "Порошковая покраска металла",
  "Покраска алюминиевого профиля",
  "Покраска мелкогабаритных изделий",
  "Покраска металлоконструкций",
  "Покраска металлических дверей",
  "Покраска труб",
  "Покраска дисков",
  "Декорирование металлоизделий",
  "Пескоструйная обработка",
  "Другое",
].map((label) => ({ value: label, label }));

function FileUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const updateFiles = (nextFiles: File[]) => {
    const validFiles: File[] = [];
    let nextError = "";

    nextFiles.slice(0, MAX_FILES).forEach((file) => {
      const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;
      if (!acceptedExtensions.includes(extension)) {
        nextError = "Поддерживаются JPG, PNG, WebP, PDF, DOC, DOCX, XLS и XLSX.";
      } else if (file.size > MAX_FILE_SIZE) {
        nextError = `Файл «${file.name}» больше 10 МБ.`;
      } else {
        validFiles.push(file);
      }
    });

    if (nextFiles.length > MAX_FILES) nextError = "Можно приложить не более 5 файлов.";
    setFiles(validFiles);
    setError(nextError);

    if (inputRef.current && typeof DataTransfer !== "undefined") {
      const transfer = new DataTransfer();
      validFiles.forEach((file) => transfer.items.add(file));
      inputRef.current.files = transfer.files;
    }
  };

  return (
    <div className="upload-field">
      <span className="upload-field__label">Фото, чертёж или спецификация</span>
      <div
        className={`upload-zone ${dragging ? "upload-zone--dragging" : ""} ${error ? "upload-zone--error" : ""}`}
        role="button"
        tabIndex={0}
        aria-label="Выбрать или перетащить файлы"
        aria-describedby="upload-guidance"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={(event) => { event.preventDefault(); setDragging(false); }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          updateFiles(Array.from(event.dataTransfer.files));
        }}
      >
        <input
          ref={inputRef}
          className="upload-zone__input"
          name="file"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,application/pdf,.doc,.docx,.xls,.xlsx"
          onChange={(event) => updateFiles(Array.from(event.target.files ?? []))}
          tabIndex={-1}
        />
        <span className="upload-zone__icon"><UploadCloud aria-hidden="true" /></span>
        <span className="upload-zone__copy"><strong>{files.length ? "Добавить или заменить файлы" : "Перетащите файлы сюда"}</strong><small id="upload-guidance">или нажмите для выбора · до 5 файлов по 10 МБ</small></span>
      </div>
      {error && <p className="upload-field__error" role="alert">{error}</p>}
      {files.length > 0 && <ul className="upload-files" aria-label="Выбранные файлы">
        {files.map((file, index) => (
          <li key={`${file.name}-${file.lastModified}`}>
            <FileText aria-hidden="true" />
            <span><strong>{file.name}</strong><small>{(file.size / 1024 / 1024).toLocaleString("ru-RU", { maximumFractionDigits: 1 })} МБ</small></span>
            <button type="button" aria-label={`Удалить файл ${file.name}`} onClick={(event) => { event.stopPropagation(); updateFiles(files.filter((_, fileIndex) => fileIndex !== index)); }}><X /></button>
          </li>
        ))}
      </ul>}
    </div>
  );
}

export function DirectorForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [reason, setReason] = useState("Сотрудничество");

  return (
    <form
      className="lead-form lead-form--compact director-form"
      onSubmit={async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setError("");
        const result = await submitDirectorForm(event.currentTarget);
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
          <span><Check /></span>
          <strong>{TILDA_SUCCESS_MESSAGES.director}</strong>
        </div>
      ) : (
        <>
          <label><span>Ваше имя *</span><input required name="name" autoComplete="name" placeholder="Ваше имя" /></label>
          <div className="field-group"><span>Причина обращения *</span><CustomSelect name="reason" ariaLabel="Причина обращения" value={reason} options={directorReasonOptions} onChange={setReason} /></div>
          <label><span>Ваш комментарий *</span><textarea required name="comment" rows={5} placeholder="Опишите ситуацию или предложение" /></label>
          {error ? <FormError message={error} /> : null}
          <ConsentField />
          <button className="button button--light" type="submit" disabled={submitting}>{submitting ? "Отправка..." : "Отправить"} <Send size={18} /></button>
        </>
      )}
    </form>
  );
}

export function CooperationForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="lead-form lead-form--compact cooperation-form"
      onSubmit={async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setError("");
        const result = await submitCooperationForm(event.currentTarget);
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
          <span><Check /></span>
          <strong>{TILDA_SUCCESS_MESSAGES.cooperation}</strong>
        </div>
      ) : (
        <>
          <label>
            <input required name="name" autoComplete="name" placeholder="Ваше имя" aria-label="Ваше имя" />
          </label>
          <label>
            <PhoneInput required name="phone" placeholder="Ваш телефон" aria-label="Ваш телефон" />
          </label>
          <ConsentField />
          {error ? <FormError message={error} /> : null}
          <button className="button button--light" type="submit" disabled={submitting}>
            {submitting ? "Отправка..." : "Отправить"} <Send size={18} />
          </button>
        </>
      )}
    </form>
  );
}

export function LeadForm({
  compact = false,
  variant = "kontakti",
}: {
  compact?: boolean;
  variant?: "kontakti" | "service";
}) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [service, setService] = useState("Порошковая покраска металла");
  const [description, setDescription] = useState("");
  const serviceOptions = inquiryServiceOptions.some((option) => option.value === service)
    ? inquiryServiceOptions
    : [{ value: service, label: service, description: "из предварительного расчёта" }, ...inquiryServiceOptions];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedService = params.get("service");
    const estimate = params.get("estimate");
    const quantity = params.get("quantity");
    if (selectedService) setService(selectedService);
    if (estimate) {
      setDescription(`Предварительный расчёт: ${Number(estimate).toLocaleString("ru-RU")} ₽${quantity ? `, объём: ${quantity}` : ""}. Прошу уточнить стоимость.`);
    }
  }, []);

  return (
    <form
      className={`lead-form ${compact ? "lead-form--compact" : ""}`}
      onSubmit={async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError("");
        const result = await submitLeadForm(e.currentTarget, variant);
        setSubmitting(false);
        if (!result.ok) {
          setError(result.error);
          return;
        }
        setSent(true);
      }}
    >
      {sent ? (
        <div className="form-success"><span><Check /></span><strong>{TILDA_SUCCESS_MESSAGES.lead}</strong></div>
      ) : (
        <>
          {!compact && <><span className="eyebrow">БЫСТРАЯ ОЦЕНКА</span><h2>Узнайте стоимость<br />за 15 минут</h2><p>Пришлите параметры изделия - технолог рассчитает цену и срок.</p></>}
          <div className="field-group"><span>Услуга</span><CustomSelect name="service" ariaLabel="Выберите услугу" value={service} options={serviceOptions} onChange={setService} /></div>
          <label><span>Ваше имя *</span><input required name="name" autoComplete="name" placeholder="Александр" /></label>
          <label><span>Телефон или электронная почта *</span><ContactInput required name="contact" placeholder="+7 (___) ___-__-__" /></label>
          <label><span>Описание или вопрос</span><textarea name="description" rows={4} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Размеры, количество, цвет и желаемый результат (не обязательно)" /></label>
          <FileUpload />
          <ConsentField />
          {error ? <FormError message={error} /> : null}
          <button className="button button--light" type="submit" disabled={submitting}>{submitting ? "Отправка..." : "Получить расчёт"} <Send size={18} /></button>
        </>
      )}
    </form>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band" id="request">
      <div className="container cta-band__inner">
        <div><span className="eyebrow eyebrow--light">ЕСТЬ ЗАДАЧА?</span><h2>Обсудим ваш проект<br />с технологом</h2><p>Подскажем подходящее покрытие, оценим сроки и подготовим расчёт.</p></div>
        <div className="cta-band__actions"><Link className="button button--light" href="/kontakti#request">Рассчитать стоимость <ArrowUpRight /></Link><a href="tel:+73452494917"><Phone size={18} /> +7 (3452) 49-49-17</a><MessengerLinks /></div>
      </div>
    </section>
  );
}

export function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px" },
    );

    const bindNewElements = () => {
      document.querySelectorAll<HTMLElement>(".reveal:not([data-reveal-bound])").forEach((element) => {
        element.dataset.revealBound = "true";
        if (element.getBoundingClientRect().top < window.innerHeight + 80) {
          element.classList.add("is-visible");
        } else {
          observer.observe(element);
        }
        window.setTimeout(() => element.classList.add("is-visible"), 1800);
      });
    };

    bindNewElements();
    document.documentElement.classList.add("reveal-ready");
    const mutations = new MutationObserver(bindNewElements);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
