import { NextResponse } from "next/server";
import { submitToTilda, TILDA_FORM_CONFIG } from "@/lib/tilda-forms";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: string; phone?: string } | null;
  const name = body?.name?.trim() ?? "";
  const phone = body?.phone?.trim() ?? "";

  if (!name || !phone) {
    return NextResponse.json({ error: "Укажите имя и телефон." }, { status: 400 });
  }

  const referer = request.headers.get("referer") || "https://krasim72.ru/o-nas/sotrudnichestvo";
  const result = await submitToTilda({
    ...TILDA_FORM_CONFIG.cooperation,
    referer,
    fields: {
      Name: name,
      Phone: phone,
    },
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ message: result.message });
}
