import React from 'react';
import { MENU_BLOCKS, ORDER_STEPS, SERVICE_COMPARISON_ROWS } from '../data/catalog';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';
import { ChristmasCornerOrnament, HollySprigIcon } from './ChristmasDecor';

export const MenuDarkContent: React.FC = () => {
  const kitHref = sanitizeUrl(
    buildWhatsAppUrl('Olá! Quero consultar disponibilidade de bolos, tortinhas ou sobremesas de Natal na K-Doçuras.')
  );

  return (
    <div className="wrap" style={{ position: 'relative' }}>
      <ChristmasCornerOrnament side="esq" />
      <ChristmasCornerOrnament side="dir" />
      <div className="cabeca cabeca--centro">
        <p className="etiqueta etiqueta--clara">
          <HollySprigIcon size={15} />
          Cardápio e Especial de Natal
        </p>
        <h2 className="titulo-l">
          Vitrine pronta hoje
          <br />
          <em>ou bolo sob medida.</em>
        </h2>
        <p className="cabeca__texto">
          Passe na loja para escolher sua tortinha e copo trufado, ou reserve pelo WhatsApp o sabor e tamanho ideais para sua comemoração.
        </p>
      </div>

      <div className="menus">
        {MENU_BLOCKS.map((block) => (
          <article key={block.num} className="menu-card revela">
            <header>
              <h3>{block.title}</h3>
              <span className="menu-card__num">{block.num}</span>
            </header>
            <p className="menu-card__preco">
              <small>{block.priceLabel}</small>
              {block.priceValue}
              <small>{block.priceSuffix}</small>
            </p>
            <ul>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="menu-card__rodape">{block.footnote}</p>
          </article>
        ))}
      </div>

      <div className="pacote revela">
        <div>
          <p className="pacote__rotulo">Atendimento direto</p>
          <p className="pacote__texto">
            Escolha entre <strong>pronta entrega</strong> na vitrine ou <strong>encomenda personalizada</strong> com retirada em Medeiros, Bambuí ou delivery.
          </p>
        </div>
        <a
          className="botao"
          href={kitHref}
          target="_blank"
          rel="noopener"
          style={{ color: '#2d1b12', textDecoration: 'none' }}
        >
          Consultar vitrine hoje
          <span className="botao__seta" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>

      <div className="tabela-wrap revela">
        <table className="tabela-geo">
          <thead>
            <tr>
              <th>Modalidade</th>
              <th>Ideal para</th>
              <th>Disponibilidade</th>
              <th>Atendimento</th>
            </tr>
          </thead>
          <tbody>
            {SERVICE_COMPARISON_ROWS.map((row) => (
              <tr key={row.modalidade}>
                <td data-label="Modalidade"><strong>{row.modalidade}</strong></td>
                <td data-label="Ideal para">{row.idealPara}</td>
                <td data-label="Disponibilidade">{row.disponibilidade}</td>
                <td data-label="Atendimento">{row.atendimento}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const OrderStepsContent: React.FC = () => (
  <div className="wrap">
    <div className="cabeca cabeca--lado">
      <div>
        <p className="etiqueta"><i></i>Como pedir</p>
        <h2 className="titulo-l">
          Quatro passos simples
          <br />
          <em>até a sua mesa.</em>
        </h2>
      </div>
      <p className="cabeca__texto">
        Atendimento humano e direto, sem burocracia, para você retirar na loja ou receber no conforto de casa.
      </p>
    </div>
    <ol className="passos">
      {ORDER_STEPS.map((step) => (
        <li key={step.num} className="passo revela">
          <span className="passo__num">{step.num}</span>
          <span className="passo__tempo">{step.badge}</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </li>
      ))}
    </ol>
  </div>
);
