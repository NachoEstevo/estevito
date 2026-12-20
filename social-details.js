(() => {
  let data, activity, active;
  const en = () => document.documentElement.lang === 'en';
  const locale = () => en() ? 'en-US' : 'es-AR';
  const usd = value => new Intl.NumberFormat(locale(), {
    style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 2,
  }).format(value);
  const platforms = {
    linkedin: 'LinkedIn', x: 'X', github: 'GitHub', tokscale: 'Tokscale',
    pexels: 'Pexels', unsplash: 'Unsplash',
  };
  // All-time account dashboards, 2026-12-20. Pexels rounds both metrics.
  const photography = {
    pexels: { photos: 263, views: 4_000_000, downloads: 12_300, images: ['36940515', '33259732', '36920213'] },
    unsplash: { photos: 238, views: 2277067, downloads: 19727, images: ['ameyoko', '36889413', 'blossoms'] },
  };
  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function photo(src, className) {
    const img = element('img', className);
    img.alt = '';
    img.decoding = 'async';
    img.src = './assets/' + src + '.webp';
    return img;
  }
  function metric(value, label) {
    const item = element('span', 'social-metric');
    item.append(element('strong', '', value), element('small', '', label));
    return item;
  }

  function renderPhotography(card, kind) {
    const stats = photography[kind];
    const strip = element('span', 'social-film');
    for (const id of stats.images) strip.append(photo('social/' + id, ''));
    const row = element('span', 'social-totals');
    const number = new Intl.NumberFormat(locale());
    const rounded = kind === 'pexels';
    row.append(
      metric(rounded ? number.format(stats.views / 1e6) + (en() ? 'M' : ' M') : number.format(stats.views), en() ? 'Views' : 'Vistas'),
      metric(rounded ? number.format(stats.downloads / 1e3) + (en() ? 'K' : ' mil') : number.format(stats.downloads), en() ? 'Downloads' : 'Descargas'),
      metric(stats.photos, en() ? 'Photos' : 'Fotos')
    );
    card.append(strip, row);
    if (!rounded) card.append(element('small', 'social-rank', en()
      ? 'Top 10% of Unsplash contributors' : 'Top 10% de fotógrafos en Unsplash'));
  }

  function renderActivity(card, kind) {
    const github = kind === 'github';
    const source = activity?.[kind];
    if (source?.status !== 'ready') return;
    const number = new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 });
    card.append(github
      ? metric(number.format(source.total), en() ? 'Contributions in the last year' : 'Contribuciones en el último año')
      : metric(number.format(source.lifetimeTotal / 1e9), en() ? 'Billion tokens in total' : 'Mil millones de tokens en total'));
    const grid = element('span', 'social-card-calendar');
    grid.setAttribute('role', 'img');
    grid.setAttribute('aria-label', en() ? 'Last 20 weeks' : 'Últimas 20 semanas');
    const start = Math.max(0, (Math.ceil(source.days.length / 7) - 20) * 7);
    for (const day of source.days.slice(start)) {
      const cell = document.createElement('span');
      cell.dataset.level = day.level;
      grid.append(cell);
    }
    card.append(grid);
    if (!data) return;
    if (github) {
      for (const commit of data.commits.slice(0, 3)) {
        const link = element('a', 'social-commit');
        link.href = commit.url;
        link.append(element('small', '', commit.sha.slice(0, 7)), element('span', '', commit.message));
        link.title = commit.repo + ' · ' + commit.message;
        card.append(link);
      }
    } else {
      const cost = element('span', 'social-cost');
      cost.append(en() ? 'Reported cost' : 'Costo reportado', element('strong', '', usd(data.costUSD)));
      card.append(cost);
    }
  }

  function renderCard({ card, kind, link }) {
    const platform = platforms[kind];
    const profile = kind === 'x' || kind === 'linkedin';
    const avatar = profile ? 'social/' + kind + '-avatar'
      : photography[kind] ? 'social/photography-avatar' : 'avatar';
    const header = element('a', 'social-card-header');
    header.href = kind === 'tokscale' ? 'https://tokscale.ai/u/NachoEstevo' : link.href;
    header.target = link.target;
    header.rel = link.rel;
    const identity = element('span', '');
    const handle = kind === 'linkedin' ? 'Ignacio Estevo' : kind === 'x'
      ? '@Nachoestevo' : photography[kind] ? '@nachoestevo' : '@NachoEstevo';
    identity.append(element('strong', '', platform), element('small', '', handle));
    header.append(photo(avatar, 'social-avatar'), identity);
    card.replaceChildren(header);
    if (profile) {
      const copy = kind === 'x' ? 'a bit of everything' : en()
        ? 'Software engineer · Co-founder of Acelera and Rely.'
        : 'Ingeniero de software · Cofundador de Acelera y Rely.';
      card.prepend(photo('social/' + kind + '-banner', 'social-cover'));
      card.append(element('span', 'social-bio', copy));
    } else if (photography[kind]) renderPhotography(card, kind);
    else renderActivity(card, kind);
  }

  function position() {
    if (!active) return;
    const { wrap, panel, card } = active;
    const rect = wrap.getBoundingClientRect();
    const width = panel.offsetWidth;
    const center = rect.left + rect.width / 2;
    const left = Math.max(8, Math.min(center - width / 2, document.documentElement.clientWidth - width - 8));
    const below = innerHeight - rect.bottom;
    const above = rect.top > below;
    panel.dataset.side = above ? 'above' : 'below';
    panel.style.left = left + 'px';
    panel.style.setProperty('--dock-x', center - left + 'px');
    card.style.maxHeight = Math.max(0, (above ? rect.top : below) - 18) + 'px';
    panel.style.top = (above ? rect.top - panel.offsetHeight : rect.bottom) + 'px';
  }
  function closeCard() {
    if (!active) return;
    active.panel.inert = true;
    active.wrap.removeAttribute('data-open');
    active = null;
  }
  function popover(link, kind) {
    const wrap = element('span', 'social-detail-wrap');
    const panel = element('span', 'social-popover');
    const card = element('span', 'social-card');
    panel.dataset.kind = kind;
    panel.inert = true;
    panel.append(card);
    link.before(wrap);
    wrap.append(link, panel);
    const item = { wrap, panel, card, kind, link };
    function reveal() {
      if (active === item) return;
      closeCard();
      active = item;
      if (kind === 'github' || kind === 'tokscale') loadSocial();
      if (!card.hasChildNodes()) renderCard(item);
      position();
      panel.inert = false;
      wrap.setAttribute('data-open', '');
    }
    wrap.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch') reveal();
    });
    wrap.addEventListener('pointerleave', () => {
      if (active === item && !wrap.querySelector(':focus-visible')) closeCard();
    });
    wrap.addEventListener('focusin', e => {
      if (e.target.matches(':focus-visible')) reveal();
    });
    wrap.addEventListener('focusout', e => {
      if (active === item && !wrap.contains(e.relatedTarget)) closeCard();
    });
    return item;
  }
  const cards = [...document.querySelectorAll('[data-social]')].map(link => popover(link, link.dataset.social));
  function refreshCards(activityOnly = false) {
    for (const item of cards) {
      if (activityOnly && !['github', 'tokscale'].includes(item.kind)) continue;
      if (item !== active) item.card.replaceChildren();
      else {
        if (activityOnly) {
          // Keep the focused profile link intact while the snapshots arrive.
          while (item.card.childElementCount > 1) item.card.lastChild.remove();
          renderActivity(item.card, item.kind);
        } else renderCard(item);
        position();
      }
    }
  }
  function renderCost() {
    if (!data) return;
    const panel = document.querySelector('[data-tokscale-activity]');
    let cost = panel.querySelector('.activity-cost');
    if (!cost) {
      cost = element('p', 'activity-cost');
      panel.querySelector('.activity-heading').after(cost);
    }
    cost.textContent = usd(data.costUSD) + ' · ' +
      (en() ? 'total cost reported by Tokscale' : 'costo total reportado por Tokscale');
  }
  const tip = document.createElement('div');
  tip.className = 'activity-tooltip';
  tip.hidden = true;
  document.body.append(tip);
  document.addEventListener('pointerover', event => {
    const cell = event.target.closest('.heatmap-day[data-date]');
    if (!cell) return;
    if (cell.title) {
      cell.dataset.tooltip = cell.title;
      cell.removeAttribute('title');
    }
    let text = cell.dataset.tooltip || '';
    if (cell.closest('[data-tokscale-activity]') && data) {
      const day = data.dailyCosts.find(d => d.date === cell.dataset.date);
      if (day && Number.isFinite(day.costUSD)) text += ` · ${usd(day.costUSD)}`;
    }
    tip.textContent = text;
    tip.hidden = false;
    const r = cell.getBoundingClientRect();
    tip.style.left = `${Math.max(
      8,
      Math.min(r.left, innerWidth - tip.offsetWidth - 8)
    )}px`;
    tip.style.top = `${Math.max(8, r.top - tip.offsetHeight - 9)}px`;
  });
  document.addEventListener('pointerout', event => {
    if (event.target.closest('.heatmap-day')) tip.hidden = true;
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    tip.hidden = true;
    if (active) {
      if (active.panel.contains(document.activeElement)) active.link.focus({ preventScroll: true });
      closeCard();
      event.preventDefault();
    }
  });
  window.addEventListener('scroll', () => {
    tip.hidden = true;
    position();
  }, { passive: true });
  window.addEventListener('resize', position);
  document.addEventListener('cv:languagechange', () => {
    refreshCards();
    renderCost();
  });
  document.addEventListener('cv:activitydata', event => {
    activity = event.detail;
    refreshCards(true);
  });
  // The activity section also uses the daily cost data, independently of hover.
  let requested = false;
  function loadSocial() {
    if (requested) return;
    requested = true;
    fetch('./data/social.json', { signal: AbortSignal.timeout(6000), priority: 'low' })
      .then(r => {
        if (!r.ok) throw new Error('Unavailable');
        return r.json();
      })
      .then(value => {
        data = value;
        renderCost();
        refreshCards(true);
      })
      .catch(() => { /* The activity calendar and profile links work without costs. */ });
  }
  window.addEventListener('load', () => {
    if (window.requestIdleCallback) requestIdleCallback(loadSocial, { timeout: 3000 });
    else setTimeout(loadSocial, 1200);
  }, { once: true });
})();
