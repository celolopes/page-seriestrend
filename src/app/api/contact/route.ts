import { contactEnabled, parseContact, sendContact } from "@/lib/contact";

const maxBytes = 32 * 1024;
// Best effort per warm instance. Discard addresses at the end of each minute.
const attempts = new Map<string, number>();
let resetAt = 0;

function rateLimited(request: Request) {
  if (Date.now() >= resetAt) {
    attempts.clear();
    resetAt = Date.now() + 60_000;
  }
  const ip = request.headers.get("x-real-ip") ?? "local";
  const count = attempts.get(ip) ?? 0;
  if (count >= 5 || attempts.size >= 5000) return true;
  attempts.set(ip, count + 1);
  return false;
}

function failure(status: number) {
  return Response.json({ ok: false }, { status });
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return failure(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return failure(415);
  }
  if (Number(request.headers.get("content-length")) > maxBytes) return failure(413);
  const body = await request.text();
  if (Buffer.byteLength(body) > maxBytes) return failure(413);
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return failure(400);
  }
  const mail = parseContact(data);
  if (!mail) return failure(400);
  if (!contactEnabled) return failure(503);
  if (rateLimited(request)) return failure(429);

  try {
    if (await sendContact(mail)) return Response.json({ ok: true });
  } catch (error) {
    // SMTP errors may include the submitted address or server response.
    const code = error instanceof Error && "code" in error ? error.code : "unknown";
    console.error("Contact delivery failed", code);
  }
  return failure(502);
}
