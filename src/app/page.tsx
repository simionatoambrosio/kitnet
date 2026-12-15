import Image from "next/image";
import { AirbnbShowcase } from "@/components/AirbnbShowcase";
import { FaqSection } from "@/components/FaqSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { GallerySection } from "@/components/GallerySection";
import {
  CheckCircleIcon,
  ExternalLinkIcon,
  InstagramIcon,
  LogoMark,
  MapPinIcon,
  ShieldIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { TrackedLink } from "@/components/TrackedLink";
import { getAirbnbListings } from "@/lib/airbnb";
import {
  FAQS,
  GUEST_TESTIMONIALS,
  MENSAL_HIGHLIGHTS,
  RESIDENT_TESTIMONIALS,
  SITE_CONFIG,
  WHATSAPP_LINKS,
} from "@/lib/site-data";

// Revalidate static HTML every 6 hours on Vercel (ISR) so Airbnb ratings & covers stay synced
export const revalidate = 21600;

export default async function HomePage() {
  const airbnbListings = await getAirbnbListings();

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}/images/hero.webp`,
    telephone: "+55-18-99797-8744",
    description:
      "Apartamentos privativos de ~25 m² a 250 m do Campus II da FAI em Adamantina/SP para hospedagem no Airbnb (Superhost 4,98) e kitnets para aluguel mensal com ou sem fiador.",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Rua Euclides Belo de Oliveira, 222 - Residencial Rio Branco",
      addressLocality: "Adamantina",
      addressRegion: "SP",
      postalCode: SITE_CONFIG.cep,
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.lat,
      longitude: SITE_CONFIG.geo.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: SITE_CONFIG.ratings.googleCount,
      bestRating: "5",
    },
    sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.googleProfileUrl],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />

      <main>
        {/* 1. HERO BIFURCADO — TEMPORADA EM DESTAQUE NO TOPO */}
        <section
          id="home"
          className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-brand-subtle px-3.5 py-1.5 text-xs font-semibold text-brand">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  <span>A 250 m do Campus II da FAI · Adamantina/SP</span>
                </div>

                <h1 className="mt-5 font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink-title sm:text-5xl lg:text-[48px]">
                  Hospedagem completa em Adamantina com a liberdade de um
                  apartamento
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-body sm:text-lg">
                  Apartamentos privativos de ~25 m² a 250 m da FAI, com cozinha
                  equipada, check-in autônomo e nota 4,98 no Airbnb. Também
                  oferecemos kitnets para aluguel mensal.
                </p>

                {/* Bifurcação clara logo no topo */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <TrackedLink
                    href="#temporada"
                    eventName="hero_cta_click"
                    eventData={{ target: "temporada" }}
                    className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:text-base"
                  >
                    Reservar por diária
                  </TrackedLink>

                  <TrackedLink
                    href="#mensal"
                    eventName="hero_cta_click"
                    eventData={{ target: "mensal" }}
                    className="inline-flex items-center justify-center rounded-full border border-surface-border bg-white px-7 py-3.5 text-sm font-semibold text-ink-title transition-colors hover:border-brand hover:text-brand sm:text-base"
                  >
                    Conhecer aluguel mensal
                  </TrackedLink>
                </div>

                {/* Barra compacta de confiança */}
                <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-surface-divider pt-6 text-xs font-medium text-ink-body sm:grid-cols-2 sm:text-sm">
                  <div className="inline-flex items-center gap-2">
                    <StarIcon className="h-4 w-4 shrink-0 text-airbnb" />
                    <span>
                      Superhost{" "}
                      <strong className="text-ink-title">
                        {SITE_CONFIG.ratings.airbnbScore}
                      </strong>{" "}
                      no Airbnb ({SITE_CONFIG.ratings.airbnbCount} avaliações)
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2">
                    <StarIcon className="h-4 w-4 shrink-0 text-star" />
                    <span>
                      Nota{" "}
                      <strong className="text-ink-title">
                        {SITE_CONFIG.ratings.googleScore}
                      </strong>{" "}
                      no Google ({SITE_CONFIG.ratings.googleCount} avaliações)
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2">
                    <MapPinIcon className="h-4 w-4 shrink-0 text-brand" />
                    <span>
                      <strong className="text-ink-title">250 m</strong> do
                      Campus II da FAI
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2">
                    <ShieldIcon className="h-4 w-4 shrink-0 text-brand" />
                    <span>Reserva protegida pelo Airbnb</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-surface-border bg-surface-subtle">
                  <Image
                    src="/images/hero.webp"
                    alt="Fachada e estrutura da Kitnet Adamantina em Adamantina/SP"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TEMPORADA / AIRBNB */}
        <AirbnbShowcase listings={airbnbListings} />

        {/* 3. AVALIAÇÕES DE HÓSPEDES */}
        <section
          id="avaliacoes-hospedes"
          className="bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-airbnb-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-airbnb">
                  Avaliações de hóspedes
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
                  Quem se hospedou, recomenda
                </h2>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-surface-border bg-surface-subtle px-4 py-3 text-xs font-medium text-ink-body sm:text-sm">
                <StarIcon className="h-4 w-4 shrink-0 text-star" />
                <span>
                  <strong className="text-ink-title">
                    Superhost {SITE_CONFIG.ratings.airbnbScore}
                  </strong>{" "}
                  ({SITE_CONFIG.ratings.airbnbCount} avaliações · resposta em
                  até 1 hora)
                </span>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {GUEST_TESTIMONIALS.map((item) => (
                <figure
                  key={item.author}
                  className="flex flex-col justify-between rounded-3xl border border-surface-border bg-white p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-star"
                      aria-label="5 de 5 estrelas"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} className="h-4 w-4" />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-base leading-relaxed text-ink-body">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 border-t border-surface-divider pt-4">
                    <p className="font-display text-base font-semibold text-ink-title">
                      {item.author}
                    </p>
                    <p className="text-xs font-medium text-ink-muted">
                      {item.source}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ALUGUEL MENSAL + AVALIAÇÕES DE MORADORES E PAIS */}
        <section
          id="mensal"
          className="border-t border-surface-divider bg-surface-subtle py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                  Aluguel Mensal
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
                  Procurando moradia fixa perto da FAI? Conheça o Aluguel Mensal
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-body sm:text-lg">
                  Kitnets privativas de ~25 m² em ambiente familiar e tranquilo,
                  a 3 minutos a pé do Campus II da FAI. Locação direta com o
                  proprietário,{" "}
                  <strong className="font-semibold text-ink-title">
                    com ou sem fiador
                  </strong>
                  , a partir de{" "}
                  <strong className="font-semibold text-ink-title">
                    R$ 1.200/mês + água, luz e internet conforme consumo
                  </strong>
                  .
                </p>
              </div>

              <TrackedLink
                href={WHATSAPP_LINKS.mensal}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventData={{ intent: "mensal", surface: "mensal_section" }}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:text-base"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Consultar unidades disponíveis no WhatsApp</span>
              </TrackedLink>
            </div>

            {/* 4 Destaques do Aluguel Mensal */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {MENSAL_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-surface-border bg-white p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink-title">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Avaliações de Moradores e Pais integradas */}
            <div className="mt-14 border-t border-surface-divider pt-12">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink-title">
                    O que dizem moradores e pais de estudantes
                  </h3>
                  <p className="mt-1 text-sm text-ink-body">
                    Avaliações reais de quem mora ou escolheu o condomínio para
                    os filhos na FAI.
                  </p>
                </div>

                <TrackedLink
                  href={SITE_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="external_link_click"
                  eventData={{ destination: "google_reviews" }}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-surface-border bg-white px-4 py-2.5 text-xs font-semibold text-ink-title transition-colors hover:border-brand hover:text-brand sm:text-sm"
                >
                  <StarIcon className="h-4 w-4 text-star" />
                  <span>
                    Nota {SITE_CONFIG.ratings.googleScore} no Google · Conferir
                    avaliações
                  </span>
                  <ExternalLinkIcon className="h-3.5 w-3.5 text-ink-muted" />
                </TrackedLink>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {RESIDENT_TESTIMONIALS.map((item) => (
                  <figure
                    key={item.author}
                    className="flex flex-col justify-between rounded-3xl border border-surface-border bg-white p-6"
                  >
                    <div>
                      <div
                        className="flex items-center gap-0.5 text-star"
                        aria-label="5 de 5 estrelas"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <StarIcon key={i} className="h-4 w-4" />
                        ))}
                      </div>
                      <blockquote className="mt-4 text-base leading-relaxed text-ink-body">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    <figcaption className="mt-5 border-t border-surface-divider pt-4">
                      <p className="font-display text-base font-semibold text-ink-title">
                        {item.author}
                      </p>
                      <p className="text-xs font-medium text-ink-muted">
                        {item.source}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. LOCALIZAÇÃO */}
        <section
          id="localizacao"
          className="border-t border-surface-divider bg-white py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                  A 250 m do Campus II da FAI
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
                  Localização tranquila e perto de tudo
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-body">
                  No Residencial Rio Branco, a apenas 250 metros (3 minutos a
                  pé) do Campus II da FAI. Região residencial segura e próxima
                  de supermercados, padarias e academias — prática tanto para
                  quem se hospeda por dias quanto para quem mora em Adamantina.
                </p>

                <div className="mt-6 rounded-2xl border border-surface-border bg-surface-subtle p-4">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <div>
                      <p className="text-sm font-semibold text-ink-title">
                        {SITE_CONFIG.address}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        CEP {SITE_CONFIG.cep}
                      </p>
                    </div>
                  </div>
                </div>

                <TrackedLink
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="external_link_click"
                  eventData={{ destination: "google_maps" }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLinkIcon className="h-4 w-4" />
                </TrackedLink>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-3xl border border-surface-border bg-surface-subtle">
                  <iframe
                    title="Mapa da Kitnet Adamantina no Google Maps"
                    src={SITE_CONFIG.googleMapsEmbedUrl}
                    width="100%"
                    height="380"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. GALERIA DE FOTOS CONTEXTUALIZADA */}
        <div className="border-t border-surface-divider">
          <GallerySection />
        </div>

        {/* 7. FAQ POR OBJEÇÕES REAIS (ABRE EM TEMPORADA POR PADRÃO) */}
        <FaqSection />

        {/* 8. CTA FINAL BIFURCADO */}
        <section id="contato" className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-brand-deep px-6 py-12 text-white sm:px-12 sm:py-16">
              <div className="mx-auto max-w-2xl text-center">
                <span className="inline-block rounded-full bg-brand px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-subtle">
                  Temporada ou Moradia Fixa
                </span>

                <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Escolha como quer ficar na Kitnet Adamantina
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
                  Reserve sua estadia por diária com a proteção do Airbnb ou
                  fale direto com o proprietário para consultar unidades do
                  aluguel mensal.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <TrackedLink
                    href="#temporada"
                    eventName="final_cta_click"
                    eventData={{ target: "temporada" }}
                    className="inline-flex items-center justify-center rounded-full bg-airbnb px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-airbnb-hover sm:text-base"
                  >
                    Escolher apartamento no Airbnb
                  </TrackedLink>

                  <TrackedLink
                    href={WHATSAPP_LINKS.mensal}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="whatsapp_click"
                    eventData={{
                      intent: "cta_final_mensal",
                      surface: "final_cta",
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-subtle sm:text-base"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-brand" />
                    <span>Falar sobre Aluguel Mensal</span>
                  </TrackedLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-surface-divider bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#home"
                className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-ink-title"
              >
                <LogoMark className="h-8 w-8" />
                <span>Kitnet Adamantina</span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-body">
                Apartamentos privativos de ~25 m² a 250 m do Campus II da FAI em
                Adamantina/SP — hospedagem por temporada no Airbnb e kitnets
                para aluguel mensal.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <TrackedLink
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="external_link_click"
                  eventData={{ destination: "instagram" }}
                  aria-label="Instagram Kitnet Adamantina"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-body transition-colors hover:border-brand hover:text-brand"
                >
                  <InstagramIcon className="h-4 w-4" />
                </TrackedLink>
                <TrackedLink
                  href={WHATSAPP_LINKS.geral}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="whatsapp_click"
                  eventData={{ intent: "geral", surface: "footer_icon" }}
                  aria-label="WhatsApp Kitnet Adamantina"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-body transition-colors hover:border-brand hover:text-brand"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </TrackedLink>
                <TrackedLink
                  href={SITE_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="external_link_click"
                  eventData={{ destination: "google_reviews_footer" }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-surface-border px-3.5 py-2 text-xs font-semibold text-ink-body transition-colors hover:border-brand hover:text-brand"
                >
                  <StarIcon className="h-3.5 w-3.5 text-star" />
                  <span>Google {SITE_CONFIG.ratings.googleScore}</span>
                </TrackedLink>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-title">
                Telefone / WhatsApp
              </h3>
              <TrackedLink
                href={WHATSAPP_LINKS.geral}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventData={{ intent: "geral", surface: "footer_phone" }}
                className="mt-2 inline-block text-sm text-ink-body transition-colors hover:text-brand"
              >
                {SITE_CONFIG.phoneDisplay}
              </TrackedLink>
              <p className="mt-4 font-display text-sm font-semibold uppercase tracking-wider text-ink-title">
                Instagram
              </p>
              <TrackedLink
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="external_link_click"
                eventData={{ destination: "instagram_footer" }}
                className="mt-1 inline-block text-sm text-ink-body transition-colors hover:text-brand"
              >
                {SITE_CONFIG.instagramHandle}
              </TrackedLink>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-title">
                Endereço
              </h3>
              <TrackedLink
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="external_link_click"
                eventData={{ destination: "google_maps_footer" }}
                className="mt-2 inline-block text-sm leading-relaxed text-ink-body transition-colors hover:text-brand"
              >
                {SITE_CONFIG.address}
                <br />
                CEP {SITE_CONFIG.cep}
              </TrackedLink>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-surface-divider pt-6 text-xs text-ink-muted sm:flex-row">
            <p>
              © {new Date().getFullYear()} Kitnet Adamantina. Todos os direitos
              reservados.
            </p>
            <div className="flex items-center gap-4">
              <a href="#temporada" className="hover:text-brand">
                Temporada
              </a>
              <a href="#mensal" className="hover:text-brand">
                Aluguel Mensal
              </a>
              <a href="#perguntas-frequentes" className="hover:text-brand">
                Dúvidas
              </a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </>
  );
}
