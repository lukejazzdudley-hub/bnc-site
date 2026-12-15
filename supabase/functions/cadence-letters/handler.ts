const origin = "https://brandnamechanges.com";
interface List {
  claim: (request: Request, email: string) => Promise<boolean>;
  confirm: (email: string) => Promise<boolean>;
}
export async function handle(request: Request, list: List): Promise<Response> {
  const reply = (status: number) =>
    new Response(null, {
      status,
      headers: {
        "access-control-allow-origin": origin,
        "cache-control": "no-store",
      },
    });
  if (request.method !== "POST") return reply(405);
  if (request.headers.get("origin") !== origin) return reply(403);
  const type = request.headers.get("content-type")?.split(";")[0];
  if (type !== "application/x-www-form-urlencoded") return reply(415);
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400);
    const bytes = new Uint8Array(1200);
    let size = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.length > bytes.length) {
        await reader.cancel();
        return reply(413);
      }
      bytes.set(value, size);
      size += value.length;
    }
    const data = new URLSearchParams(
      new TextDecoder().decode(bytes.subarray(0, size)),
    );
    const email = data.get("email")?.trim().toLowerCase();
    if (
      data.size !== 2 || data.get("consent") !== "artist-letters-v1" ||
      !email || email.length > 254 ||
      !/^[^\s@<>\x00-\x1f]+@[^\s@<>\x00-\x1f]+\.[^\s@<>\x00-\x1f]+$/.test(email)
    ) return reply(400);
    if (!await list.claim(request, email)) return reply(429);
    return reply(await list.confirm(email) ? 202 : 503);
  } catch {
    return reply(503);
  }
}
