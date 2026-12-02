import { describe, expect, it } from 'vitest';
import { BUSINESS, MARQUEE_ITEMS, STORE_UNITS } from '../src/data/business';
import { BENTO_CATEGORIES, MENU_BLOCKS, ORDER_STEPS, SERVICE_COMPARISON_ROWS } from '../src/data/catalog';
import { FAQ_ITEMS } from '../src/data/faq';
import { selectLatestFiveStars, splitReviewsForDualMarquee } from '../src/domain/reviews';
import { buildHomeSchemaGraph, buildPageSchemaGraph, safeJsonLd } from '../src/domain/seoSchema';
import { buildOrderMessage, buildWhatsAppUrl, formatCurrencyBrl, safeHref } from '../src/domain/whatsapp';

describe('Dados canônicos K-Doçuras', () => {
  it('mantém paridade de NAP e unidades reais de Medeiros e Bambuí', () => {
    expect(BUSINESS.foundedYear).toBe(2013);
    expect(BUSINESS.whatsappDigits).toBe('5537988369857');
    expect(STORE_UNITS).toHaveLength(2);
    expect(STORE_UNITS[0].city).toBe('Medeiros');
    expect(STORE_UNITS[1].city).toBe('Bambuí');
    expect(MARQUEE_ITEMS.length).toBeGreaterThanOrEqual(4);
    expect(BENTO_CATEGORIES).toHaveLength(4);
    expect(MENU_BLOCKS).toHaveLength(3);
    expect(ORDER_STEPS).toHaveLength(4);
    expect(SERVICE_COMPARISON_ROWS).toHaveLength(3);
    expect(FAQ_ITEMS.length).toBeGreaterThanOrEqual(4);
  });
});

describe('Domínio WhatsApp', () => {
  it('gera URL wa.me segura com mensagem padrão e customizada', () => {
    const def = buildWhatsAppUrl();
    expect(def).toContain('https://wa.me/5537988369857?text=');
    const custom = buildWhatsAppUrl('  Quero bolo de morango  ');
    expect(custom).toContain(encodeURIComponent('Quero bolo de morango'));
  });

  it('formata pedido completo com e sem observação', () => {
    const msg = buildOrderMessage({
      produto: 'Tortinha de Limão',
      unidade: 'Medeiros',
      data: 'Hoje 16h',
      observacao: 'Sem lactose'
    });
    expect(msg).toContain('Tortinha de Limão');
    expect(msg).toContain('Medeiros');
    expect(msg).toContain('Hoje 16h');
    expect(msg).toContain('Sem lactose');

    const fallback = buildOrderMessage({ produto: '', unidade: '' });
    expect(fallback).toContain('Encomenda de Confeitaria');
    expect(fallback).toContain('Para hoje / a combinar');
  });

  it('formata moeda em BRL e valida protocolos seguros no safeHref', () => {
    expect(formatCurrencyBrl(17)).toMatch(/R\$\s*17,00/);
    expect(safeHref('/linkbio')).toBe('/linkbio');
    expect(safeHref('#cardapio')).toBe('#cardapio');
    expect(safeHref('https://wa.me/5537988369857')).toBe('https://wa.me/5537988369857');
    expect(safeHref('javascript:alert(1)')).toBe('#');
    expect(safeHref('//evil.example')).toBe('#');
  });
});

describe('Domínio Avaliações Google 5★', () => {
  const sample = [
    { reviewId: '1', authorName: 'A', rating: 4, text: 'Bom', relativeTime: '1d', publishTime: '2026-11-26T00:00:00Z' },
    { reviewId: '2', authorName: 'B', rating: 5, text: 'Ótimo bolo', relativeTime: '2d', publishTime: '2026-11-24T00:00:00Z' },
    { reviewId: '3', authorName: 'C', rating: 5, text: 'Excelente', relativeTime: '1d', publishTime: '2026-11-25T00:00:00Z' },
    { reviewId: '4', authorName: 'D', rating: 5, text: '   ', relativeTime: '1d', publishTime: '2026-11-27T00:00:00Z' },
    { reviewId: '5', authorName: 'E', rating: 5, text: 'Maravilhoso', relativeTime: '3d', publishTime: '2026-11-20T00:00:00Z' }
  ];

  it('filtra estritamente 5★ com texto e ordena mais recentes primeiro', () => {
    const res = selectLatestFiveStars(sample, 20);
    expect(res.map((r) => r.reviewId)).toEqual(['3', '2', '5']);
  });

  it('divide avaliações para 2 fileiras no site principal sem perder itens', () => {
    const res = selectLatestFiveStars(sample, 20);
    const dual = splitReviewsForDualMarquee(res);
    expect(dual.row1).toHaveLength(2);
    expect(dual.row2).toHaveLength(1);
    const single = splitReviewsForDualMarquee(res.slice(0, 1));
    expect(single.row1).toHaveLength(1);
    expect(single.row2).toHaveLength(0);
  });
});

describe('Schema.org @graph', () => {
  it('gera grafo válido sem schemas depreciados e escapa <', () => {
    const graph = buildHomeSchemaGraph();
    const json = safeJsonLd({ ...graph, xss: '<script>' });
    expect(json).not.toContain('<script>');
    expect(json).toContain('\\u003cscript>');
    expect(json).toContain('"@type":["Bakery","LocalBusiness"]');
    expect(json).toContain('"@type":"FAQPage"');
    expect(json).toContain('"ratingValue":"5.0"');

    const pageGraph = buildPageSchemaGraph('/linkbio', 'LinkBio K-Doçuras');
    expect(JSON.stringify(pageGraph)).toContain('"@type":"BreadcrumbList"');
  });
});
