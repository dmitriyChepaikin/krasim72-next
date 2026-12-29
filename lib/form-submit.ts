import { formatPhoneForSubmit, normalizeContactForSubmit } from "@/lib/phone-mask";

export type FormSubmitResult = { ok: true } | { ok: false; error: string };

// Сообщения об успехе — те же, что показывали формы раньше.
export const SUCCESS_MESSAGES = {
  callback: "Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время",
  lead: "Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время",
  cooperation: "Спасибо за ваше обращение! Наши менеджеры свяжутся с вами в ближайшее время",
  director: "Спасибо! Ваше сообщение было отправлено руководителю",
} as const;

// Приёмник заявок: send.php в корне хостинга (ложится в out/ при сборке).
// Переменной NEXT_PUBLIC_FORM_ENDPOINT адрес можно переопределить,
// например для локальной проверки: http://127.0.0.1:8098/send.php
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "/send.php";

async function postFormData(payload: FormData): Promise<FormSubmitResult> {
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: payload,
    });
    // Успех — только явный {"ok":true} от send.php: при сбое PHP может ответить
    // страницей ошибки со статусом 200, такое нельзя считать отправленной заявкой.
    const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!response.ok || !data?.ok) {
      return { ok: false, error: data?.error || "Не удалось отправить форму. Попробуйте позже." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Не удалось связаться с сервером. Проверьте интернет и попробуйте снова." };
  }
}

export async function submitDirectorForm(form: HTMLFormElement): Promise<FormSubmitResult> {
  const data = new FormData(form);
  const payload = new FormData();
  payload.set("form", "director");
  payload.set("name", String(data.get("name") ?? "").trim());
  payload.set("reason", String(data.get("reason") ?? "").trim());
  payload.set("comment", String(data.get("comment") ?? "").trim());
  return postFormData(payload);
}

export async function submitCallbackForm(form: HTMLFormElement): Promise<FormSubmitResult> {
  const data = new FormData(form);
  const payload = new FormData();
  payload.set("form", "callback");
  payload.set("name", String(data.get("name") ?? "").trim());
  payload.set("phone", formatPhoneForSubmit(String(data.get("phone") ?? "").trim()));
  return postFormData(payload);
}

export async function submitCooperationForm(form: HTMLFormElement): Promise<FormSubmitResult> {
  const data = new FormData(form);
  const payload = new FormData();
  payload.set("form", "cooperation");
  payload.set("name", String(data.get("name") ?? "").trim());
  payload.set("phone", formatPhoneForSubmit(String(data.get("phone") ?? "").trim()));
  return postFormData(payload);
}

export async function submitLeadForm(
  form: HTMLFormElement,
  variant: "kontakti" | "service" = "kontakti",
): Promise<FormSubmitResult> {
  const data = new FormData(form);
  const payload = new FormData();
  payload.set("form", "lead");
  payload.set("variant", variant);
  payload.set("name", String(data.get("name") ?? "").trim());
  payload.set("contact", normalizeContactForSubmit(String(data.get("contact") ?? "").trim()));
  payload.set("service", String(data.get("service") ?? "").trim());
  payload.set("description", String(data.get("description") ?? "").trim());

  const fileInput = form.querySelector<HTMLInputElement>('input[type="file"][name="file"]');
  const files = fileInput?.files;
  if (files?.length) {
    // «file[]»: несколько частей с именем «file» PHP не собирает — остаётся только последняя.
    for (const file of Array.from(files)) {
      payload.append("file[]", file, file.name);
    }
  }

  return postFormData(payload);
}
