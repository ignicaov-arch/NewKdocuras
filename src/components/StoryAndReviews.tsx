import React from 'react';
import { BUSINESS } from '../data/business';
import { selectLatestFiveStars, splitReviewsForDualMarquee } from '../domain/reviews';
import reviewsData from '../../public/data/google-reviews.json';

const HIGHLIGHTS = [
  'Vitrine refrigerada todos os dias',
  'Atendimento on-line e delivery',
  'Bolo de morango com creme',
  'Latas com laço de cetim dourado',
  'Matriz no Centro de Medeiros',
  'Filial no Centro de Bambuí'
];

export const StoryContent: React.FC = () => (
  <>
    <div className="wrap espaco">
      <div className="espaco__texto">
        <p className="etiqueta"><i></i>Nossa história</p>
        <h2 className="titulo-l">
          De Medeiros para Bambuí,
          <br />
          <em>com o mesmo carinho.</em>
        </h2>
        <p>
          Fundada em {BUSINESS.foundedYear} por {BUSINESS.founder}, a {BUSINESS.fullTitle} nasceu do cuidado com receitas artesanais de massa macia, recheios equilibrados e atendimento próximo, tanto na loja quanto no pedido on-line.
        </p>
        <ul className="comodidades">
          {HIGHLIGHTS.map((item) => (
            <li key={item}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" aria-hidden="true">
                <path d="M4 12.5 9.5 18 20 6" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <figure className="espaco__foto revela">
        <img
          src="/img/loja-800.webp"
          srcSet="/img/loja-800.webp 800w, /img/loja.webp 1200w"
          sizes="(max-width: 860px) 92vw, 44vw"
          width={1200}
          height={1600}
          loading="eager"
          decoding="async"
          alt="Interior da K-Doçuras Confeitaria com vitrine refrigerada de bolos, tortinhas, potes de pudim e latas de presente"
        />
        <figcaption className="espaco__selo">
          <span>Vitrine K-Doçuras</span>
          Tortinhas frescas, pudins e encomendas retiradas todos os dias
        </figcaption>
      </figure>
    </div>
    <div className="wrap">
      <ul className="numeros">
        <li><strong><span className="conta" data-ate="2013">2013</span></strong><span>ano de fundação em Medeiros</span></li>
        <li><strong><span className="conta" data-ate="2">2</span></strong><span>unidades em Minas Gerais</span></li>
        <li><strong><span className="conta" data-ate="5.0" data-decimais="1">5,0</span><small>★</small></strong><span>nota máxima no Google Maps</span></li>
        <li><strong><span className="conta" data-ate="3116">3116</span><small>+</small></strong><span>criações no @k_docuras_</span></li>
      </ul>
    </div>
  </>
);

interface ReviewsMarkupProps {
  layout: 'dual' | 'single';
  title?: string;
}

export const ReviewsMarkup: React.FC<ReviewsMarkupProps> = ({
  layout,
  title = 'Quem prova recomenda no Google.'
}) => {
  const isSingle = layout === 'single';
  const fiveStars = selectLatestFiveStars(reviewsData.reviews || [], 20);
  const { row1, row2 } = splitReviewsForDualMarquee(fiveStars);

  const buildLoopList = (items: typeof fiveStars) => {
    if (!items.length) return [];
    const minCount = Math.max(items.length, 6);
    const half: typeof fiveStars = [];
    while (half.length < minCount) half.push(...items);
    return [...half, ...half];
  };

  const row1Loop = buildLoopList(isSingle ? fiveStars : row1);
  const row2Loop = isSingle ? [] : buildLoopList(row2);

  return (
    <>
      <div className={isSingle ? '' : 'wrap'}>
        <div className={isSingle ? 'bio-reviews__head' : 'cabeca cabeca--centro'}>
          <p className="etiqueta"><i></i>Avaliações verificadas</p>
          {isSingle ? <h2 className="bio-reviews__title">{title}</h2> : <h2 className="titulo-l">{title}</h2>}
          <p className="gmn-badge" data-reviews-badge>
            Google Maps · {BUSINESS.googleRating.toFixed(1)}★ ({BUSINESS.googleReviewCount} avaliações 5★)
          </p>
        </div>
      </div>

      <div className={isSingle ? 'marquee-single' : 'testimonials-marquee-container'}>
        <div className="marquee-row marquee-rtl">
          <div className="marquee-track" data-reviews-row="1">
            {row1Loop.map((rev, idx) => (
              <article
                key={`${rev.reviewId}-r1-${idx}`}
                className={isSingle ? 'review-card review-card--compact' : 'review-card'}
                data-author={rev.authorName}
                data-time={rev.relativeTime}
                data-full-text={rev.text}
                aria-hidden={idx >= row1Loop.length / 2 ? 'true' : undefined}
              >
                <div className="gmaps-card-top">
                  <div className="gmaps-author-wrap">
                    <span className="gmaps-avatar-fallback" style={{ backgroundColor: '#2d1b12' }}>
                      {rev.authorName.trim().charAt(0).toUpperCase()}
                    </span>
                    <div className="gmaps-author-meta">
                      <span className="gmaps-author-name">{rev.authorName}</span>
                      <span className="gmaps-author-sub">{rev.guideBadge || 'Avaliação no Google Maps'}</span>
                    </div>
                  </div>
                </div>
                <div className="gmaps-rating-row">
                  <span className="gmaps-stars" aria-label="5 estrelas">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04" className="shrink-0" aria-hidden="true">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </span>
                  <span className="gmaps-time">{rev.relativeTime}</span>
                </div>
                <p className="gmaps-text">{rev.text}</p>
              </article>
            ))}
          </div>
        </div>

        {!isSingle && (
          <div className="marquee-row marquee-ltr">
            <div className="marquee-track" data-reviews-row="2">
              {row2Loop.map((rev, idx) => (
                <article
                  key={`${rev.reviewId}-r2-${idx}`}
                  className="review-card"
                  data-author={rev.authorName}
                  data-time={rev.relativeTime}
                  data-full-text={rev.text}
                  aria-hidden={idx >= row2Loop.length / 2 ? 'true' : undefined}
                >
                  <div className="gmaps-card-top">
                    <div className="gmaps-author-wrap">
                      <span className="gmaps-avatar-fallback" style={{ backgroundColor: '#1b5a46' }}>
                        {rev.authorName.trim().charAt(0).toUpperCase()}
                      </span>
                      <div className="gmaps-author-meta">
                        <span className="gmaps-author-name">{rev.authorName}</span>
                        <span className="gmaps-author-sub">{rev.guideBadge || 'Avaliação no Google Maps'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="gmaps-rating-row">
                    <span className="gmaps-stars" aria-label="5 estrelas">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#FBBC04" className="shrink-0" aria-hidden="true">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </span>
                    <span className="gmaps-time">{rev.relativeTime}</span>
                  </div>
                  <p className="gmaps-text">{rev.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
