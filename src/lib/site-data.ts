export const SITE_CONFIG = {
  name: "Kitnet Adamantina",
  url: "https://kitnet.vercel.app",
  phoneDisplay: "(18) 99797-8744",
  phoneRaw: "5518997978744",
  address: "Rua Euclides Belo de Oliveira, 222 — Residencial Rio Branco, Adamantina/SP",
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
    airbnbCount: 110,
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${SITE_CONFIG.phoneRaw}&text=${encodeURIComponent(
    message
  )}`;
}

export const WHATSAPP_LINKS = {
  geral: buildWhatsAppUrl(
    "Olá, tudo bem? Gostaria de saber mais sobre as kitnets e apartamentos da Kitnet Adamantina!"
  ),
  mensal: buildWhatsAppUrl(
    "Olá! Tenho interesse em aluguel mensal na Kitnet Adamantina. Quais unidades estão disponíveis?"
  ),
  airbnb: buildWhatsAppUrl(
    "Olá! Gostaria de consultar disponibilidade e tirar dúvidas sobre diárias / curta temporada na Kitnet Adamantina."
  ),
  visita: buildWhatsAppUrl(
    "Olá! Gostaria de agendar uma visita para conhecer as kitnets em Adamantina."
  ),
} as const;

export const HIGHLIGHTS = [
  {
    id: "localizacao",
    title: "Ótima localização",
    description: "Estamos a apenas 250 metros do Campus II da FAI, em bairro residencial tranquilo.",
    icon: "map-pin",
  },
  {
    id: "descomplicado",
    title: "Aluguel descomplicado",
    description: "Negociação direta com o proprietário, com opção de locação com ou sem fiador.",
    icon: "handshake",
  },
  {
    id: "espaco",
    title: "Espaço planejado",
    description: "Ambiente funcional de 26m², ideal para uma ou duas pessoas com total privacidade.",
    icon: "home",
  },
  {
    id: "suporte",
    title: "Suporte aos moradores",
    description: "Atendimento próximo e assistência para o bem-estar de todos os residentes e hóspedes.",
    icon: "shield",
  },
] as const;

export const CONDOMINIO_FEATURES = [
  "Portão eletrônico com acesso por tag",
  "Área para veículos em frente ao local",
  "Monitoramento externo por 4 câmeras",
  "Internet rápida e Wi-Fi estável",
] as const;

export const KITNET_FEATURES = [
  "Ambiente integrado (quarto e cozinha)",
  "Jardim de inverno privativo",
  "Espaço planejado de 26m²",
  "Banheiro privativo completo",
] as const;

export const AIRBNB_SHARED_AMENITIES = [
  "Self check-in com mini-cofre de chaves",
  "Enxoval completo incluso nas diárias",
  "Wi-Fi rápido e estável",
  "Estacionamento gratuito em frente",
  "Monitoramento externo por câmeras",
  "Jardim de inverno privativo",
] as const;

export const GALLERY_PHOTOS = [
  {
    src: "/images/galeria/foto-01.webp",
    alt: "Fachada e entrada do condomínio Kitnet Adamantina",
  },
  {
    src: "/images/galeria/foto-02.webp",
    alt: "Corredor interno organizado e iluminado do condomínio",
  },
  {
    src: "/images/galeria/foto-03.webp",
    alt: "Área externa e acesso seguro das kitnets em Adamantina",
  },
  {
    src: "/images/galeria/foto-04.webp",
    alt: "Ambiente interno amplo de 26m² com boa iluminação natural",
  },
  {
    src: "/images/galeria/foto-05.webp",
    alt: "Espaço integrado de quarto e cozinha planejada na Kitnet Adamantina",
  },
  {
    src: "/images/galeria/foto-06.webp",
    alt: "Vista interna da kitnet mobiliada próxima ao Campus II da FAI",
  },
  {
    src: "/images/galeria/foto-07.webp",
    alt: "Bancada e área de cozinha equipada com armários",
  },
  {
    src: "/images/galeria/foto-08.webp",
    alt: "Jardim de inverno privativo com ventilação natural",
  },
  {
    src: "/images/galeria/foto-09.webp",
    alt: "Banheiro privativo revestido e bem iluminado",
  },
  {
    src: "/images/galeria/foto-10.webp",
    alt: "Detalhe do acabamento interno e piso das kitnets",
  },
  {
    src: "/images/galeria/foto-11.webp",
    alt: "Área de circulação e porta de acesso privativo",
  },
  {
    src: "/images/galeria/foto-12.webp",
    alt: "Vista geral do espaço funcional pronto para morar ou se hospedar",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Ótima kitnet, bem aconchegante e super tranquilo, localizada próxima da faculdade.",
    author: "Daiane",
    role: "Moradora",
  },
  {
    quote:
      "Ambiente familiar, muito organizado, opção de mobiliado, ótimo!",
    author: "Elaine",
    role: "Mãe de morador",
  },
  {
    quote:
      "O local é muito bem localizado em relação à faculdade, o locatário muito prestativo. Sem reclamações.",
    author: "Lucas",
    role: "Morador",
  },
  {
    quote:
      "Um ótimo lugar, atende muito bem para acomodação de acadêmicos. Recomendo.",
    author: "Antônio",
    role: "Pai de morador",
  },
  {
    quote:
      "Ambiente tranquilo, familiar e com segurança, muito bom.",
    author: "Sirlene",
    role: "Mãe de morador",
  },
  {
    quote: "Excelente localização, próxima à faculdade.",
    author: "Carla",
    role: "Mãe de morador",
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
  category: "mensal" | "airbnb";
}

export const FAQS: FaqItem[] = [
  // Aluguel Mensal (6 perguntas originais preservadas)
  {
    category: "mensal",
    question: "Qual o valor do aluguel mensal?",
    answer:
      "O valor varia de acordo com o tipo de kitnet, sendo eles: mobiliada ou sem mobília. Além do aluguel, água, luz e internet são pagos conforme consumo. Entre em contato pelo WhatsApp para consultar as unidades disponíveis.",
  },
  {
    category: "mensal",
    question: "Preciso ter um fiador?",
    answer:
      "Temos duas possibilidades: com fiador e sem fiador (pelo seguro fiança). Com fiador você precisa de uma pessoa para assumir responsabilidades financeiras caso o contratante não realize o pagamento. Com seguro fiança você não precisa de um fiador, pagando mensalmente uma taxa de 8% do valor do aluguel como garantia.",
  },
  {
    category: "mensal",
    question: "Quando posso me mudar?",
    answer:
      "Assim que toda a documentação necessária estiver assinada por ambas as partes, o locatário recebe as chaves e pode se mudar quando quiser.",
  },
  {
    category: "mensal",
    question: "Qual o tamanho da kitnet?",
    answer:
      "A kitnet possui um ambiente planejado com 26m², integrando quarto, cozinha, banheiro privativo e jardim de inverno.",
  },
  {
    category: "mensal",
    question: "Pode mais de uma pessoa? E pets?",
    answer:
      "No aluguel mensal, o espaço da kitnet é ideal para morar de uma a duas pessoas. Quanto aos pets na locação mensal, aceitamos animais domésticos de pequeno porte (gato e cachorro), desde que fiquem dentro da kitnet e não incomodem os moradores do condomínio. (Obs.: nos apartamentos de temporada do Airbnb não aceitamos pets.)",
  },
  {
    category: "mensal",
    question: "Tem garagem?",
    answer:
      "Possuímos espaço gratuito para veículos na frente do condomínio (com monitoramento externo por câmeras) e, para motocicletas, é possível deixar dentro do condomínio. Ambos em áreas descobertas.",
  },
  // Diárias / Temporada (Airbnb)
  {
    category: "airbnb",
    question: "Como funciona o check-in nos apartamentos do Airbnb?",
    answer:
      "Todos os nossos 4 apartamentos no Airbnb contam com self check-in prático via mini-cofre de chaves. Você recebe as instruções completas antes da chegada e pode entrar com autonomia mesmo fora do horário comercial.",
  },
  {
    category: "airbnb",
    question: "O que está incluso nas diárias de curta temporada?",
    answer:
      "As diárias incluem enxoval completo (roupa de cama e banho), cozinha equipada com geladeira, fogão, micro-ondas e cafeteira, Wi-Fi rápido, TV e estacionamento gratuito em frente. Os Apartamentos 01 e 06 contam com Ar-Condicionado, e os Apartamentos 12 e 05 contam com ventilador e tanquinho.",
  },
  {
    category: "airbnb",
    question: "Quais são as regras para hospedagem por temporada?",
    answer:
      "Para manter o ambiente tranquilo e familiar do condomínio, nos apartamentos de temporada (Airbnb) não aceitamos pets, não são permitidas festas ou eventos e é proibido fumar nas áreas internas.",
  },
  {
    category: "airbnb",
    question: "Como consultar valores ou reservar por vários dias/semanas?",
    answer:
      "Você pode ver datas livres e valores em tempo real clicando em \"Ver datas no Airbnb\" no apartamento desejado (com 20% de desconto automático para 7+ noites e 30% para 28+ noites), ou chamar direto no WhatsApp para tirar dúvidas sobre estadias mais longas.",
  },
];
