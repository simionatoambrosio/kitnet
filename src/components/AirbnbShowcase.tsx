import Image from "next/image";
import type { AirbnbListing } from "@/lib/airbnb";
import { AIRBNB_SHARED_AMENITIES, SITE_CONFIG } from "@/lib/site-data";
import {
  CheckCircleIcon,
  ExternalLinkIcon,
  StarIcon,
  UsersIcon,
  WhatsAppIcon,
} from "./Icons";

interface AirbnbShowcaseProps {
  listings: AirbnbListing[];
}

export function AirbnbShowcase({ listings }: AirbnbShowcaseProps) {
  return (
    <section
      id="airbnb"
      className="border-y border-surface-divider bg-surface-subtle py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-airbnb-subtle px-3.5 py-1.5 text-xs font-semibold text-airbnb">
              <StarIcon className="h-3.5 w-3.5 text-star" />
              <span>
                Superhost no Airbnb · ★ {SITE_CONFIG.ratings.airbnbScore} (
                {SITE_CONFIG.ratings.airbnbCount}+ avaliações)
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
              Apartamentos por temporada no Airbnb
            </h2>
            <p className="mt-3 text-base text-ink-body">
              Vai ficar alguns dias em Adamantina a trabalho, visita à FAI ou
              evento? Reserve nossas unidades mobiliadas com self check-in e
              enxoval completo.
            </p>
          </div>

          <div className="rounded-2xl border border-surface-border bg-white px-4 py-3 text-xs text-ink-body sm:text-sm">
            <p className="font-semibold text-ink-title">
              Descontos automáticos no Airbnb
            </p>
            <p className="mt-0.5 text-ink-body">
              <strong className="text-brand">20% off</strong> semanal (7+
              noites) · <strong className="text-brand">30% off</strong> mensal
              (28+ noites)
            </p>
          </div>
        </div>

        {/* Shared amenities bar so individual cards stay clean */}
        <div className="mt-8 rounded-2xl border border-surface-border bg-white p-4 sm:p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Incluso em todos os 4 apartamentos de temporada
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {AIRBNB_SHARED_AMENITIES.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-ink-body"
              >
                <CheckCircleIcon className="h-4 w-4 shrink-0 text-brand" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Dynamic Apartment Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {listings.map((apt) => (
            <article
              key={apt.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-surface-border bg-white transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
                <Image
                  src={apt.coverImage}
                  alt={apt.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                  {apt.badge && (
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink-title shadow-sm backdrop-blur-sm">
                      {apt.badge}
                    </span>
                  )}
                </div>

                <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-ink-title/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <StarIcon className="h-3.5 w-3.5 text-star" />
                  <span>{apt.rating}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <UsersIcon className="h-3.5 w-3.5 text-brand" />
                    {apt.capacity}
                  </span>
                  <span>{apt.reviewLabel}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-ink-title">
                  {apt.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
                  {apt.subtitle}
                </p>

                <ul
                  aria-label={`Comodidades do Apartamento ${apt.number}`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {apt.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="rounded-full bg-brand-subtle/70 px-3 py-1 text-xs font-medium text-brand-deep"
                    >
                      {amenity}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <a
                    href={apt.airbnbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-airbnb px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-airbnb-hover"
                  >
                    <span>Ver datas no Airbnb</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={apt.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-surface-border bg-white px-4 py-3 text-sm font-semibold text-ink-title transition-colors hover:border-brand hover:text-brand"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-brand" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          Valores variam conforme data e número de hóspedes — consulte em tempo
          real no Airbnb ou chame no WhatsApp para estadias mais longas. Títulos
          e avaliações sincronizados automaticamente com o Airbnb.
        </p>
      </div>
    </section>
  );
}
