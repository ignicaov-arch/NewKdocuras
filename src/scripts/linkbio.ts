import { initChristmasSnow } from './christmasSnow';
import { hydrateGoogleReviews } from './googleReviewsHydrator';
import { setupLenisAndMotion } from './lenisMotion';

function bootLinkBio(): void {
  document.documentElement.classList.add('js');
  initChristmasSnow();
  setupLenisAndMotion();
  void hydrateGoogleReviews();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootLinkBio);
} else {
  bootLinkBio();
}
