import { formatPhoneForSubmit, normalizeContactForSubmit } from "@/lib/phone-mask";
import { TILDA_SUCCESS_MESSAGES } from "@/lib/tilda-forms";

export type FormSubmitResult = { ok: true } | { ok: false; error: string };

export { TILDA_SUCCESS_MESSAGES };

async function postJson(url: string, payload: Record<string, string>): Promise<FormSubmitResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      return { ok: false, error: data.error || "Не удалось отправить форму. Попробуйте позже." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Не удалось связаться с сервером. Проверьте интернет и попробуйте снова." };
  }
}

async function postFormData(url: string, formData: FormData): Promise<FormSubmitResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });
    const data = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      return { ok: false, error: data.error || "Не удалось отправить форму. Попробуйте позже." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Не удалось связаться с сервером. Проверьте интернет и попробуйте снова." };
  }
}

export async function submitDirectorForm(form: HTMLFormElement): Promise<FormSubmitResult> {
  const data = new FormData(form);
  return postJson("/api/director", {
    name: String(data.get("name") ?? "").trim(),
    reason: String(data.get("reason") ?? "").trim(),
    comment: String(data.get("comment") ?? "").trim(),
  });
}

export async function submitCallbackForm(form: HTMLFormElement): Promise<FormSubmitResult> {
  const data = new FormData(form);
  return postJson("/api/callback", {
    name: String(data.get("name") ?? "").trim(),
    phone: formatPhoneForSubmit(String(data.get("phone") ?? "").trim()),
  });
}

export async function submitCooperationForm(form: HTMLFormElement): Promise<FormSubmitResult> {
  const data = new FormData(form);
  return postJson("/api/cooperation", {
    name: String(data.get("name") ?? "").trim(),
    phone: formatPhoneForSubmit(String(data.get("phone") ?? "").trim()),
  });
}

export async function submitLeadForm(
  form: HTMLFormElement,
  variant: "kontakti" | "service" = "kontakti",
): Promise<FormSubmitResult> {
  const data = new FormData(form);
  const payload = new FormData();
  payload.append("variant", variant);
  payload.append("name", String(data.get("name") ?? "").trim());
  payload.append("contact", normalizeContactForSubmit(String(data.get("contact") ?? "").trim()));
  payload.append("service", String(data.get("service") ?? "").trim());
  payload.append("description", String(data.get("description") ?? "").trim());

  const fileInput = form.querySelector<HTMLInputElement>('input[type="file"][name="file"]');
  const files = fileInput?.files;
  if (files?.length) {
    for (const file of Array.from(files)) {
      payload.append("file", file, file.name);
    }
  }

  return postFormData("/api/lead", payload);
}
