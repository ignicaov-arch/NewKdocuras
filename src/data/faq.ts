export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Quais itens encontro pronta entrega na vitrine todos os dias?',
    answer:
      'Na vitrine refrigerada temos tortinhas individuais (como Limão a R$ 17,00, Sonho de Valsa a R$ 18,00 e Abacaxi), Copo Brownie Trufado (R$ 19,00), bolo no pote, brownies embalados, pudim e fatias conforme a produção do dia.',
    defaultOpen: true
  },
  {
    question: 'Qual é o sabor de bolo mais pedido para comemorações?',
    answer:
      'O bolo de morango com creme é o favorito nas avaliações dos nossos clientes, destacado pela massa leve e dulçor equilibrado. O tamanho mini atende muito bem reuniões de cerca de 12 pessoas.'
  },
  {
    question: 'Vocês fazem delivery além da retirada presencial?',
    answer:
      'Sim. Além da retirada na Matriz em Medeiros (R. Aladim Leite de Faria, 100) e na Filial em Bambuí (R. Padre José Tibúrcio, 262), atendemos pedidos on-line pelo WhatsApp com opção de delivery.'
  },
  {
    question: 'Com quanto tempo devo encomendar um bolo personalizado?',
    answer:
      'Para bolos decorados em chantilly floral, temas infantis ou estilo vintage coquette, recomendamos enviar a data e o tema pelo WhatsApp com antecedência para garantirmos disponibilidade na agenda.'
  },
  {
    question: 'Vocês montam opções para presente e datas comemorativas?',
    answer:
      'Sim. Trabalhamos com latas cilíndricas finalizadas com laço de cetim dourado, sobremesas na caixa acrílica e cardápios sazonais especiais para Natal e datas festivas.'
  }
];
