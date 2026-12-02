export interface StoreUnit {
  id: 'medeiros' | 'bambui';
  label: string;
  name: string;
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  hoursSummary: string;
  hoursDetailed: readonly { day: string; time: string }[];
  mapsUrl: string;
  lat: number;
  lng: number;
}

export const BUSINESS = {
  brandName: 'K-Doçuras',
  legalName: 'K-Doçuras Confeitaria Ltda',
  fullTitle: 'K-Doçuras Confeitaria',
  foundedYear: 2013,
  founder: 'Nazaré Silva Peixoto',
  founderHandle: '@nazaresilpeixoto',
  cnpj: '17.426.283/0001-30',
  slogan: 'Sintam este sabor e viciem',
  phoneDisplay: '(37) 98836-9857',
  phoneHref: 'tel:+5537988369857',
  whatsappDigits: '5537988369857',
  instagramHandle: '@k_docuras_',
  instagramUrl: 'https://www.instagram.com/k_docuras_/',
  siteUrl: 'https://newkdocuras.pages.dev',
  googleRating: 5.0,
  googleReviewCount: 11,
  googleMapsUrl:
    'https://www.google.com/maps/place/K-Do%C3%A7uras+Confeitaria+ltda/@-19.9980744,-46.2183422,17z/data=!3m1!4b1!4m6!3m5!1s0x94b161ae255184bb:0xa5f6498a5ec3ec0f!8m2!3d-19.9980744!4d-46.2183422',
  googleBambuiUrl: 'https://www.google.com/search?kgmid=/g/11z_xpdqcb'
} as const;

export const STORE_UNITS: readonly StoreUnit[] = [
  {
    id: 'medeiros',
    label: 'Matriz',
    name: 'K-Doçuras Confeitaria Matriz',
    street: 'R. Aladim Leite de Faria, 100',
    neighborhood: 'Centro',
    city: 'Medeiros',
    state: 'MG',
    postalCode: '38930-000',
    hoursSummary: 'Seg a Sáb 08h às 19h · Dom 12h às 19h',
    hoursDetailed: [
      { day: 'Segunda', time: '08h às 18h' },
      { day: 'Terça', time: '08h às 18h30' },
      { day: 'Quarta a Sábado', time: '08h às 19h' },
      { day: 'Domingo', time: '12h às 19h' }
    ],
    mapsUrl:
      'https://www.google.com/maps/place/K-Do%C3%A7uras+Confeitaria+ltda/@-19.9980744,-46.2183422,17z',
    lat: -19.9980744,
    lng: -46.2183422
  },
  {
    id: 'bambui',
    label: 'Filial',
    name: 'K-Doçuras Confeitaria Filial',
    street: 'R. Padre José Tibúrcio, 262',
    neighborhood: 'Centro',
    city: 'Bambuí',
    state: 'MG',
    postalCode: '38900-000',
    hoursSummary: 'Atendimento presencial e retiradas em Bambuí',
    hoursDetailed: [
      { day: 'Atendimento', time: 'Consulte horários e vitrine do dia pelo WhatsApp' }
    ],
    mapsUrl: 'https://www.google.com/search?kgmid=/g/11z_xpdqcb',
    lat: -20.00632,
    lng: -45.97681
  }
] as const;

export const MARQUEE_ITEMS: readonly { text: string; italic?: boolean }[] = [
  { text: 'Sobremesas de Natal na Caixa' },
  { text: 'Tortinhas de Limão e Abacaxi', italic: true },
  { text: 'Bombom de Uva & Red Velvet' },
  { text: 'Cones Recheados de Natal', italic: true },
  { text: 'Bolos de Morango com Creme' },
  { text: 'Pote Feliz Natal Ganache', italic: true }
];
