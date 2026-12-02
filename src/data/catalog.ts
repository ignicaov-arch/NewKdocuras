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
    description: 'Massa macia, recheios equilibrados e acabamento artesanal em chantilly, flores ou temas infantis.',
    imageBase: 'bolos',
    imageAlt: 'Bolo artesanal branco com morangos frescos e rosas delicadas em chantilly',
    width: 1600,
    height: 1000,
    sizes: '(max-width: 860px) 92vw, 58vw',
    whatsappMsg: 'Olá! Gostaria de encomendar um bolo de festa da K-Doçuras.'
  },
  {
    id: 'tortas',
    slotClass: 'festa--b',
    tag: 'a partir de R$ 17,00',
    title: 'Tortas e Tortinhas',
    description: 'Limão, Sonho de Valsa, abacaxi e tortas decoradas com chocolate branco e frutas frescas.',
    imageBase: 'tortas',
    imageAlt: 'Torta gourmet decorada com chocolate branco e frutas frescas ao lado de tortinha de limão',
    width: 1200,
    height: 1600,
    sizes: '(max-width: 860px) 92vw, 40vw',
    whatsappMsg: 'Olá! Quero saber quais tortas e tortinhas estão disponíveis hoje na K-Doçuras.'
  },
  {
    id: 'doces',
    slotClass: 'festa--c',
    tag: 'copos, potes & latas',
    title: 'Copos e Presentes',
    description: 'Copo Brownie Trufado, bolo no pote, brownies embalados e latas com laço de cetim dourado.',
    imageBase: 'doces',
    imageAlt: 'Copo brownie trufado em camadas ao lado de lata presenteável com laço dourado',
    width: 1200,
    height: 1600,
    sizes: '(max-width: 860px) 92vw, 40vw',
    whatsappMsg: 'Olá! Quero pedir copos brownie trufado ou latas de presente da K-Doçuras.'
  },
  {
    id: 'caseiros',
    slotClass: 'festa--d',
    tag: 'brigadeiro & bicolor',
    title: 'Bolos Caseiros',
    description: 'Sabor de receita da casa com cobertura cremosa de chocolate ao leite ou dupla cobertura bicolor.',
    imageBase: 'caseiros',
    imageAlt: 'Bolo caseiro vulcão com calda cremosa bicolor de chocolate ao leite e brigadeiro branco',
    width: 1600,
    height: 1000,
    sizes: '(max-width: 860px) 92vw, 58vw',
    whatsappMsg: 'Olá! Quero encomendar um bolo caseiro ou vulcão da K-Doçuras.'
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
      'Tortinha de Limão (R$ 17,00)',
      'Tortinha Sonho de Valsa (R$ 18,00)',
      'Tortinha de Abacaxi fresca',
      'Copo Brownie Trufado (R$ 19,00)',
      'Bolo no Pote artesanal',
      'Brownies embalados para viagem'
    ],
    footnote: 'pronta entrega e delivery diário'
  },
  {
    num: '02',
    title: 'Bolos & Festas',
    priceLabel: 'tamanho mini até',
    priceValue: 'Sob medida',
    priceSuffix: 'para sua comemoração',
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
    title: 'Presentes & Sazonais',
    priceLabel: 'embalagens com',
    priceValue: 'Laço Dourado',
    priceSuffix: 'prontas para encantar',
    items: [
      'Lata cilíndrica presenteável K-Doçuras',
      'Sobremesa na caixa de acrílico',
      'Pudim de Leite Condensado cremoso',
      'Fatias gourmet selecionadas do dia',
      'Caixinhas de morango e doces finos',
      'Cardápio especial de Natal e datas festivas'
    ],
    footnote: 'retirada em Medeiros e Bambuí'
  }
];

export const ORDER_STEPS: readonly OrderStep[] = [
  {
    num: '01',
    badge: 'escolha rápida',
    title: 'Vitrine ou Tema',
    description: 'Veja se prefere um item pronto da vitrine ou um bolo personalizado para sua data.'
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
    idealPara: 'Tortinhas, Copo Brownie Trufado, bolo no pote e fatias',
    disponibilidade: 'Todos os dias conforme estoque da vitrine',
    atendimento: 'Retirada em loja ou delivery'
  },
  {
    modalidade: 'Bolos Sob Encomenda',
    idealPara: 'Aniversários, mini bolos (12 pessoas) e eventos',
    disponibilidade: 'Reserva antecipada de sabor e decoração',
    atendimento: 'Medeiros e Bambuí via WhatsApp'
  },
  {
    modalidade: 'Latas e Kits Presente',
    idealPara: 'Datas especiais, Natal, agradecimentos e mimos',
    disponibilidade: 'Embalagens com laço dourado e caixa acrílica',
    atendimento: 'Pronta entrega ou encomenda programada'
  }
];
