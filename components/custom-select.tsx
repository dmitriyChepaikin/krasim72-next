"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export type SelectOption = {
  value: string;
  label: string;
  description?: string;
};

type CustomSelectProps = {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  name?: string;
  disabled?: boolean;
};

export function CustomSelect({ value, options, onChange, ariaLabel, name, disabled = false }: CustomSelectProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeaheadRef = useRef("");
  const typeaheadTimer = useRef<number | null>(null);
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const selected = options[selectedIndex] ?? options[0];

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) window.requestAnimationFrame(() => buttonRef.current?.focus());
  };

  const openAt = (index: number) => {
    if (disabled) return;
    setActiveIndex(Math.max(0, Math.min(options.length - 1, index)));
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    close();
  };

  const runTypeahead = (key: string) => {
    if (typeaheadTimer.current) window.clearTimeout(typeaheadTimer.current);
    typeaheadRef.current += key.toLocaleLowerCase("ru");
    const match = options.findIndex((option) => option.label.toLocaleLowerCase("ru").startsWith(typeaheadRef.current));
    if (match >= 0) setActiveIndex(match);
    typeaheadTimer.current = window.setTimeout(() => { typeaheadRef.current = ""; }, 650);
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.requestAnimationFrame(() => {
      listRef.current?.focus();
      listRef.current?.querySelector<HTMLElement>(`[data-option-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
    });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [activeIndex, open]);

  useEffect(() => () => {
    if (typeaheadTimer.current) window.clearTimeout(typeaheadTimer.current);
  }, []);

  return (
    <div className={`custom-select ${open ? "custom-select--open" : ""}`} ref={rootRef}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        ref={buttonRef}
        type="button"
        className="custom-select__trigger"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        disabled={disabled}
        onClick={() => open ? close(false) : openAt(selectedIndex)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") { event.preventDefault(); openAt(open ? activeIndex + 1 : selectedIndex); }
          else if (event.key === "ArrowUp") { event.preventDefault(); openAt(open ? activeIndex - 1 : selectedIndex); }
          else if (event.key === "Home") { event.preventDefault(); openAt(0); }
          else if (event.key === "End") { event.preventDefault(); openAt(options.length - 1); }
          else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open ? choose(activeIndex) : openAt(selectedIndex); }
          else if (event.key === "Escape" && open) { event.preventDefault(); close(); }
          else if (event.key.length === 1 && /\S/.test(event.key)) { openAt(activeIndex); runTypeahead(event.key); }
        }}
      >
        <span><strong>{selected?.label}</strong>{selected?.description && <small>{selected.description}</small>}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      <ul
          ref={listRef}
          id={`${id}-listbox`}
          className="custom-select__menu"
          role="listbox"
          tabIndex={open ? -1 : undefined}
          aria-hidden={!open}
          aria-label={ariaLabel}
          aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((index) => Math.min(options.length - 1, index + 1)); }
            else if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((index) => Math.max(0, index - 1)); }
            else if (event.key === "Home") { event.preventDefault(); setActiveIndex(0); }
            else if (event.key === "End") { event.preventDefault(); setActiveIndex(options.length - 1); }
            else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); choose(activeIndex); }
            else if (event.key === "Escape") { event.preventDefault(); close(); }
            else if (event.key === "Tab") close(false);
            else if (event.key.length === 1 && /\S/.test(event.key)) { event.preventDefault(); runTypeahead(event.key); }
          }}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              data-option-index={index}
              className={index === activeIndex ? "custom-select__option custom-select__option--active" : "custom-select__option"}
              role="option"
              aria-selected={option.value === value}
              onPointerMove={() => setActiveIndex(index)}
              onClick={() => choose(index)}
            >
              <span><strong>{option.label}</strong>{option.description && <small>{option.description}</small>}</span>
              {option.value === value && <Check aria-hidden="true" />}
            </li>
          ))}
      </ul>
    </div>
  );
}
