import { buildOrderMessage, buildWhatsAppUrl } from '../domain/whatsapp';
import { initChristmasSnow } from './christmasSnow';
import { hydrateGoogleReviews } from './googleReviewsHydrator';
import { setupLenisAndMotion } from './lenisMotion';

function initMenuToggle(): void {
  const topo = document.getElementById('topo');
  const abrir = document.getElementById('abrir');
  if (!topo || !abrir) return;

  abrir.addEventListener('click', () => {
    const aberto = topo.classList.toggle('is-aberto');
    abrir.setAttribute('aria-expanded', String(aberto));
  });

  document.querySelectorAll<HTMLAnchorElement>('#menu a').forEach((link) => {
    link.addEventListener('click', () => {
      topo.classList.remove('is-aberto');
      abrir.setAttribute('aria-expanded', 'false');
    });
  });
}

function initCounters(): void {
  const counters = document.querySelectorAll<HTMLElement>('.conta');
  if (!counters.length) return;

  const animateCounter = (el: HTMLElement): void => {
    const target = Number(el.dataset.ate || 0);
    const decimals = Number(el.dataset.decimais || 0);
    const t0 = performance.now();

    const step = (now: number): void => {
      const progress = Math.min(1, (now - t0) / 1300);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = decimals > 0 ? val.toFixed(decimals).replace('.', ',') : String(Math.round(val));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll<HTMLElement>('.conta').forEach(animateCounter);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.2 }
    );
    document.querySelectorAll('.numeros').forEach((list) => io.observe(list));
  } else {
    counters.forEach(animateCounter);
  }
}

function initFaqAccordion(): void {
  const items = document.querySelectorAll<HTMLDetailsElement>('.pergunta');
  items.forEach((det) => {
    det.addEventListener('toggle', () => {
      if (det.open) {
        items.forEach((other) => {
          if (other !== det) other.open = false;
        });
      }
    });
  });
}

function initOrderForm(): void {
  const form = document.getElementById('form-encomenda') as HTMLFormElement | null;
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const message = buildOrderMessage({
      produto: String(fd.get('produto') || ''),
      unidade: String(fd.get('unidade') || ''),
      data: String(fd.get('data') || '')
    });
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener');
  });
}

function bootSite(): void {
  document.documentElement.classList.add('js');
  initChristmasSnow();
  setupLenisAndMotion();
  initMenuToggle();
  initCounters();
  initFaqAccordion();
  initOrderForm();
  void hydrateGoogleReviews();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootSite);
} else {
  bootSite();
}
