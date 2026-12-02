import React from 'react';
import { BUSINESS, STORE_UNITS } from '../data/business';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';

interface LinkBioBodyProps {
  children?: React.ReactNode;
}

export const LinkBioBody: React.FC<LinkBioBodyProps> = ({ children }) => {
  const wppOrder = sanitizeUrl(buildWhatsAppUrl('Olá! Vim pelo LinkBio da K-Doçuras e quero fazer um pedido.'));
  const wppCakes = sanitizeUrl(buildWhatsAppUrl('Olá! Gostaria de consultar sabores e valores de bolos de festa da K-Doçuras.'));
  const wppVitrine = sanitizeUrl(buildWhatsAppUrl('Olá! Quero saber quais tortinhas e copos brownie estão na vitrine hoje.'));

  const quickLinks = [
    { title: 'Pedir agora no WhatsApp', sub: 'Atendimento direto, vitrine do dia e delivery', href: wppOrder, variant: 'bio-link--primary', external: true },
    { title: 'Encomendar Bolo de Festa', sub: 'Morango com creme, chantilly floral e temas', href: wppCakes, variant: 'bio-link--mint', external: true },
    { title: 'Cardápio de Vitrine e Tortinhas', sub: 'Limão R$ 17, Sonho de Valsa R$ 18 e Copo Brownie R$ 19', href: wppVitrine, variant: '', external: true },
    { title: 'Site Oficial Completo', sub: 'Conheça nossa história, catálogo e tabela de encomendas', href: '/', variant: '', external: false },
    { title: 'Como chegar · Matriz Medeiros', sub: `${STORE_UNITS[0].street} · ${STORE_UNITS[0].hoursSummary}`, href: sanitizeUrl(STORE_UNITS[0].mapsUrl), variant: '', external: true },
    { title: 'Como chegar · Filial Bambuí', sub: `${STORE_UNITS[1].street} · Centro, Bambuí/MG`, href: sanitizeUrl(STORE_UNITS[1].mapsUrl), variant: '', external: true },
    { title: `Instagram ${BUSINESS.instagramHandle}`, sub: 'Acompanhe as criações diárias por Nazaré Silva Peixoto', href: sanitizeUrl(BUSINESS.instagramUrl), variant: '', external: true }
  ];

  return (
    <>
      <section className="bio-head">
        {children}
        <p className="bio-slogan">{BUSINESS.slogan}</p>
        <p className="bio-meta">
          Confeitaria artesanal desde {BUSINESS.foundedYear} por {BUSINESS.founder}. Bolos de festa, tortinhas gourmet e presentes com entrega e retirada.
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
            style={{ color: item.variant === 'bio-link--primary' ? '#fffdf9' : '#2d1b12', textDecoration: 'none' }}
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
          <img src="/img/bolos-800.webp" width={800} height={533} loading="lazy" decoding="async" alt="Bolo artesanal de morango com creme da K-Doçuras" />
          <figcaption>Morango com creme</figcaption>
        </figure>
        <figure className="bio-shot">
          <img src="/img/tortas-800.webp" width={800} height={1066} loading="lazy" decoding="async" alt="Torta de frutas frescas e tortinha de limão da K-Doçuras" />
          <figcaption>Tortinhas e frutas</figcaption>
        </figure>
      </div>
    </>
  );
};
