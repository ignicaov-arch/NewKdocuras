export interface BentoCategory {
  id: string;
  slotClass: string;
  tag: string;
  title: string;
  description: string;
  imageBase: string;
  imageAlt: string;
  width: number;
  height: number;
  sizes: string;
  whatsappMsg: string;
}

export interface MenuBlock {
  num: string;
  title: string;
  priceLabel: string;
  priceValue: string;
  priceSuffix: string;
  items: readonly string[];
  footnote: string;
}

export interface OrderStep {
  num: string;
  badge: string;
  title: string;
  description: string;
}

export const BENTO_CATEGORIES: readonly BentoCategory[] = [
  {
    id: 'bolos',
    slotClass: 'festa--a',
    tag: 'morango com creme & florais',
    title: 'Bolos de Festa',
    description: 'Massa leve, recheios equilibrados e acabamento artesanal para ceias e aniversários.',
    imageBase: 'bolos',
    imageAlt: 'Bolo artesanal branco com morangos frescos e rosetas de creme da K-Doçuras',
    width: 1600,
    height: 1066,
    sizes: '(max-width: 860px) 92vw, 58vw',
    whatsappMsg: 'Olá! Gostaria de encomendar um bolo de festa da K-Doçuras.'
  },
  {
    id: 'tortas',
    slotClass: 'festa--b',
    tag: 'limão R$ 17 · abacaxi fresca',
    title: 'Tortinhas Gourmet',
    description: 'Tortinha de Limão com raspas de chocolate branco, Abacaxi cremoso e Sonho de Valsa.',
    imageBase: 'tortas',
    imageAlt: 'Fatia real de tortinha de limão da K-Doçuras com raspas de chocolate branco e raspas de limão',
    width: 1200,
    height: 900,
    sizes: '(max-width: 860px) 92vw, 40vw',
    whatsappMsg: 'Olá! Quero pedir tortinhas de Limão, Abacaxi ou Sonho de Valsa na K-Doçuras.'
  },
  {
    id: 'doces',
    slotClass: 'festa--c',
    tag: 'edição de natal na caixa',
    title: 'Sobremesas de Natal',
    description: 'Bombom de Uva cremoso e Red Velvet com Ninho em caixas acrílicas e sacolas natalinas.',
    imageBase: 'doces',
    imageAlt: 'Sobremesas reais de Natal da K-Doçuras em caixa acrílica de Bombom de Uva e Red Velvet com árvore natalina ao fundo',
    width: 1200,
    height: 1500,
    sizes: '(max-width: 860px) 92vw, 40vw',
    whatsappMsg: 'Olá! Quero reservar as sobremesas de Natal na caixa (Bombom de Uva / Red Velvet) da K-Doçuras.'
  },
  {
    id: 'caseiros',
    slotClass: 'festa--d',
    tag: 'ganache bicolor natalino',
    title: 'Pote Feliz Natal',
    description: 'Sobremesa cremosa com cobertura marmorizada de dois chocolates no pote festivo de Natal.',
    imageBase: 'caseiros',
    imageAlt: 'Pote natalino real da K-Doçuras com cobertura marmorizada de chocolate e decoração Um Feliz Natal',
    width: 1200,
    height: 960,
    sizes: '(max-width: 860px) 92vw, 58vw',
    whatsappMsg: 'Olá! Quero encomendar o Pote Feliz Natal com ganache bicolor da K-Doçuras.'
  }
];

export const MENU_BLOCKS: readonly MenuBlock[] = [
  {
    num: '01',
    title: 'Vitrine Diária',
    priceLabel: 'a partir de',
    priceValue: 'R$ 17',
    priceSuffix: 'unidade na loja',
    items: [
      'Tortinha de Limão com chocolate branco (R$ 17)',
      'Tortinha Sonho de Valsa (R$ 18)',
      'Tortinha cremosa de Abacaxi fresca',
      'Copo Brownie Trufado (R$ 19)',
      'Bolo no Pote artesanal',
      'Pudim de Leite Condensado cremoso'
    ],
    footnote: 'pronta entrega e delivery diário'
  },
  {
    num: '02',
    title: 'Bolos & Festas',
    priceLabel: 'tamanho mini até',
    priceValue: 'Sob medida',
    priceSuffix: 'para sua ceia ou festa',
    items: [
      'Bolo Morango com Creme (o mais pedido)',
      'Chantilly texturizado com rosas florais',
      'Estilo Vintage Coquette com laços',
      'Bolos infantis temáticos personalizados',
      'Acabamento com placas de chocolate branco',
      'Bolo Vulcão bicolor ao leite e Ninho'
    ],
    footnote: 'massa leve e doce na medida certa'
  },
  {
    num: '03',
    title: 'Especial de Natal',
    priceLabel: 'encomendas com',
    priceValue: 'Clima Natalino',
    priceSuffix: 'prontas para presentear',
    items: [
      'Sobremesa Bombom de Uva na caixa acrílica',
      'Sobremesa Red Velvet com creme de Ninho',
      'Pote Feliz Natal com ganache marmorizado',
      'Cones Recheados em caixa natalina de paz',
      'Lata cilíndrica com laço de cetim dourado',
      'Sacolas de Natal exclusivas para presente'
    ],
    footnote: 'reserve para ceia em Medeiros e Bambuí'
  }
];

export const ORDER_STEPS: readonly OrderStep[] = [
  {
    num: '01',
    badge: 'escolha rápida',
    title: 'Vitrine ou Natal',
    description: 'Veja se prefere um item pronto da vitrine, bolo ou sobremesa especial de Natal.'
  },
  {
    num: '02',
    badge: 'atendimento direto',
    title: 'Pedido no WhatsApp',
    description: 'Envie sabor, tamanho ou quantidade e receba orientação rápida da equipe.'
  },
  {
    num: '03',
    badge: 'preparo artesanal',
    title: 'Produção Fresca',
    description: 'Ingredientes selecionados e equilíbrio no açúcar em cada camada.'
  },
  {
    num: '04',
    badge: '2 cidades',
    title: 'Retirada ou Delivery',
    description: 'Retire em Medeiros ou Bambuí, ou receba pelo nosso delivery.'
  }
];

export const SERVICE_COMPARISON_ROWS: readonly {
  modalidade: string;
  idealPara: string;
  disponibilidade: string;
  atendimento: string;
}[] = [
  {
    modalidade: 'Vitrine e Pronta Entrega',
    idealPara: 'Tortinhas de Limão e Abacaxi, Copo Brownie Trufado e pudim',
    disponibilidade: 'Todos os dias conforme estoque da vitrine',
    atendimento: 'Retirada em loja ou delivery'
  },
  {
    modalidade: 'Bolos Sob Encomenda',
    idealPara: 'Aniversários, mini bolos (12 pessoas), ceias e eventos',
    disponibilidade: 'Reserva antecipada de sabor e decoração',
    atendimento: 'Medeiros e Bambuí via WhatsApp'
  },
  {
    modalidade: 'Cardápio Especial de Natal',
    idealPara: 'Bombom de Uva, Red Velvet, Cones Natalinos e Pote Feliz Natal',
    disponibilidade: 'Embalagens acrílicas, cones e sacolas natalinas',
    atendimento: 'Encomenda programada para dezembro'
  }
];
