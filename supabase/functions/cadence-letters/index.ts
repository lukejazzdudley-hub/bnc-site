import { handle } from "./handler.ts";
const env = (name: string) => Deno.env.get(name) ?? "";
const role = env("SUPABASE_SERVICE_ROLE_KEY");
const base = env("SUPABASE_URL");
const api = env("LETTERS_BREVO_KEY");
const salt = env("LETTERS_RATE_SALT");
const list = Number(env("LETTERS_LIST_ID"));
const templateId = Number(env("LETTERS_TEMPLATE_ID"));
async function claim(value: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(salt),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(
      "letters:" + new Date().toISOString().slice(0, 13) + ":" + value,
    ),
  );
  const bucket = Array.from(
    new Uint8Array(digest),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
  // Reuse the existing atomic five-attempt hourly limiter with a separate key and namespace.
  const r = await fetch(base + "/rest/v1/rpc/claim_studio_enquiry_attempt", {
    method: "POST",
    headers: {
      apikey: role,
      Authorization: "Bearer " + role,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ p_bucket: bucket }),
    signal: AbortSignal.timeout(2500),
  });
  if (!r.ok) throw Error("Limiter unavailable");
  return await r.json() === true;
}
Deno.serve((request) =>
  handle(request, {
    async claim(request, email) {
      if (
        !base || !role || !api || salt.length < 32 ||
        ![list, templateId].every((x) => Number.isSafeInteger(x) && x > 0)
      ) throw Error("Signup inactive");
      const address = request.headers.get("x-forwarded-for")?.split(",")[0]
        .trim();
      if (!address) throw Error("No client address");
      return await claim("ip:" + address) && await claim("email:" + email);
    },
    async confirm(email) {
      const result = await fetch(
        "https://api.brevo.com/v3/contacts/doubleOptinConfirmation",
        {
          method: "POST",
          headers: { "api-key": api, "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            includeListIds: [list],
            templateId,
            redirectionUrl:
              "https://brandnamechanges.com/cadence/resources/#free-studio",
          }),
          signal: AbortSignal.timeout(5000),
        },
      );
      return result.ok;
    },
  })
);
