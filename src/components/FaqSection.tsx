"use client";

import { useState } from "react";
import { FAQS } from "@/lib/site-data";
import { ChevronDownIcon } from "./Icons";

export function FaqSection() {
  const [activeTab, setActiveTab] = useState<"mensal" | "airbnb">("mensal");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = FAQS.filter((item) => item.category === activeTab);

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
            Separamos as principais dúvidas sobre o aluguel mensal e sobre as
            diárias nos apartamentos do Airbnb.
          </p>

          <div
            role="tablist"
            aria-label="Categorias de perguntas frequentes"
            className="mt-7 inline-flex rounded-full border border-surface-border bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "mensal"}
              onClick={() => {
                setActiveTab("mensal");
                setOpenIndex(0);
              }}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                activeTab === "mensal"
                  ? "bg-brand text-white"
                  : "text-ink-body hover:text-ink-title"
              }`}
            >
              Aluguel Mensal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "airbnb"}
              onClick={() => {
                setActiveTab("airbnb");
                setOpenIndex(0);
              }}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                activeTab === "airbnb"
                  ? "bg-airbnb text-white"
                  : "text-ink-body hover:text-ink-title"
              }`}
            >
              Diárias / Airbnb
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
