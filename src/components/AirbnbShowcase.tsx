import Image from "next/image";
import type { AirbnbListing } from "@/lib/airbnb";
import {
  AIRBNB_SHARED_AMENITIES,
  SITE_CONFIG,
  WHATSAPP_LINKS,
} from "@/lib/site-data";
import {
  CheckCircleIcon,
  ExternalLinkIcon,
  StarIcon,
  UsersIcon,
  WhatsAppIcon,
} from "./Icons";
import { TrackedLink } from "./TrackedLink";

interface AirbnbShowcaseProps {
  listings: AirbnbListing[];
}

export function AirbnbShowcase({ listings }: AirbnbShowcaseProps) {
  return (
    <section
      id="temporada"
      className="border-y border-surface-divider bg-surface-subtle py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-airbnb-subtle px-3.5 py-1.5 text-xs font-semibold text-airbnb">
              <StarIcon className="h-3.5 w-3.5 text-star" />
              <span>
                Superhost no Airbnb · ★ {SITE_CONFIG.ratings.airbnbScore} (
                {SITE_CONFIG.ratings.airbnbCount} avaliações)
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
              Escolha seu apartamento e reserve com segurança pelo Airbnb
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-body">
              Calendário em tempo real, proteção da plataforma e descontos
              automáticos de{" "}
              <strong className="font-semibold text-ink-title">
                20% para 7+ noites
              </strong>{" "}
              e{" "}
              <strong className="font-semibold text-ink-title">
                30% para 28+ noites
              </strong>
              .
            </p>
          </div>

          <div className="rounded-2xl border border-surface-border bg-white px-4 py-3.5 text-xs text-ink-body sm:text-sm">
            <p className="font-semibold text-ink-title">
              Descontos automáticos no Airbnb
            </p>
            <p className="mt-0.5">
              <strong className="text-brand">20% off</strong> semanal (7+
              noites) · <strong className="text-brand">30% off</strong> mensal
              (28+ noites)
            </p>
          </div>
        </div>

        {/* Padrão comum a todas as unidades */}
        <div className="mt-8 rounded-2xl border border-surface-border bg-white p-5 sm:p-6">
          <p className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Padrão incluso em todos os 4 apartamentos
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {AIRBNB_SHARED_AMENITIES.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-sm leading-snug text-ink-body"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Cards de Temporada na ordem 01, 06, 12, 05 */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {listings.map((apt) => (
            <article
              key={apt.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-surface-border bg-white transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
                <Image
                  src={apt.coverImage}
                  alt={`${apt.title} — ${apt.climate} na Kitnet Adamantina`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                  {apt.badge && (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-title shadow-sm">
                      {apt.badge}
                    </span>
                  )}
                </div>

                <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-ink-title px-2.5 py-1 text-xs font-semibold text-white">
                  <StarIcon className="h-3.5 w-3.5 text-star" />
                  <span>{apt.rating}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-ink-muted">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-brand-subtle px-2.5 py-0.5 font-semibold text-brand">
                      {apt.climate}
                    </span>
                    <span className="inline-flex items-center gap-1 text-ink-body">
                      <UsersIcon className="h-3.5 w-3.5 text-brand" />
                      {apt.capacity}
                    </span>
                  </div>
                  <span>{apt.reviewLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink-title">
                  {apt.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">
                  {apt.description}
                </p>

                <ul
                  aria-label={`Diferenciais do ${apt.title}`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {apt.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-surface-border bg-surface-subtle px-3 py-1 text-xs font-medium text-ink-body"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <TrackedLink
                    href={apt.airbnbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="airbnb_card_click"
                    eventData={{
                      apartment: apt.number,
                      listing_id: apt.id,
                      climate: apt.climate,
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-airbnb px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-airbnb-hover"
                  >
                    <span>Reservar no Airbnb</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </TrackedLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Faixa discreta de apoio antes da reserva no Airbnb */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-surface-border bg-white px-5 py-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="text-sm text-ink-body">
            Ficou em dúvida sobre qual apartamento escolher antes de reservar no
            Airbnb?
          </p>
          <TrackedLink
            href={WHATSAPP_LINKS.airbnbDuvida}
            target="_blank"
            rel="noopener noreferrer"
            eventName="whatsapp_click"
            eventData={{ intent: "airbnb_duvida", surface: "temporada_strip" }}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Fale com a gente no WhatsApp</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
