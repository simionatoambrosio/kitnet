"use client";

import { track } from "@vercel/analytics";
import { useState } from "react";
import { WHATSAPP_LINKS } from "@/lib/site-data";
import { CloseIcon, WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  const trackWhatsApp = (intent: string) => {
    try {
      track("whatsapp_click", { intent, surface: "floating_widget" });
    } catch {
      // Ignore analytics errors
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-72 rounded-2xl border border-surface-border bg-white p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-sm font-semibold text-ink-title">
              Falar no WhatsApp
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar opções de WhatsApp"
              className="rounded-lg p-1 text-ink-muted hover:bg-surface-subtle hover:text-ink-title"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            <a
              href={WHATSAPP_LINKS.airbnbDuvida}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp("floating_airbnb_duvida")}
              className="rounded-xl border border-surface-border bg-surface-subtle px-3.5 py-2.5 text-center text-xs font-semibold text-ink-title transition-colors hover:border-airbnb hover:text-airbnb"
            >
              Dúvidas antes de reservar no Airbnb
            </a>
            <a
              href={WHATSAPP_LINKS.mensal}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp("floating_mensal")}
              className="rounded-xl bg-brand px-3.5 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Consultar Aluguel Mensal
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir atendimento pelo WhatsApp"
        className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/25 transition-transform hover:scale-105 hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </button>
    </div>
  );
}
