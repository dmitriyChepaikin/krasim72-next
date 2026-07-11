import { NextResponse } from "next/server";
import { submitToTilda, TILDA_FORM_CONFIG } from "@/lib/tilda-forms";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    name?: string;
    reason?: string;
    comment?: string;
  } | null;

  const name = body?.name?.trim() ?? "";
  const reason = body?.reason?.trim() ?? "";
  const comment = body?.comment?.trim() ?? "";

  if (!name || !reason || !comment) {
    return NextResponse.json({ error: "Заполните все обязательные поля." }, { status: 400 });
  }

  const referer = request.headers.get("referer") || "https://krasim72.ru/napisat-direktoru";
  const result = await submitToTilda({
    ...TILDA_FORM_CONFIG.director,
    referer,
    fields: {
      name,
      reason,
      comment,
    },
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  return NextResponse.json({ message: result.message });
}
