export interface AirbnbListing {
  id: string;
  number: string;
  title: string;
  description: string;
  climate: string;
  rating: string;
  reviewLabel: string;
  badge?: string;
  capacity: string;
  highlights: string[];
  coverImage: string;
  fallbackImage: string;
  airbnbUrl: string;
  syncedLive: boolean;
}

const STATIC_LISTINGS: Omit<AirbnbListing, "syncedLive">[] = [
  {
    id: "1484992276027347299",
    number: "01",
    title: "Apartamento 01",
    description:
      "Ideal pra quem trabalha ou estuda na cidade. Tem ar-condicionado, Smart TV, mesa pra trabalhar com prateleiras e cadeira confortável, cafeteira elétrica com café, sanduicheira, blackout, secador e ferro de passar.",
    climate: "Ar-condicionado",
    rating: "4,98",
    reviewLabel: "61 avaliações",
    badge: "Preferido dos Hóspedes",
    capacity: "Até 3 hóspedes",
    highlights: [
      "Ar-condicionado",
      "Smart TV",
      "Mesa pra trabalhar",
      "Cafeteira e sanduicheira",
      "Cortinas blackout",
    ],
    coverImage: "/images/airbnb/apto-01.webp",
    fallbackImage: "/images/airbnb/apto-01.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1484992276027347299",
  },
  {
    id: "1747441935048506685",
    number: "06",
    title: "Apartamento 06",
    description:
      "O preferido de quem vem a trabalho. Perfil executivo com ar-condicionado, TV, mesa de trabalho, cozinha completa com cafeteira e café, blackout, secador de cabelo e colchão extra sob pedido.",
    climate: "Ar-condicionado",
    rating: "4,92",
    reviewLabel: "Preferido dos Hóspedes",
    badge: "Preferido dos Hóspedes",
    capacity: "Até 3 hóspedes",
    highlights: [
      "Ar-condicionado",
      "TV",
      "Mesa de trabalho",
      "Cafeteira com café",
      "Cortinas blackout",
    ],
    coverImage: "/images/airbnb/apto-06.webp",
    fallbackImage: "/images/airbnb/apto-06.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1747441935048506685",
  },
  {
    id: "1621073961957058702",
    number: "12",
    title: "Apartamento 12",
    description:
      "Nota máxima em mais de 37 avaliações. Conta com ventilador de teto, Smart TV, mesa de trabalho, cozinha equipada com cafeteira e coador, cortinas blackout e espaço pra até 3 pessoas.",
    climate: "Ventilador de teto",
    rating: "5,0",
    reviewLabel: "37+ avaliações",
    badge: "Preferido dos Hóspedes",
    capacity: "Até 3 hóspedes",
    highlights: [
      "Ventilador de teto",
      "Smart TV",
      "Mesa de trabalho",
      "Cafeteira e coador",
      "Cortinas blackout",
    ],
    coverImage: "/images/airbnb/apto-12.webp",
    fallbackImage: "/images/airbnb/apto-12.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1621073961957058702",
  },
  {
    id: "1816967404806064381",
    number: "05",
    title: "Apartamento 05",
    description:
      'Prático e direto pro casal ou quem viaja sozinho. Tem ventilador, TV 32", mesa de trabalho com internet via cabo Ethernet além do Wi-Fi e cozinha completa com café.',
    climate: "Ventilador",
    rating: "5,0",
    reviewLabel: "Nota máxima",
    capacity: "Até 2 hóspedes",
    highlights: [
      "Ventilador",
      'TV 32"',
      "Mesa de trabalho",
      "Internet cabo Ethernet",
      "Cozinha completa",
    ],
    coverImage: "/images/airbnb/apto-05.webp",
    fallbackImage: "/images/airbnb/apto-05.webp",
    airbnbUrl: "https://www.airbnb.com.br/rooms/1816967404806064381",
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
    const ogTitle = extractMeta(html, "og:title");
    const ogImage = extractMeta(html, "og:image");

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
      rating: liveRating,
      coverImage: liveCover,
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
