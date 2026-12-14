"use client";

import { useState } from "react";
import { CloseIcon, LogoMark, MenuIcon, WhatsAppIcon } from "./Icons";
import { WHATSAPP_LINKS } from "@/lib/site-data";

const NAV_ITEMS = [
  { label: "Diárias (Airbnb)", href: "#airbnb" },
  { label: "Aluguel Mensal", href: "#mensal" },
  { label: "Imagens", href: "#imagens" },
  { label: "Localização", href: "#localizacao" },
  { label: "Depoimentos", href: "#feedbacks" },
  { label: "Perguntas", href: "#perguntas-frequentes" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-surface-divider bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-ink-title"
        >
          <LogoMark className="h-8 w-8 shrink-0" />
          <span>Kitnet Adamantina</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-body transition-colors hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={WHATSAPP_LINKS.geral}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Entrar em contato</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border text-ink-title transition-colors hover:bg-surface-subtle lg:hidden"
        >
          {open ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-surface-divider bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-title transition-colors hover:bg-brand-subtle/60 hover:text-brand"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={WHATSAPP_LINKS.mensal}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Aluguel Mensal</span>
            </a>
            <a
              href="#airbnb"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-airbnb bg-airbnb-subtle px-4 py-2.5 text-sm font-semibold text-airbnb transition-colors hover:bg-airbnb hover:text-white"
            >
              <span>Ver Diárias no Airbnb</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
