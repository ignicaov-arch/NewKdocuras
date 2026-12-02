import type { GoogleReview, GoogleReviewsPayload } from '../domain/reviews';
import { selectLatestFiveStars, splitReviewsForDualMarquee } from '../domain/reviews';
import { bindReviewsLightbox, buildReviewCard } from './reviewCardDom';

function populateTrack(track: HTMLElement, items: readonly GoogleReview[], isCompact: boolean): void {
  track.replaceChildren();
  const minPerHalf = Math.max(items.length, 6);
  const halfSet: GoogleReview[] = [];
  while (halfSet.length < minPerHalf) {
    halfSet.push(...items);
  }
  const exactHalf = halfSet.slice(0, Math.ceil(minPerHalf / items.length) * items.length);

  exactHalf.forEach((rev, i) => track.appendChild(buildReviewCard(rev, i, isCompact)));
  exactHalf.forEach((rev, i) => {
    const clone = buildReviewCard(rev, i, isCompact);
    clone.setAttribute('aria-hidden', 'true');
    clone.removeAttribute('tabindex');
    clone.dataset.clone = 'true';
    track.appendChild(clone);
  });
}

export async function hydrateGoogleReviews(): Promise<void> {
  const sections = document.querySelectorAll<HTMLElement>('[data-google-reviews]');
  if (!sections.length) return;

  let payload: GoogleReviewsPayload | null = null;
  for (const url of ['/api/google-reviews', '/data/google-reviews.json']) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        payload = (await res.json()) as GoogleReviewsPayload;
        break;
      }
    } catch {
      /* fallback to static json */
    }
  }

  sections.forEach((section) => {
    const limit = Number(section.getAttribute('data-max-reviews') || 20);
    const isSingle = section.getAttribute('data-reviews-layout') === 'single';
    const fiveStars = selectLatestFiveStars(payload?.reviews || [], limit);
    if (!payload?.verified || !fiveStars.length) {
      section.hidden = true;
      return;
    }

    const badge = section.querySelector<HTMLElement>('[data-reviews-badge]');
    if (badge && payload.rating && payload.userRatingCount) {
      badge.textContent = `Google Maps · ${Number(payload.rating).toFixed(1)}★ (${payload.userRatingCount} avaliações)`;
    }

    const row1 = section.querySelector<HTMLElement>('[data-reviews-row="1"]');
    const row2 = section.querySelector<HTMLElement>('[data-reviews-row="2"]');
    const row2Box = row2?.closest<HTMLElement>('.marquee-row');

    if (isSingle && row1) {
      if (row2Box) row2Box.hidden = true;
      populateTrack(row1, fiveStars, true);
    } else if (row1 && row2) {
      const { row1: firstHalf, row2: secondHalf } = splitReviewsForDualMarquee(fiveStars);
      populateTrack(row1, firstHalf, false);
      if (secondHalf.length > 0) {
        if (row2Box) row2Box.hidden = false;
        populateTrack(row2, secondHalf, false);
      } else if (row2Box) {
        row2Box.hidden = true;
      }
    }

    section.hidden = false;
    bindReviewsLightbox(section);
  });
}
