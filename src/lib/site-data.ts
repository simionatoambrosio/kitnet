export const SITE_CONFIG = {
  name: "Kitnet Adamantina",
  url: "https://kitnet.vercel.app",
  phoneDisplay: "(18) 99797-8744",
  phoneRaw: "5518997978744",
  address:
    "Rua Euclides Belo de Oliveira, 222 — Residencial Rio Branco, Adamantina/SP",
  addressShort: "Rua Euclides Belo de Oliveira nº 222, Adamantina/SP",
  cep: "17808-066",
  instagramUrl: "https://www.instagram.com/kitnet.adt/",
  instagramHandle: "@kitnet.adt",
  googleProfileUrl: "https://g.co/kgs/Ywzr7SM",
  googleMapsUrl:
    "https://www.google.com/maps/place/Kitnet+Adamantina/@-21.6683848,-51.0812735,18z/data=!4m14!1m7!3m6!1s0x9496a30040f8288b:0x6be68ffc059b445a!2sKitnet+Adamantina!8m2!3d-21.6683873!4d-51.079986!16s%2Fg%2F11y28b5q_3!3m5!1s0x9496a30040f8288b:0x6be68ffc059b445a!8m2!3d-21.6683873!4d-51.079986!16s%2Fg%2F11y28b5q_3?entry=ttu",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Kitnet+Adamantina,+Rua+Euclides+Belo+de+Oliveira,+222,+Adamantina+-+SP&output=embed",
  geo: {
    lat: -21.6683873,
    lng: -51.079986,
  },
  ratings: {
    googleScore: "5,0",
    googleCount: 11,
    airbnbScore: "4,98",
    airbnbCount: 113,
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${SITE_CONFIG.phoneRaw}&text=${encodeURIComponent(
    message
  )}`;
}

export const WHATSAPP_LINKS = {
  geral: buildWhatsAppUrl(
    "Olá! Gostaria de saber mais sobre os apartamentos e kitnets da Kitnet Adamantina."
  ),
  airbnbDuvida: buildWhatsAppUrl(
    "Olá! Estou escolhendo um apartamento para reservar no Airbnb em Adamantina e gostaria de tirar uma dúvida rápida."
  ),
  mensal: buildWhatsAppUrl(
    "Olá! Tenho interesse no aluguel mensal na Kitnet Adamantina. Quais unidades estão disponíveis no momento?"
  ),
} as const;

export const AIRBNB_SHARED_AMENITIES = [
  "~25 m² privativos com ambiente funcional",
  "Cozinha completa (geladeira com freezer, fogão com forno, micro-ondas, filtro de água e utensílios)",
  "Enxoval completo incluso nas diárias",
  "Wi-Fi estável para trabalho e estudo",
  "Check-in autônomo por mini-cofre de chaves",
  "Estacionamento gratuito em frente e 4 câmeras externas 24h",
] as const;

export const MENSAL_HIGHLIGHTS = [
  {
    title: "Com ou sem mobília",
    description:
      "Opções sem mobília ou mobiliadas conforme a disponibilidade atual das unidades.",
  },
  {
    title: "Cozinha prática e jardim de inverno",
    description:
      "Unidades com pia em inox, gabinete, armário aéreo e jardim de inverno privativo com ventilação natural.",
  },
  {
    title: "Segurança e acesso controlado",
    description:
      "Portão eletrônico com acesso por tag, monitoramento externo por 4 câmeras 24h e bairro residencial tranquilo.",
  },
  {
    title: "Negociação direta com o proprietário",
    description:
      "Locação com ou sem fiador e condições alinhadas diretamente com o proprietário, sem burocracia desnecessária.",
  },
] as const;

export interface TestimonialItem {
  quote: string;
  author: string;
  source: string;
}

export const GUEST_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Meu lugar preferido para se hospedar em Adamantina, me sinto em casa, sempre que volto percebo melhoras nos detalhes, isso deixa a acomodação cada dia melhor.",
    author: "Cláudia",
    source: "Hóspede via Airbnb",
  },
  {
    quote:
      "O imóvel estava impecavelmente limpo, exatamente como nas fotos. A localização é excelente, bem tranquila e perto de tudo. O anfitrião foi muito atencioso, respondeu super rápido e nos recebeu com muita simpatia.",
    author: "José Carlos",
    source: "Hóspede via Airbnb",
  },
  {
    quote:
      "O espaço é maravilhoso, e tem tudo para 'morar', apesar de ter dormido apenas. Tem de tudo em uma casa, é aconchegante e os anfitriões são super acessíveis e dispostos quanto a estadia.",
    author: "Fábio Avelino",
    source: "Hóspede · Avaliação no Google",
  },
  {
    quote:
      "Nossa estadia foi ótima! O espaço é super completo e tudo está bem novo :) Com certeza voltaremos",
    author: "Ana Paula",
    source: "Hóspede via Airbnb",
  },
];

export const RESIDENT_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Ótima kitnet, bem aconchegante e super tranquilo, localizada próxima da faculdade.",
    author: "Daiane Hendges",
    source: "Moradora",
  },
  {
    quote:
      "Ambiente familiar, muito organizado, opção de mobiliado, ótimo!",
    author: "Elaine Silva",
    source: "Mãe de morador",
  },
  {
    quote:
      "Um ótimo lugar, atende muito bem para acomodação de acadêmicos. Recomendo.",
    author: "Antônio Rosseto",
    source: "Pai de morador",
  },
  {
    quote: "Ambiente tranquilo, familiar e com segurança, muito bom.",
    author: "Sirlene",
    source: "Mãe de morador",
  },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  group: "condominio" | "acabamento";
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: "/images/galeria/foto-01.webp",
    alt: "Fachada e entrada do condomínio Kitnet Adamantina",
    caption: "Fachada e entrada com portão eletrônico",
    group: "condominio",
  },
  {
    src: "/images/galeria/foto-02.webp",
    alt: "Corredor interno organizado e iluminado do condomínio",
    caption: "Corredor interno organizado e iluminado",
    group: "condominio",
  },
  {
    src: "/images/galeria/foto-03.webp",
    alt: "Área externa e acesso seguro do condomínio em Adamantina",
    caption: "Área externa e acesso seguro das unidades",
    group: "condominio",
  },
  {
    src: "/images/galeria/foto-04.webp",
    alt: "Exemplo de ambiente interno integrado de ~25 m² com boa iluminação natural",
    caption: "Ambiente integrado padrão (~25 m²)",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-05.webp",
    alt: "Exemplo de espaço integrado de quarto e cozinha na Kitnet Adamantina",
    caption: "Integração de quarto e cozinha",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-06.webp",
    alt: "Exemplo de acabamento interno de unidade mobiliada próxima ao Campus II da FAI",
    caption: "Exemplo de unidade mobiliada (~25 m²)",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-07.webp",
    alt: "Bancada de cozinha equipada com pia em inox, gabinete e armário aéreo",
    caption: "Cozinha com pia em inox e armários",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-08.webp",
    alt: "Jardim de inverno privativo com ventilação natural",
    caption: "Jardim de inverno privativo",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-09.webp",
    alt: "Banheiro privativo revestido e bem iluminado",
    caption: "Banheiro privativo completo",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-10.webp",
    alt: "Detalhe do acabamento interno e piso das unidades de ~25 m²",
    caption: "Acabamento interno e piso",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-11.webp",
    alt: "Porta de acesso privativo e circulação interna da unidade",
    caption: "Acesso privativo da unidade",
    group: "acabamento",
  },
  {
    src: "/images/galeria/foto-12.webp",
    alt: "Vista geral do layout funcional padrão de ~25 m²",
    caption: "Layout funcional de ~25 m²",
    group: "acabamento",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: "temporada" | "mensal";
}

export const FAQS: FaqItem[] = [
  // Temporada / Airbnb (6 perguntas reais)
  {
    category: "temporada",
    question: "Posso chegar fora do horário comercial?",
    answer:
      "Sim. Todos os 4 apartamentos de temporada contam com check-in autônomo via mini-cofre de chaves. Antes da sua chegada, enviamos todas as instruções pelo Airbnb para você entrar com total autonomia no horário mais conveniente.",
  },
  {
    category: "temporada",
    question: "Quais apartamentos têm ar-condicionado e quais têm ventilador?",
    answer:
      "Os Apartamentos 01 e 06 contam com ar-condicionado. O Apartamento 12 possui ventilador de teto e o Apartamento 05 possui ventilador. Todas as unidades ficam bem claras na vitrine acima para você escolher a opção ideal antes de reservar.",
  },
  {
    category: "temporada",
    question: "A cozinha permite cozinhar de verdade?",
    answer:
      "Sim. Não é apenas frigobar: todos os apartamentos têm cozinha equipada com geladeira com freezer, fogão com forno, micro-ondas, filtro de água e utensílios para preparar suas refeições com conforto.",
  },
  {
    category: "temporada",
    question: "Preciso levar roupa de cama e toalhas?",
    answer:
      "Não precisa. As diárias no Airbnb incluem enxoval completo de cama e banho, preparado para a quantidade de hóspedes da reserva.",
  },
  {
    category: "temporada",
    question: "Onde estaciono o carro e o bairro é seguro?",
    answer:
      "Há estacionamento gratuito em frente ao condomínio, em rua residencial tranquila no Residencial Rio Branco, com monitoramento externo por 4 câmeras 24 horas.",
  },
  {
    category: "temporada",
    question: "Quais são as regras sobre pets, festas, 3º hóspede e descontos?",
    answer:
      "Para manter a tranquilidade do condomínio, nos apartamentos de temporada não aceitamos pets, não são permitidas festas ou eventos e é proibido fumar nas áreas internas. Os Apartamentos 01, 06 e 12 recebem até 3 hóspedes (o Apto 05 recebe até 2). Pelo Airbnb há descontos automáticos de 20% para 7+ noites e 30% para 28+ noites.",
  },
  // Aluguel Mensal (4 perguntas reais — sem prazo mínimo nem IPTU)
  {
    category: "mensal",
    question: "Preciso de fiador para alugar no mensal?",
    answer:
      "Não obrigatoriamente. Fazemos locação direta com o proprietário nas duas modalidades: com fiador ou sem fiador, alinhando a opção mais prática para o seu perfil.",
  },
  {
    category: "mensal",
    question: "O que está incluso no valor a partir de R$ 1.200/mês?",
    answer:
      "O valor refere-se ao aluguel da kitnet privativa de ~25 m². Água, energia elétrica e internet são pagos à parte conforme o consumo de cada morador.",
  },
  {
    category: "mensal",
    question: "Qual é a distância real até a FAI?",
    answer:
      "Estamos a cerca de 250 metros do Campus II da FAI, no Residencial Rio Branco — cerca de 3 minutos a pé, com mercados, padarias e academias nas proximidades.",
  },
  {
    category: "mensal",
    question: "As kitnets são mobiliadas e o condomínio é seguro?",
    answer:
      "Temos opções sem mobília — que já contam com pia em inox, gabinete, armário aéreo, suporte de TV e espera para ar-condicionado — e opções mobiliadas conforme disponibilidade. O condomínio é familiar e conta com portão eletrônico com tag e 4 câmeras externas 24 horas.",
  },
];
