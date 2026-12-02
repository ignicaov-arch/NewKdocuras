import React from 'react';
import { BUSINESS, STORE_UNITS } from '../data/business';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';
import { ChristmasCornerOrnament, ChristmasGarlandHeader } from './ChristmasDecor';

interface LinkBioBodyProps {
  children?: React.ReactNode;
}

export const LinkBioBody: React.FC<LinkBioBodyProps> = ({ children }) => {
  const wppOrder = sanitizeUrl(buildWhatsAppUrl('Olá! Vim pelo LinkBio de Natal da K-Doçuras e quero fazer um pedido.'));
  const wppNatal = sanitizeUrl(buildWhatsAppUrl('Olá! Quero reservar Sobremesas de Natal (Bombom de Uva, Red Velvet, Cones ou Pote Natalino) na K-Doçuras.'));
  const wppVitrine = sanitizeUrl(buildWhatsAppUrl('Olá! Quero saber quais tortinhas de Limão, Abacaxi e Sonho de Valsa estão na vitrine hoje.'));

  const quickLinks = [
    { title: 'Encomendar Especial de Natal', sub: 'Bombom de Uva, Red Velvet, Cones e Pote Feliz Natal', href: wppNatal, variant: 'bio-link--natal', external: true },
    { title: 'Pedir agora no WhatsApp', sub: 'Atendimento direto, vitrine do dia e delivery', href: wppOrder, variant: 'bio-link--primary', external: true },
    { title: 'Tortinhas e Bolos de Festa', sub: 'Limão R$ 17, Abacaxi, Sonho de Valsa e Morango com Creme', href: wppVitrine, variant: 'bio-link--mint', external: true },
    { title: 'Site Oficial Completo', sub: 'Conheça nossa história, catálogo e tabela de Natal', href: '/', variant: '', external: false },
    { title: 'Como chegar · Matriz Medeiros', sub: `${STORE_UNITS[0].street} · ${STORE_UNITS[0].hoursSummary}`, href: sanitizeUrl(STORE_UNITS[0].mapsUrl), variant: '', external: true },
    { title: 'Como chegar · Filial Bambuí', sub: `${STORE_UNITS[1].street} · Centro, Bambuí/MG`, href: sanitizeUrl(STORE_UNITS[1].mapsUrl), variant: '', external: true },
    { title: `Instagram ${BUSINESS.instagramHandle}`, sub: 'Acompanhe as criações diárias por Nazaré Silva Peixoto', href: sanitizeUrl(BUSINESS.instagramUrl), variant: '', external: true }
  ];

  return (
    <>
      <ChristmasCornerOrnament side="esq" />
      <ChristmasCornerOrnament side="dir" />
      <section className="bio-head">
        <ChristmasGarlandHeader />
        {children}
        <p className="bio-slogan">{BUSINESS.slogan}</p>
        <p className="bio-meta">
          Confeitaria artesanal desde {BUSINESS.foundedYear} por {BUSINESS.founder}. Sobremesas de Natal, tortinhas e bolos com entrega e retirada.
        </p>
        <div className="bio-pill-row">
          <span className="bio-pill">Nota 5,0★ no Google</span>
          <span className="bio-pill">Medeiros · Matriz</span>
          <span className="bio-pill">Bambuí · Filial</span>
        </div>
      </section>

      <nav className="bio-links" aria-label="Links principais K-Doçuras">
        {quickLinks.map((item) => (
          <a
            key={item.title}
            className={`bio-link ${item.variant}`}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener' : undefined}
            style={{
              color: item.variant === 'bio-link--primary' || item.variant === 'bio-link--natal' ? '#fffdf9' : '#2d1b12',
              textDecoration: 'none'
            }}
          >
            <div className="bio-link__text">
              <span className="bio-link__title">{item.title}</span>
              <span className="bio-link__sub">{item.sub}</span>
            </div>
            <span className="bio-link__icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
                <path d="M7 17 17 7" />
                <path d="M9 7h8v8" />
              </svg>
            </span>
          </a>
        ))}
      </nav>

      <div className="bio-showcase">
        <figure className="bio-shot">
          <img src="/img/doces-800.webp" width={800} height={1000} loading="eager" decoding="sync" alt="Sobremesas de Natal na caixa acrílica da K-Doçuras" />
          <figcaption>Sobremesas de Natal</figcaption>
        </figure>
        <figure className="bio-shot">
          <img src="/img/cones-natal-800.webp" width={800} height={1000} loading="eager" decoding="sync" alt="Cones recheados de Natal da K-Doçuras" />
          <figcaption>Cones Natalinos</figcaption>
        </figure>
        <figure className="bio-shot">
          <img src="/img/tortas-800.webp" width={800} height={600} loading="eager" decoding="sync" alt="Tortinha de Limão com raspas de chocolate branco" />
          <figcaption>Tortinha de Limão</figcaption>
        </figure>
        <figure className="bio-shot">
          <img src="/img/abacaxi-800.webp" width={800} height={600} loading="eager" decoding="sync" alt="Tortinha de Abacaxi cremosa da K-Doçuras" />
          <figcaption>Tortinha de Abacaxi</figcaption>
        </figure>
      </div>
    </>
  );
};
