import type { GoogleReview } from '../domain/reviews';

const AVATAR_COLORS = ['#2d1b12', '#1b5a46', '#7a4b2a', '#4a3228', '#336b57', '#6b4423'];
const STAR_PATH =
  'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';

export function createEl<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createSvg(tag: string, attrs: Record<string, string | number>): SVGElement {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function createStarSvg(): SVGElement {
  const svg = createSvg('svg', {
    width: 14,
    height: 14,
    viewBox: '0 0 24 24',
    fill: '#FBBC04',
    class: 'shrink-0',
    'aria-hidden': 'true'
  });
  svg.appendChild(createSvg('path', { d: STAR_PATH }));
  return svg;
}

export function buildReviewCard(rev: GoogleReview, index: number, isCompact: boolean): HTMLElement {
  const card = createEl('article', isCompact ? 'review-card review-card--compact' : 'review-card');
  card.dataset.author = rev.authorName;
  card.dataset.time = rev.relativeTime;
  card.dataset.fullText = rev.text;
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Ler avaliação de ${rev.authorName}`);

  const top = createEl('div', 'gmaps-card-top');
  const wrap = createEl('div', 'gmaps-author-wrap');

  const makeFallback = (): HTMLElement => {
    const fb = createEl(
      'span',
      'gmaps-avatar-fallback',
      (rev.authorName || 'K').trim().charAt(0).toUpperCase()
    );
    fb.style.backgroundColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
    return fb;
  };

  if (rev.authorPhoto && rev.authorPhoto.includes('lh3.googleusercontent.com')) {
    const img = createEl('img', 'gmaps-avatar');
    img.src = rev.authorPhoto;
    img.alt = `Foto de ${rev.authorName}`;
    img.width = 36;
    img.height = 36;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => img.replaceWith(makeFallback()), { once: true });
    wrap.appendChild(img);
  } else {
    wrap.appendChild(makeFallback());
  }

  const meta = createEl('div', 'gmaps-author-meta');
  meta.append(
    createEl('span', 'gmaps-author-name', rev.authorName),
    createEl('span', 'gmaps-author-sub', rev.guideBadge || 'Avaliação no Google Maps')
  );
  wrap.appendChild(meta);
  top.appendChild(wrap);

  const row = createEl('div', 'gmaps-rating-row');
  const stars = createEl('span', 'gmaps-stars');
  stars.setAttribute('aria-label', '5 estrelas');
  for (let i = 0; i < 5; i++) stars.appendChild(createStarSvg());
  row.append(stars, createEl('span', 'gmaps-time', rev.relativeTime));

  card.append(top, row, createEl('p', 'gmaps-text', rev.text));
  return card;
}

export function bindReviewsLightbox(root: ParentNode): void {
  const modal = document.getElementById('reviewLightbox');
  const modalRich = document.getElementById('reviewLightboxRich');
  if (!modal || !modalRich) return;

  const closeModal = (): void => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const openModal = (card: HTMLElement): void => {
    const tm = createEl('small', '', card.dataset.time || 'Avaliação no Google Maps');
    tm.style.color = '#5e493d';
    const txt = createEl('p', '', card.dataset.fullText || '');
    modalRich.replaceChildren(
      createEl('strong', '', card.dataset.author || 'Cliente K-Doçuras'),
      tm,
      txt
    );
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  if (!modal.dataset.bound) {
    modal.dataset.bound = 'true';
    document.getElementById('reviewLightboxClose')?.addEventListener('click', closeModal);
    document.getElementById('reviewLightboxBackdrop')?.addEventListener('click', closeModal);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  root.querySelectorAll<HTMLElement>('.review-card').forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = 'true';
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card);
      }
    });
  });
}
