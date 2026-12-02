import React from 'react';
import { BUSINESS, STORE_UNITS } from '../data/business';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';
import { HollySprigIcon } from './ChristmasDecor';

export const FooterContent: React.FC = () => {
  const wppHref = sanitizeUrl(
    buildWhatsAppUrl('Olá! Vim pelo site da K-Doçuras Confeitaria e quero fazer um pedido de Natal.')
  );
  const igHref = sanitizeUrl(BUSINESS.instagramUrl);
  const telHref = sanitizeUrl(BUSINESS.phoneHref);

  return (
    <div className="rodape">
      <div className="wrap rodape__topo">
        <div>
          <p className="rodape__frase">
            <em>{BUSINESS.slogan}.</em>
            <br />
            Feliz Natal da {BUSINESS.fullTitle}.
          </p>
          <address className="rodape__nap">
            <strong>{BUSINESS.legalName}</strong> · CNPJ {BUSINESS.cnpj}
            <br />
            {STORE_UNITS[0].label}: {STORE_UNITS[0].street} · {STORE_UNITS[0].neighborhood}, {STORE_UNITS[0].city}/{STORE_UNITS[0].state} · CEP {STORE_UNITS[0].postalCode}
            <br />
            {STORE_UNITS[1].label}: {STORE_UNITS[1].street} · {STORE_UNITS[1].neighborhood}, {STORE_UNITS[1].city}/{STORE_UNITS[1].state} · CEP {STORE_UNITS[1].postalCode}
            <br />
            Telefone / WhatsApp: <a href={telHref}>{BUSINESS.phoneDisplay}</a> · {STORE_UNITS[0].hoursSummary}
          </address>
        </div>
        <nav className="rodape__links" aria-label="Links do rodapé">
          <a href="#especialidades">Especialidades</a>
          <a href="#espaco">A Loja</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#duvidas">Dúvidas</a>
          <a href="/linkbio">LinkBio</a>
          <a href="/politica-de-privacidade">Privacidade</a>
          <a href={igHref} target="_blank" rel="noopener">Instagram</a>
          <a href={wppHref} target="_blank" rel="noopener">WhatsApp</a>
        </nav>
      </div>
      <p className="rodape__marca" aria-hidden="true">K-Doçuras<span>.</span></p>
      <div className="wrap rodape__base">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <HollySprigIcon size={15} />
          © {new Date().getFullYear()} {BUSINESS.fullTitle} · Por {BUSINESS.founder} ({BUSINESS.founderHandle})
        </span>
        <a href="/politica-de-privacidade" style={{ color: '#bfe8d9' }}>Política de Privacidade e LGPD</a>
      </div>
    </div>
  );
};

export const WhatsAppFloatWidget: React.FC = () => {
  const wppUrl = sanitizeUrl(
    buildWhatsAppUrl('Olá! Vim pelo site da K-Doçuras Confeitaria e gostaria de fazer um pedido.')
  );
  return (
    <>
      <a
        className="zap-flutuante"
        href={wppUrl}
        target="_blank"
        rel="noopener"
        aria-label="Falar no WhatsApp com a K-Doçuras Confeitaria"
        style={{ color: '#ffffff', textDecoration: 'none' }}
      >
        <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" className="shrink-0" aria-hidden="true">
          <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7a.6.6 0 0 0 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8 1 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.4Z" />
        </svg>
      </a>

      <div className="review-lightbox" id="reviewLightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Avaliação completa" data-lenis-prevent>
        <div className="review-lightbox__backdrop" id="reviewLightboxBackdrop"></div>
        <div className="review-lightbox__panel">
          <button className="review-lightbox__close" id="reviewLightboxClose" type="button" aria-label="Fechar avaliação">×</button>
          <div className="review-lightbox__rich" id="reviewLightboxRich"></div>
        </div>
      </div>
    </>
  );
};
