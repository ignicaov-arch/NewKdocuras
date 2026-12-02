import React from 'react';
import { BUSINESS } from '../data/business';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';
import { BrandSeal } from './BrandSeal';
import { HollySprigIcon } from './ChristmasDecor';

export const HeaderNav: React.FC = () => {
  const orderHref = sanitizeUrl(
    buildWhatsAppUrl('Olá! Vim pelo site de Natal da K-Doçuras e gostaria de fazer uma encomenda.')
  );
  const telHref = sanitizeUrl(BUSINESS.phoneHref);

  return (
    <>
      <div className="nap-bar">
        <div className="wrap nap-bar__inner">
          <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HollySprigIcon size={16} />
            <span>
              <strong>
                K-Doçuras<span className="nap-bar__detail"> Confeitaria</span>
              </strong>
              <span className="nap-bar__detail"> · Especial de Natal · R. Aladim Leite de Faria, 100</span>
              <span> · Medeiros e Bambuí/MG</span>
            </span>
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <a className="nap-bar__tel" href={telHref}>
              {BUSINESS.phoneDisplay}
            </a>
            <span className="nap-bar__hours" style={{ color: 'rgba(255,253,249,0.82)' }}>
              Seg a Sáb 08h às 19h · Dom 12h às 19h
            </span>
          </div>
        </div>
      </div>
      <div className="topo">
        <div className="topo__pilula">
          <a
            className="marca"
            href="#inicio"
            aria-label="K-Doçuras Confeitaria, voltar ao início"
            style={{ color: '#2d1b12', textDecoration: 'none' }}
          >
            <BrandSeal size={36} />
            <span>K-Doçuras</span>
          </a>
          <nav className="menu" id="menu" aria-label="Navegação principal">
            <a href="#especialidades">Especialidades</a>
            <a href="#espaco">A Loja</a>
            <a href="#depoimentos">Avaliações</a>
            <a href="#cardapio">Cardápio</a>
            <a href="#duvidas">Dúvidas</a>
            <a href="/linkbio">LinkBio</a>
          </nav>
          <a
            className="botao botao--pequeno topo__cta"
            href={orderHref}
            target="_blank"
            rel="noopener"
            style={{ color: '#2d1b12', textDecoration: 'none' }}
          >
            Encomendar
          </a>
          <button
            className="topo__abrir"
            id="abrir"
            type="button"
            aria-label="Abrir o menu"
            aria-expanded="false"
            aria-controls="menu"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </>
  );
};
