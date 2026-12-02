import { BUSINESS } from '../data/business';

export interface OrderInquiry {
  produto: string;
  unidade: string;
  data?: string;
  observacao?: string;
}

export function sanitizeUrl(raw: string): string {
  if (raw.startsWith('/') && !raw.startsWith('//')) return raw;
  if (raw.startsWith('#')) return raw;
  try {
    const parsed = new URL(raw);
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol) ? parsed.href : '#';
  } catch {
    return '#';
  }
}

export const safeHref = sanitizeUrl;

export function buildWhatsAppUrl(message?: string): string {
  const cleanMsg = (
    message || `Olá! Vim pelo site da ${BUSINESS.fullTitle} e gostaria de fazer um pedido.`
  ).trim();
  return `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(cleanMsg)}`;
}

export function buildOrderMessage(input: OrderInquiry): string {
  const produto = input.produto.trim() || 'Encomenda de Confeitaria';
  const unidade = input.unidade.trim() || 'Medeiros - MG';
  const data = (input.data || '').trim() || 'Para hoje / a combinar';
  const obs = (input.observacao || '').trim();
  const lines = [
    `Olá! Quero fazer um pedido na ${BUSINESS.fullTitle}.`,
    `Item de interesse: ${produto}`,
    `Unidade: ${unidade}`,
    `Data prevista: ${data}`
  ];
  if (obs) lines.push(`Detalhes: ${obs}`);
  return lines.join('\n');
}

export function formatCurrencyBrl(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}
