const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ valid: false });
  }

  const token = request.body?.token;
  if (typeof token !== "string" || !token.trim() || token.length > 2048) {
    return response.status(400).json({ valid: false });
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return response.status(503).json({ valid: false });

  try {
    const verification = await fetch(VERIFY_URL, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    if (!verification.ok) return response.status(503).json({ valid: false });

    const result = await verification.json();
    const valid = result.success === true
      && result.action === "pre_inscricao"
      && ["escoladventista.vercel.app", "escoladvenista.vercel.app"].includes(result.hostname);
    return response.status(valid ? 200 : 403).json({ valid });
  } catch {
    return response.status(503).json({ valid: false });
  }
}
