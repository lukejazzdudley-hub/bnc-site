import { handle } from "./handler.ts";
const origin = "https://brandnamechanges.com";
const valid = "email=artist%40example.com&consent=artist-letters-v1";
const request = (body = valid, source = origin) =>
  new Request("https://example.org/", {
    method: "POST",
    headers: {
      origin: source,
      "content-type": "application/x-www-form-urlencoded",
    },
    body,
  });
Deno.test("only explicit, valid, same-site signups reach a confirmation request", async () => {
  const sent: string[] = [];
  const deps = {
    claim: () => Promise.resolve(true),
    confirm: (email: string) => {
      sent.push(email);
      return Promise.resolve(true);
    },
  };
  for (
    const r of [
      request("", origin),
      request("email=artist@example.com"),
      request(valid, "https://other.example"),
      request(valid + "&lyrics=test"),
      request(valid + "&email=other@example.org"),
      request("x".repeat(1300)),
      request(valid.replace("%40", "%0A%40")),
    ]
  ) {
    if ((await handle(r, deps)).ok) throw Error("accepted invalid signup");
  }
  if (
    (await handle(request(), deps)).status !== 202 ||
    sent.join() !== "artist@example.com"
  ) throw Error("wrong confirmation request");
});
Deno.test("fail closed on limits, offline provider or incomplete configuration", async () => {
  for (
    const [allowed, delivered, expected] of [[false, true, 429], [
      true,
      false,
      503,
    ], [true, true, 202]] as const
  ) {
    let contacted = false;
    const r = await handle(request(), {
      claim: async () => allowed,
      confirm: async () => {
        contacted = true;
        return delivered;
      },
    });
    if (
      r.status !== expected || contacted !== allowed ||
      (await r.text()).includes("@")
    ) throw Error("bad provider handling");
  }
  if (
    (await handle(request(), {
      claim: () => Promise.reject(Error("offline")),
      confirm: async () => true,
    })).status !== 503
  ) throw Error("missing outage response");
});
