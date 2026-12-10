import { sendApplicationEmail } from "@/lib/send-application-email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Некорректные данные заявки." }, { status: 400 });
  }
  const result = await sendApplicationEmail(payload);
  if (!result.ok) {
    return Response.json({ message: result.message }, { status: result.statusCode });
  }
  return Response.json({ ok: true });
}
