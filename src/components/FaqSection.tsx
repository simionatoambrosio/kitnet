"use client";

import { track } from "@vercel/analytics";
import { useState } from "react";
import { FAQS } from "@/lib/site-data";
import { ChevronDownIcon } from "./Icons";

export function FaqSection() {
  const [activeTab, setActiveTab] = useState<"temporada" | "mensal">(
    "temporada"
  );
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = FAQS.filter((item) => item.category === activeTab);

  const handleTabChange = (tab: "temporada" | "mensal") => {
    setActiveTab(tab);
    setOpenIndex(0);
    try {
      track("faq_tab_switch", { tab });
    } catch {
      // Ignore analytics errors
    }
  };

  return (
    <section
      id="perguntas-frequentes"
      className="border-t border-surface-divider bg-surface-subtle py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
            Tire suas dúvidas
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-ink-body">
            Respostas diretas sobre a hospedagem por temporada no Airbnb e sobre
            o aluguel mensal perto da FAI.
          </p>

          <div
            role="tablist"
            aria-label="Categorias de perguntas frequentes"
            className="mt-7 inline-flex rounded-full border border-surface-border bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "temporada"}
              onClick={() => handleTabChange("temporada")}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                activeTab === "temporada"
                  ? "bg-airbnb text-white"
                  : "text-ink-body hover:text-ink-title"
              }`}
            >
              Temporada / Airbnb
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "mensal"}
              onClick={() => handleTabChange("mensal")}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                activeTab === "mensal"
                  ? "bg-brand text-white"
                  : "text-ink-body hover:text-ink-title"
              }`}
            >
              Aluguel Mensal
            </button>
          </div>
        </div>

        <div className="mt-10 space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-surface-border bg-white transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-semibold text-ink-title sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-brand transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-surface-divider px-5 py-4 text-sm leading-relaxed text-ink-body sm:px-6 sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
