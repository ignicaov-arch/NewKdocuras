import React from 'react';
import { BUSINESS, STORE_UNITS } from '../data/business';
import { FAQ_ITEMS } from '../data/faq';
import { buildWhatsAppUrl, sanitizeUrl } from '../domain/whatsapp';
import { ChristmasCornerOrnament, HollySprigIcon } from './ChristmasDecor';

export const FaqContent: React.FC = () => {
  const faqHref = sanitizeUrl(
    buildWhatsAppUrl('Olá! Tenho uma dúvida sobre sabores ou encomendas na K-Doçuras.')
  );
  return (
    <div className="wrap faq">
      <div className="faq__cabeca">
        <p className="etiqueta"><i></i>Dúvidas frequentes</p>
        <h2 className="titulo-l">
          Tudo claro antes
          <br />
          <em>do seu pedido.</em>
        </h2>
        <p>Quer confirmar o que tem na vitrine de hoje ou reservar uma data especial? Chame no WhatsApp.</p>
        <a
          className="botao botao--escuro"
          href={faqHref}
          target="_blank"
          rel="noopener"
          style={{ color: '#fffdf9', textDecoration: 'none' }}
        >
          Tirar dúvida no WhatsApp
          <span className="botao__seta" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
      <div>
        {FAQ_ITEMS.map((item) => (
          <details key={item.question} className="pergunta" open={item.defaultOpen}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
};

export const OrderCtaContent: React.FC = () => (
  <div className="wrap">
    <div className="agendar revela" style={{ position: 'relative' }}>
      <ChristmasCornerOrnament side="esq" />
      <div className="agendar__texto">
        <p className="etiqueta etiqueta--escura">
          <HollySprigIcon size={15} />
          Encomenda de Natal e vitrine
        </p>
        <h2 className="agendar__titulo">Peça o seu doce <em>agora.</em></h2>
        <p>Selecione o que deseja e a unidade mais próxima. A mensagem abre pronta no WhatsApp da {BUSINESS.fullTitle}.</p>
      </div>
      <form className="agendar__form" id="form-encomenda" noValidate>
        <label className="campo">
          <span>O que você procura</span>
          <select className="ui-select" name="produto">
            <option>Sobremesa de Natal (Bombom de Uva / Red Velvet)</option>
            <option>Pote Feliz Natal Ganache / Cones Recheados</option>
            <option>Tortinhas da vitrine (Limão, Abacaxi, Sonho de Valsa)</option>
            <option>Bolo de festa (Morango com creme / decorado)</option>
            <option>Copo Brownie Trufado / Pudim / Latas de Presente</option>
          </select>
        </label>
        <label className="campo">
          <span>Unidade ou entrega</span>
          <select className="ui-select" name="unidade">
            <option>Matriz Medeiros - MG (Retirada ou Delivery)</option>
            <option>Filial Bambuí - MG (Retirada ou Consulta)</option>
          </select>
        </label>
        <label className="campo">
          <span>Para qual data</span>
          <input type="text" name="data" placeholder="ex.: sábado, 15h" autoComplete="off" />
        </label>
        <button className="botao botao--escuro botao--largo" type="submit">
          Enviar pedido pelo WhatsApp
          <span className="botao__seta" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </span>
        </button>
      </form>
    </div>
  </div>
);

export const UnitsContent: React.FC = () => (
  <div className="wrap endereco">
    {STORE_UNITS.map((unit) => (
      <article key={unit.id} className="endereco__card revela">
        <div>
          <p className="etiqueta"><i></i>Unidade {unit.label}</p>
          <h2 className="titulo-m">{unit.city} · <em>{unit.state}</em></h2>
          <dl className="dados">
            <div>
              <dt>Endereço</dt>
              <dd>{unit.street} · {unit.neighborhood} · CEP {unit.postalCode}</dd>
            </div>
            <div>
              <dt>Horários</dt>
              <dd>
                {unit.hoursDetailed.map((h) => (
                  <span key={h.day}><strong>{h.day}:</strong> {h.time}<br /></span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Contato</dt>
              <dd>
                <a href={sanitizeUrl(BUSINESS.phoneHref)}>{BUSINESS.phoneDisplay}</a> ·{' '}
                <a href={sanitizeUrl(BUSINESS.instagramUrl)} target="_blank" rel="noopener">{BUSINESS.instagramHandle}</a>
              </dd>
            </div>
          </dl>
        </div>
        <a
          className="botao botao--linha"
          href={sanitizeUrl(unit.mapsUrl)}
          target="_blank"
          rel="noopener"
          style={{ color: '#2d1b12', textDecoration: 'none' }}
        >
          Abrir {unit.city} no Google Maps
        </a>
      </article>
    ))}
  </div>
);
