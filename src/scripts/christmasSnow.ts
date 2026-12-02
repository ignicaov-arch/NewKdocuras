function svgEl(tag: string, attrs: Record<string, string | number>): SVGElement {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

function createSweetParticleSvg(kind: number): SVGElement {
  const svg = svgEl('svg', {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': 'true',
    class: 'shrink-0'
  });

  if (kind === 0) {
    // Bengala doce natalina (Candy Cane)
    svg.appendChild(
      svgEl('path', {
        d: 'M9 8a4 4 0 0 1 8 0v11',
        stroke: '#c92a35',
        'stroke-width': 3.2,
        'stroke-linecap': 'round',
        'vector-effect': 'non-scaling-stroke'
      })
    );
    svg.appendChild(
      svgEl('path', {
        d: 'M17 10l-3.5 1.2M17 14l-3.5 1.2',
        stroke: '#fffdf9',
        'stroke-width': 1.4,
        'stroke-linecap': 'round',
        'vector-effect': 'non-scaling-stroke'
      })
    );
  } else if (kind === 1) {
    // Estrela dourada de Natal
    svg.appendChild(
      svgEl('path', {
        d: 'M12 2l2.6 6.4L21 9.3l-4.8 4.4 1.3 6.5L12 17l-5.5 3.2 1.3-6.5L3 9.3l6.4-.9L12 2z',
        fill: '#e3b65c',
        stroke: '#fffdf9',
        'stroke-width': 0.8,
        'vector-effect': 'non-scaling-stroke'
      })
    );
  } else if (kind === 2) {
    // Bombom / trufa com laço menta
    svg.appendChild(svgEl('circle', { cx: 12, cy: 13, r: 5.5, fill: '#4a2819', stroke: '#edd6a6', 'stroke-width': 1.2, 'vector-effect': 'non-scaling-stroke' }));
    svg.appendChild(svgEl('circle', { cx: 12, cy: 7, r: 2.1, fill: '#a8d8c6' }));
  } else {
    // Floco cristalino
    svg.appendChild(
      svgEl('path', {
        d: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9',
        stroke: '#ffffff',
        'stroke-width': 1.6,
        'stroke-linecap': 'round',
        'vector-effect': 'non-scaling-stroke'
      })
    );
  }
  return svg;
}

export function initChristmasSnow(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById('natalNeveLayer')) return;

  const layer = document.createElement('div');
  layer.id = 'natalNeveLayer';
  layer.className = 'natal-neve';
  layer.setAttribute('aria-hidden', 'true');

  const isMobile = window.innerWidth < 640;
  const total = isMobile ? 22 : 34;

  for (let i = 0; i < total; i++) {
    const item = document.createElement('i');
    const isSweet = i % 3 === 0;
    const size = 4 + (i % 5) * 1.4;
    const x = ((i * 29) % 98) + 1;
    const dur = 11 + (i % 7) * 1.9;
    const delay = -((i * 1.7) % 16);
    const drift = ((i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 14));
    const rot = (i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 90);

    item.className = isSweet ? 'natal-floco natal-floco--doce' : 'natal-floco natal-floco--neve';
    item.style.setProperty('--x', `${x}%`);
    item.style.setProperty('--s', `${size.toFixed(1)}px`);
    item.style.setProperty('--d', `${dur.toFixed(1)}s`);
    item.style.setProperty('--atraso', `${delay.toFixed(1)}s`);
    item.style.setProperty('--deriva', `${drift}px`);
    item.style.setProperty('--giro', `${rot}deg`);
    item.style.setProperty('--o', isSweet ? '0.88' : '0.72');

    if (isSweet) {
      item.appendChild(createSweetParticleSvg(i % 4));
    }
    layer.appendChild(item);
  }

  document.body.appendChild(layer);
}
