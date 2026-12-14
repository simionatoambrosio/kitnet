import Image from "next/image";
import { AirbnbShowcase } from "@/components/AirbnbShowcase";
import { FaqSection } from "@/components/FaqSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { GallerySection } from "@/components/GallerySection";
import {
  CheckCircleIcon,
  ExternalLinkIcon,
  HandshakeIcon,
  HomeIcon,
  InstagramIcon,
  LogoMark,
  MapPinIcon,
  ShieldIcon,
  StarIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Navbar } from "@/components/Navbar";
import { getAirbnbListings } from "@/lib/airbnb";
import {
  CONDOMINIO_FEATURES,
  FAQS,
  HIGHLIGHTS,
  KITNET_FEATURES,
  SITE_CONFIG,
  TESTIMONIALS,
  WHATSAPP_LINKS,
} from "@/lib/site-data";

// Revalidate static HTML every 6 hours on Vercel (ISR) so Airbnb titles, ratings & covers stay synced automatically
export const revalidate = 21600;

function HighlightIcon({ name }: { name: string }) {
  switch (name) {
    case "map-pin":
      return <MapPinIcon className="h-5 w-5 text-brand" />;
    case "handshake":
      return <HandshakeIcon className="h-5 w-5 text-brand" />;
    case "home":
      return <HomeIcon className="h-5 w-5 text-brand" />;
    default:
      return <ShieldIcon className="h-5 w-5 text-brand" />;
  }
}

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
      "Condomínio de kitnets de 26m² em Adamantina/SP a 250 metros do Campus II da FAI, com opções para aluguel mensal (com ou sem fiador) e apartamentos mobiliados por temporada no Airbnb.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Euclides Belo de Oliveira, 222 - Residencial Rio Branco",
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
        {/* HERO SECTION */}
        <section id="home" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-brand-subtle bg-brand-subtle/60 px-3.5 py-1.5 text-xs font-semibold text-brand">
                  <MapPinIcon className="h-3.5 w-3.5" />
                  <span>A 250m do Campus II da FAI · Adamantina/SP</span>
                </div>

                <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink-title sm:text-5xl lg:text-[54px]">
                  A kitnet <span className="text-brand">ideal para você</span>{" "}
                  por um <span className="text-brand">preço justo</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-body sm:text-lg">
                  Agora você pode morar ou se hospedar muito bem enquanto
                  prioriza sua vida! Unidades planejadas de 26m² para{" "}
                  <strong className="font-semibold text-ink-title">
                    aluguel mensal
                  </strong>{" "}
                  (com ou sem fiador) e{" "}
                  <strong className="font-semibold text-ink-title">
                    diárias completas no Airbnb
                  </strong>
                  .
                </p>

                {/* Clear Bifurcation: Mensal vs. Diárias */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={WHATSAPP_LINKS.mensal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-hover sm:text-base"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Quero Aluguel Mensal</span>
                  </a>

                  <a
                    href="#airbnb"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-airbnb/30 bg-airbnb-subtle px-7 py-3.5 text-sm font-semibold text-airbnb transition-colors hover:bg-airbnb hover:text-white sm:text-base"
                  >
                    <span>Ver Diárias no Airbnb</span>
                  </a>
                </div>

                {/* Social Proof Strip */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-surface-divider pt-6 text-xs font-medium text-ink-body sm:text-sm">
                  <a
                    href={SITE_CONFIG.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-brand"
                  >
                    <StarIcon className="h-4 w-4 text-star" />
                    <span>
                      <strong className="text-ink-title">
                        {SITE_CONFIG.ratings.googleScore}
                      </strong>{" "}
                      no Google ({SITE_CONFIG.ratings.googleCount} avaliações)
                    </span>
                  </a>

                  <a
                    href="#airbnb"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-airbnb"
                  >
                    <StarIcon className="h-4 w-4 text-airbnb" />
                    <span>
                      Superhost{" "}
                      <strong className="text-ink-title">
                        {SITE_CONFIG.ratings.airbnbScore}
                      </strong>{" "}
                      no Airbnb ({SITE_CONFIG.ratings.airbnbCount}+ avaliações)
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-surface-divider bg-surface-subtle shadow-xl shadow-black/5">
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

            {/* 4 HIGHLIGHTS GRID (Framer faithful) */}
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-surface-border bg-white p-5 transition-colors hover:border-brand/40"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-subtle">
                    <HighlightIcon name={item.icon} />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-semibold text-ink-title">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-body">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DYNAMIC AIRBNB SHOWCASE (STAGE 4) */}
        <AirbnbShowcase listings={airbnbListings} />

        {/* ALUGUEL MENSAL & AMBIENTES (Framer faithful) */}
        <section id="mensal" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                  Aluguel Mensal
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
                  Conheça o que nossos ambientes incluem
                </h2>
                <p className="mt-3 text-base text-ink-body">
                  Ideal para estudantes da FAI e profissionais que buscam
                  tranquilidade, segurança e praticidade morando em Adamantina.
                </p>
              </div>

              <a
                href={WHATSAPP_LINKS.mensal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Consultar unidades disponíveis</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-surface-border bg-surface-subtle p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-ink-title">
                  Condomínio
                </h3>
                <p className="mt-1 text-sm text-ink-body">
                  Infraestrutura organizada, familiar e monitorada.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {CONDOMINIO_FEATURES.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3 text-base text-ink-title"
                    >
                      <CheckCircleIcon className="h-5 w-5 shrink-0 text-brand" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-surface-border bg-surface-subtle p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-ink-title">
                  Kitnets
                </h3>
                <p className="mt-1 text-sm text-ink-body">
                  Opções mobiliadas ou sem mobília, locação com ou sem fiador.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {KITNET_FEATURES.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3 text-base text-ink-title"
                    >
                      <CheckCircleIcon className="h-5 w-5 shrink-0 text-brand" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PHOTO GALLERY */}
        <div className="border-t border-surface-divider">
          <GallerySection />
        </div>

        {/* LOCATION SECTION */}
        <section
          id="localizacao"
          className="border-t border-surface-divider bg-surface-subtle py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                  Localização privilegiada
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
                  Localização
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-body">
                  A apenas 250 metros do Campus II da FAI, nossa kitnet está em
                  uma área segura, tranquila e próxima de tudo: academias,
                  supermercados, padarias e mais. Ideal para quem busca
                  praticidade e conforto no dia a dia.
                </p>

                <div className="mt-6 rounded-2xl border border-surface-border bg-white p-4">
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

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLinkIcon className="h-4 w-4" />
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-3xl border border-surface-border bg-white shadow-sm">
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

        {/* TESTIMONIALS SECTION */}
        <section id="feedbacks" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
                  Avaliações reais
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
                  O que as pessoas dizem sobre nossas kitnets?
                </h2>
              </div>

              <a
                href={SITE_CONFIG.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-surface-border bg-surface-subtle px-4 py-3 text-sm font-semibold text-ink-title transition-colors hover:border-brand"
              >
                <StarIcon className="h-4 w-4 text-star" />
                <span>
                  Nota {SITE_CONFIG.ratings.googleScore} no Google · Ver todas
                </span>
                <ExternalLinkIcon className="h-3.5 w-3.5 text-ink-muted" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((item) => (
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
                      {item.role}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE FAQ SECTION */}
        <FaqSection />

        {/* FINAL CTA SECTION (Framer faithful) */}
        <section id="contato" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl bg-brand-deep px-6 py-12 text-white sm:px-12 sm:py-16">
              <Image
                src="/images/cta-bg.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-20"
              />
              <div className="relative z-10 mx-auto max-w-2xl text-center">
                <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-sm">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((n) => (
                      <Image
                        key={n}
                        src={`/images/avatares/morador-${n}.webp`}
                        alt="Morador da Kitnet Adamantina"
                        width={28}
                        height={28}
                        className="h-7 w-7 rounded-full border-2 border-brand-deep object-cover"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-brand-subtle sm:text-sm">
                    Junte-se a +9 moradores e +110 hóspedes!
                  </span>
                </div>

                <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Agende sua visita diretamente com o proprietário
                </h2>
                <p className="mt-3 text-base text-white/80 sm:text-lg">
                  Venha conhecer todos os detalhes da sua futura moradia ou tire
                  suas dúvidas sobre diárias em Adamantina.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={WHATSAPP_LINKS.visita}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-subtle sm:text-base"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-brand" />
                    <span>Agendar visita (Mensal)</span>
                  </a>

                  <a
                    href={WHATSAPP_LINKS.airbnb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:text-base"
                  >
                    <span>Consultar Diárias / Temporada</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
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
                A moradia perfeita por um preço justo — aluguel mensal a 250m do
                Campus II da FAI e apartamentos mobiliados no Airbnb em
                Adamantina/SP.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Kitnet Adamantina"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-body transition-colors hover:border-brand hover:text-brand"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={WHATSAPP_LINKS.geral}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Kitnet Adamantina"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-body transition-colors hover:border-brand hover:text-brand"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-surface-border px-3.5 py-2 text-xs font-semibold text-ink-body transition-colors hover:border-brand hover:text-brand"
                >
                  <StarIcon className="h-3.5 w-3.5 text-star" />
                  <span>Google 5,0</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-title">
                Telefone / WhatsApp
              </h3>
              <a
                href={WHATSAPP_LINKS.geral}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-ink-body transition-colors hover:text-brand"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p className="mt-4 font-display text-sm font-semibold uppercase tracking-wider text-ink-title">
                Instagram
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm text-ink-body transition-colors hover:text-brand"
              >
                {SITE_CONFIG.instagramHandle}
              </a>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-ink-title">
                Endereço
              </h3>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm leading-relaxed text-ink-body transition-colors hover:text-brand"
              >
                {SITE_CONFIG.address}
                <br />
                CEP {SITE_CONFIG.cep}
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-surface-divider pt-6 text-xs text-ink-muted sm:flex-row">
            <p>
              © {new Date().getFullYear()} Kitnet Adamantina. Todos os direitos
              reservados.
            </p>
            <div className="flex items-center gap-4">
              <a href="#mensal" className="hover:text-brand">
                Aluguel Mensal
              </a>
              <a href="#airbnb" className="hover:text-brand">
                Apartamentos Airbnb
              </a>
              <a href="#perguntas-frequentes" className="hover:text-brand">
                Perguntas frequentes
              </a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </>
  );
}
