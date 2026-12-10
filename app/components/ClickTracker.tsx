"use client";

import { useEffect } from "react";

/** fbq via cast: declarar no Window resolvia como `never` no build do Turbopack. */
type FbqFn = (...args: unknown[]) => void;
const getFbq = () =>
  typeof window === "undefined" ? undefined : (window as unknown as { fbq?: FbqFn }).fbq;

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, unknown>) => void };
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Eventos de conversao da landing.
 * A conversao real do funil e o clique no botao de WhatsApp (wa.me da Samantha);
 * o de Telegram e secundario. Sem isso o Umami so conta pageview, nao o lead.
 */
export default function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!window.umami && !window.gtag && !getFbq()) return;
      if (href.includes("wa.me")) {
        window.umami?.track("clique-whatsapp");
        window.gtag?.("event", "clique_whatsapp", { event_category: "conversao" });
        getFbq()?.("track", "Lead", { content_name: "clique-whatsapp" });
      } else if (href.includes("t.me")) {
        window.umami?.track("clique-telegram");
        window.gtag?.("event", "clique_telegram", { event_category: "conversao" });
        getFbq()?.("track", "Contact", { content_name: "clique-telegram" });
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
