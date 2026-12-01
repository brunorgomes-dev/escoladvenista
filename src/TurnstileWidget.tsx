import { useEffect, useRef } from "react";

type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

let scriptLoad: Promise<Turnstile> | undefined;

function loadTurnstile() {
  if (!scriptLoad) {
    scriptLoad = new Promise<Turnstile>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = () => {
        const api = (window as Window & { turnstile?: Turnstile }).turnstile;
        if (api) resolve(api);
        else reject(new Error("Turnstile indisponível"));
      };
      script.onerror = reject;
      document.head.appendChild(script);
    }).catch((error) => {
      scriptLoad = undefined;
      throw error;
    });
  }
  return scriptLoad;
}

export default function TurnstileWidget({
  onToken,
  onError,
}: {
  onToken: (token: string) => void;
  onError: (message: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
    if (!sitekey) {
      onError("A verificação de segurança está indisponível. Contacte a secretaria.");
      return;
    }

    let cancelled = false;
    let api: Turnstile | undefined;
    let widgetId: string | undefined;
    const onFailure = () => {
      onToken("");
      onError("Não foi possível carregar a verificação. Tente novamente.");
    };

    loadTurnstile().then((turnstile) => {
      if (cancelled || !container.current) return;
      api = turnstile;
      widgetId = api.render(container.current, {
        sitekey,
        action: "pre_inscricao",
        size: "flexible",
        appearance: "interaction-only",
        callback: (token: string) => {
          onError("");
          onToken(token);
        },
        "expired-callback": () => onToken(""),
        "error-callback": onFailure,
      });
    }).catch(() => {
      if (!cancelled) onFailure();
    });

    return () => {
      cancelled = true;
      if (api && widgetId !== undefined) api.remove(widgetId);
    };
  }, [onToken, onError]);

  return <div ref={container} className="mt-5" />;
}
