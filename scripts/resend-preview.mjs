if (process.env.VERCEL_ENV !== "preview" || !process.env.RESEND_API_KEY) {
  throw new Error("This email test needs the Vercel Preview environment and RESEND_API_KEY.");
}

const response = await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: {
    Authorization: "Bearer " + process.env.RESEND_API_KEY,
    "Content-Type": "application/json",
    "Idempotency-Key": "escola-adventista/" + process.env.VERCEL_GIT_COMMIT_SHA,
  },
  body: JSON.stringify({
    from: "Escola Adventista - Teste <onboarding@resend.dev>",
    to: ["delivered@resend.dev"],
    subject: "[TESTE] Pré-inscrição - Escola Adventista",
    text: "Teste de envio com dados fictícios.\nResponsável: Pessoa de Teste\nNível: Pré-escolar\nNenhuma ação necessária.",
  }),
  signal: AbortSignal.timeout(15000),
});

const result = await response.json();
if (!response.ok || typeof result.id !== "string") {
  console.error("Resend test rejected. HTTP", response.status, "Code:", result.name ?? "unknown");
  process.exitCode = 1;
} else {
  console.log("RESEND_TEST_ACCEPTED", result.id);
}
