"use client";

import { useEffect, useState } from "react";

const PIXEL_ID = "1154259903674457";
const CHAVE = "consent-publicidade";

type FbqFn = (...args: unknown[]) => void;

/** Acesso tipado ao window sem depender de augmentation global (que resolvia como `never`). */
function getFbq(): FbqFn | undefined {
  return (window as unknown as { fbq?: FbqFn }).fbq;
}

function carregarPixel() {
  if (typeof window === "undefined" || getFbq()) return;
  type JanelaPixel = {
    fbq?: FbqFn & { callMethod?: FbqFn; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
    _fbq?: unknown;
  };
  const f = window as unknown as JanelaPixel;
  if (f.fbq) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) {
      n.callMethod(...args);
    } else {
      (n.queue = n.queue || []).push(args);
    }
  } as FbqFn & { callMethod?: FbqFn; queue?: unknown[]; loaded?: boolean; version?: string };
  f.fbq = n;
  if (!f._fbq) f._fbq = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  const t = document.createElement("script");
  t.async = true;
  t.src = "https://connect.facebook.net/en_US/fbevents.js";
  const s = document.getElementsByTagName("script")[0];
  s.parentNode?.insertBefore(t, s);
  getFbq()?.("init", PIXEL_ID);
  getFbq()?.("track", "PageView");
}

/**
 * Consentimento de publicidade (LGPD).
 * O Pixel da Meta so e carregado DEPOIS do "aceito" — o site e de saude e o pixel
 * usa cookie de terceiro. Sem consentimento, nada e enviado a Meta.
 */
export default function ConsentBanner() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    let decidido: string | null = null;
    try {
      decidido = window.localStorage.getItem(CHAVE);
    } catch {
      decidido = null;
    }
    if (decidido === "aceito") {
      carregarPixel();
      return;
    }
    if (!decidido) setVisivel(true);
  }, []);

  function decidir(aceitou: boolean) {
    try {
      window.localStorage.setItem(CHAVE, aceitou ? "aceito" : "recusado");
    } catch {
      /* sem storage: apenas fecha */
    }
    if (aceitou) carregarPixel();
    setVisivel(false);
  }

  if (!visivel) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E3E0D8] bg-[#FAFAF8] px-4 py-4 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-relaxed text-[#3A3A3A] sm:max-w-2xl">
          Usamos cookies de medição para entender como você chegou até aqui e melhorar o atendimento.
          Nenhum dado de saúde é compartilhado. Você pode recusar sem prejuízo nenhum ao acesso ao site.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decidir(false)}
            className="rounded-full border border-[#C9C5BA] px-5 py-2 text-[13px] font-medium text-[#3A3A3A] transition hover:bg-[#EFEDE7]"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => decidir(true)}
            className="rounded-full bg-[#1A1A1A] px-5 py-2 text-[13px] font-medium text-[#FAFAF8] transition hover:bg-[#333]"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
