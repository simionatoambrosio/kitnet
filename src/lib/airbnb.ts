import { buildWhatsAppUrl } from "./site-data";

export interface AirbnbListing {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  rating: string;
  reviewLabel: string;
  badge?: string;
  capacity: string;
  amenities: string[];
  note?: string;
  coverImage: string;
  fallbackImage: string;
  airbnbUrl: string;
  whatsappUrl: string;
  syncedLive: boolean;
}

const STATIC_LISTINGS: Omit<AirbnbListing, "syncedLive">[] = [
  {
    id: "1484992276027347299",
    number: "01",
    title: "Apartamento 01: Ar-Condicionado, TV e Cozinha",
    subtitle: "O mais completo — conforto total com estação de trabalho ergonômica.",
    rating: "4,98",
    reviewLabel: "59+ avaliações",
    badge: "Preferido dos Hóspedes",
    capacity: "Até 3 hóspedes",
    amenities: [
      "Ar-Condicionado",
      "Smart TV",
      "Cozinha completa",
      "Mesa ergonômica",
      "Cortinas blackout",
    ],
    coverImage: "/images/airbnb/apto-01.webp",
    fallbackImage: "/images/airbnb/apto-01.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1484992276027347299",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Gostaria de consultar disponibilidade e tirar dúvidas sobre o Apartamento 01 (Airbnb) em Adamantina."
    ),
  },
  {
    id: "1747441935048506685",
    number: "06",
    title: "Apartamento 06: Ar-Condicionado, TV e Cozinha",
    subtitle: "Conforto executivo com ar-condicionado — ideal para trabalho ou casal.",
    rating: "4,92",
    reviewLabel: "Preferido dos Hóspedes",
    badge: "Preferido dos Hóspedes",
    capacity: "Até 3 hóspedes",
    amenities: [
      "Ar-Condicionado",
      "TV",
      "Cozinha equipada",
      "Espaço de trabalho",
      "Cortinas blackout",
    ],
    coverImage: "/images/airbnb/apto-06.webp",
    fallbackImage: "/images/airbnb/apto-06.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1747441935048506685",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Gostaria de consultar disponibilidade e tirar dúvidas sobre o Apartamento 06 (Airbnb) em Adamantina."
    ),
  },
  {
    id: "1621073961957058702",
    number: "12",
    title: "Apartamento 12: Ventilador, TV e Cozinha",
    subtitle: "Campeão de custo-benefício com nota máxima, Smart TV e tanquinho.",
    rating: "5,0",
    reviewLabel: "37+ avaliações",
    badge: "Preferido dos Hóspedes",
    capacity: "Até 3 hóspedes",
    amenities: [
      "Ventilador",
      "Smart TV",
      "Cozinha completa",
      "Tanquinho",
      "Mesa de trabalho",
    ],
    coverImage: "/images/airbnb/apto-12.webp",
    fallbackImage: "/images/airbnb/apto-12.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1621073961957058702",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Gostaria de consultar disponibilidade e tirar dúvidas sobre o Apartamento 12 (Airbnb) em Adamantina."
    ),
  },
  {
    id: "1816967404806064381",
    number: "05",
    title: "Apartamento 05: Ventilador, TV e Cozinha",
    subtitle: "Opção prática e econômica para 1 ou 2 pessoas, com internet cabeada.",
    rating: "5,0",
    reviewLabel: "Unidade recente",
    badge: "Opção Econômica",
    capacity: "Até 2 hóspedes",
    amenities: [
      "Ventilador",
      "TV",
      "Cozinha completa",
      "Tanquinho",
      "Internet Ethernet",
    ],
    coverImage: "/images/airbnb/apto-05.webp",
    fallbackImage: "/images/airbnb/apto-05.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1816967404806064381",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Gostaria de consultar disponibilidade e tirar dúvidas sobre o Apartamento 05 (Airbnb) em Adamantina."
    ),
  },
];

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function extractMeta(html: string, property: string): string | null {
  const regex = new RegExp(
    `<meta[^>]+property=["']${property}["'][^>]+content=["']([^"']+)["']`,
    "i"
  );
  const match = html.match(regex);
  if (match?.[1]) return decodeHtmlEntities(match[1]);

  const reverseRegex = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${property}["']`,
    "i"
  );
  const reverseMatch = html.match(reverseRegex);
  return reverseMatch?.[1] ? decodeHtmlEntities(reverseMatch[1]) : null;
}

function syncAmenitiesWithTitle(baseAmenities: string[], liveTitle: string): string[] {
  const updated = [...baseAmenities];
  const lower = liveTitle.toLowerCase();

  // Keep climate control tag synced if the Airbnb title changes
  if (lower.includes("ar-condicionado") || lower.includes("ar condicionado")) {
    const idx = updated.findIndex(
      (a) => a.toLowerCase().includes("ventilador") || a.toLowerCase().includes("climatizador")
    );
    if (idx !== -1) updated[idx] = "Ar-Condicionado";
    else if (!updated.some((a) => a.toLowerCase().includes("ar-condicionado"))) {
      updated.unshift("Ar-Condicionado");
    }
  } else if (lower.includes("ventilador")) {
    const idx = updated.findIndex(
      (a) => a.toLowerCase().includes("ar-condicionado") || a.toLowerCase().includes("climatizador")
    );
    if (idx !== -1) updated[idx] = "Ventilador";
  }

  return updated;
}

async function fetchLiveListing(
  base: Omit<AirbnbListing, "syncedLive">
): Promise<AirbnbListing> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(base.airbnbUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        "Accept-Language": "pt-BR,pt;q=0.9",
      },
      signal: controller.signal,
      next: { revalidate: 21600 }, // Revalidate every 6 hours via Vercel ISR
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return { ...base, syncedLive: false };
    }

    const html = await response.text();
    const ogDescription = extractMeta(html, "og:description");
    const ogTitle = extractMeta(html, "og:title");
    const ogImage = extractMeta(html, "og:image");

    // On Airbnb PT-BR, og:description holds the exact listing title (e.g. "Apartamento 01: Ar-Condicionado, TV e Cozinha")
    const liveTitle =
      ogDescription && ogDescription.toLowerCase().includes("apartamento")
        ? ogDescription.replace(/\.$/, "").trim()
        : base.title;

    // Parse live rating from og:title (e.g. "Apartamento · Adamantina · ★4,98 · 1 quarto...")
    let liveRating = base.rating;
    if (ogTitle) {
      const ratingMatch = ogTitle.match(/★\s*([0-9]+[.,][0-9]+)/);
      if (ratingMatch?.[1]) {
        liveRating = ratingMatch[1].replace(".", ",");
      }
    }

    const liveCover =
      ogImage && ogImage.startsWith("https://a0.muscache.com/")
        ? ogImage
        : base.fallbackImage;

    return {
      ...base,
      title: liveTitle,
      rating: liveRating,
      coverImage: liveCover,
      amenities: syncAmenitiesWithTitle(base.amenities, liveTitle),
      syncedLive: true,
    };
  } catch {
    return { ...base, syncedLive: false };
  }
}

export async function getAirbnbListings(): Promise<AirbnbListing[]> {
  const results = await Promise.all(
    STATIC_LISTINGS.map((listing) => fetchLiveListing(listing))
  );
  return results;
}
