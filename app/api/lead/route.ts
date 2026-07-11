import { NextResponse } from "next/server";
import { submitToTilda, TILDA_FORM_CONFIG, type TildaFilePayload } from "@/lib/tilda-forms";

export async function POST(request: Request) {
  const formData = await request.formData();
  const variant = String(formData.get("variant") ?? "kontakti").trim() === "service" ? "service" : "kontakti";
  const name = String(formData.get("name") ?? "").trim();
  const contact = String(formData.get("contact") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!name || !contact) {
    return NextResponse.json({ error: "Укажите имя и контактные данные." }, { status: 400 });
  }

  const config = variant === "service" ? TILDA_FORM_CONFIG.leadService : TILDA_FORM_CONFIG.leadKontakti;
  const referer = request.headers.get("referer") || "https://krasim72.ru/kontakti";

  const files: TildaFilePayload[] = [];
  for (const entry of formData.getAll("file")) {
    if (!(entry instanceof File) || !entry.size) continue;
    const buffer = Buffer.from(await entry.arrayBuffer());
    files.push({
      name: entry.name,
      type: entry.type || "application/octet-stream",
      data: buffer,
    });
  }

  const result = await submitToTilda({
    ...config,
    referer,
    fields: {
      Selectbox: service || "Порошковая покраска металла",
      Name: name,
      Input: contact,
      Input_2: description,
    },
    files: files.length ? files : undefined,
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ message: result.message });
}
