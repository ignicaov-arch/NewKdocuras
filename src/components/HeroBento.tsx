import React from 'react';
import { MARQUEE_ITEMS } from '../data/business';
import { BENTO_CATEGORIES } from '../data/catalog';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';
import { ChristmasCornerOrnament, HollySprigIcon } from './ChristmasDecor';

interface HeroSectionProps {
  children?: React.ReactNode;
}

export const HeroSectionBody: React.FC<HeroSectionProps> = ({ children }) => (
  <div className="hero__moldura">
    <ChristmasCornerOrnament side="esq" />
    <ChristmasCornerOrnament side="dir" />
    <img
      className="hero__foto"
      src="/img/hero.webp"
      srcSet="/img/hero-800.webp 800w, /img/hero.webp 1600w"
      sizes="100vw"
      width={1600}
      height={900}
      fetchPriority="high"
      loading="eager"
      alt="Bolo branco artesanal decorado com morangos frescos e rosetas de creme, acompanhado de tortinhas de limão e copos brownie na K-Doçuras Confeitaria"
    />
    <div className="hero__veu" aria-hidden="true"></div>
    <div className="hero__conteudo">{children}</div>
    <p className="hero__marca" aria-hidden="true">K-Doçuras</p>
  </div>
);

export const MarqueeBand: React.FC = () => {
  const loop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="faixa" id="faixa" aria-hidden="true">
      <div className="faixa__trilho">
        {loop.map((item, idx) => (
          <React.Fragment key={idx}>
            <span>{item.italic ? <em>{item.text}</em> : item.text}</span>
            <b>✦</b>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const BentoGridContent: React.FC = () => {
  const extraHref = sanitizeUrl(
    buildWhatsAppUrl('Olá! Quero montar uma caixa presente ou encomenda sazonal na K-Doçuras.')
  );

  return (
    <div className="wrap">
      <div className="cabeca cabeca--lado">
        <div>
          <p className="etiqueta"><i></i>Especialidades da casa</p>
          <h2 className="titulo-l">
            Sem exagero no açúcar.
            <br />
            <em>Sabor que pede bis.</em>
          </h2>
        </div>
        <p className="cabeca__texto">
          Quem procura bolo enjoativo, recheio seco ou entrega atrasada encontra aqui o oposto: massa leve, creme fresco e atenção pessoal em cada encomenda.
        </p>
      </div>
      <div className="bento">
        {BENTO_CATEGORIES.map((cat) => (
          <a
            key={cat.id}
            className={`festa ${cat.slotClass} revela`}
            href={sanitizeUrl(buildWhatsAppUrl(cat.whatsappMsg))}
            target="_blank"
            rel="noopener"
            style={{ color: '#fffdf9', textDecoration: 'none' }}
          >
            <img
              src={`/img/${cat.imageBase}-800.webp`}
              srcSet={`/img/${cat.imageBase}-800.webp 800w, /img/${cat.imageBase}.webp 1600w`}
              sizes={cat.sizes}
              width={cat.width}
              height={cat.height}
              loading="eager"
              decoding="sync"
              alt={cat.imageAlt}
            />
            <span className="festa__tag">{cat.tag}</span>
            <div className="festa__base">
              <div>
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>
              </div>
              <span className="festa__seta" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
                  <path d="M7 17 17 7" />
                  <path d="M9 7h8v8" />
                </svg>
              </span>
            </div>
          </a>
        ))}
        <div className="festa festa--extra revela" style={{ background: '#8b1e24', color: '#fffdf9' }}>
          <p className="festa__extra-num" style={{ color: '#edd6a6', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <HollySprigIcon size={24} />
            <em>Natal</em>
          </p>
          <h3 style={{ color: '#fffdf9' }}>Cones natalinos e presentes especiais.</h3>
          <p style={{ color: 'rgba(255,253,249,0.9)' }}>Cones recheados "Natal recheado de paz", tortinha de abacaxi e sacolas de Natal.</p>
          <a
            className="link-seta"
            href={extraHref}
            target="_blank"
            rel="noopener"
            style={{ color: '#edd6a6', textDecoration: 'none' }}
          >
            Reservar para o Natal
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};
