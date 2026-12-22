const SITE_CONFIG = {
  archiveUrl: 'https://ieeesbcea.com', // Update when legacy WP is moved
  email: 'admin@ieeesbcea.com',
  address: 'College of Engineering Adoor, Manakala PO, Adoor, Pathanamthitta, Kerala 691551'
};
/* Session Loading Screen */
function initLoader() {
  if (sessionStorage.getItem('sbcea_loaded')) return;
  sessionStorage.setItem('sbcea_loaded', '1');

  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = `
    <img src="./assets/logos/IEEE SB CEA Black.png" alt="IEEE SB CEA" class="loader-logo" />
    <div class="loader-bar-track"><div class="loader-bar-fill"></div></div>
    <span class="mono">IEEE SB CEA</span>
  `;
  document.body.prepend(loader);

  const dismiss = () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 380);
    }, 600);
  };

  if (document.readyState === 'complete') {
    dismiss();
  } else {
    window.addEventListener('load', dismiss, { once: true });
  }
}
function renderHeader(activePage) {
  const el = document.getElementById('site-header');
  if (!el) return;
  el.className = 'site-header';

  el.innerHTML = `
    <div class="container header-inner">
      <a href="./index.html" class="brand">
        <img src="./assets/logos/IEEE SB CEA Black.png" alt="IEEE SB CEA" class="brand-logo" />
        <span>EST. 2000</span>
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle Menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav class="nav-links" id="nav-links">
        <a href="./index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a>
        <a href="./execom.html" class="${activePage === 'execom' ? 'active' : ''}">Execom</a>
        <a href="./events.html" class="${activePage === 'events' ? 'active' : ''}">Events</a>
        <a href="./achievements.html" class="${activePage === 'achievements' ? 'active' : ''}">Achievements</a>
        <a href="./resources.html" class="${activePage === 'resources' ? 'active' : ''}">Resources</a>
        <a href="${SITE_CONFIG.archiveUrl}" target="_blank" rel="noopener">Archive ↗</a>
      </nav>
    </div>
  `;

  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.className = 'site-footer';
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>IEEE Student Branch — CEA</h4>
          <p>${SITE_CONFIG.address}</p>
          <p style="margin-top:8px;"><a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a></p>
        </div>
        <div>
          <h4>Pages</h4>
          <ul>
            <li><a href="./index.html">Home</a></li>
            <li><a href="./execom.html">Execom</a></li>
            <li><a href="./events.html">Events</a></li>
            <li><a href="./achievements.html">Achievements</a></li>
          </ul>
        </div>
        <div>
          <h4>Elsewhere</h4>
          <ul>
            <li><a href="https://www.ieee.org" target="_blank" rel="noopener">IEEE.org ↗</a></li>
            <li><a href="https://ieeekerala.org" target="_blank" rel="noopener">IEEE Kerala Section ↗</a></li>
            <li><a href="${SITE_CONFIG.archiveUrl}" target="_blank" rel="noopener">Legacy Site Archive ↗</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 IEEE Student Branch, College of Engineering Adoor</span>
        <span>Built with plain HTML / CSS / JS</span>
      </div>
    </div>
  `;
}

function mediaTag(src, alt, square = false) {
  const cls = square ? 'card-media square' : 'card-media';
  if (src) {
    return `<div class="${cls}"><img src="${src}" alt="${alt}" loading="lazy"></div>`;
  }
  return `<div class="${cls}">NO PHOTO</div>`;
}

function memberCard(m) {
  return `
    <article class="card">
      ${mediaTag(m.photo, m.name, true)}
      <div class="card-body">
        <div class="card-meta"><span>${m.role}</span></div>
        <h3 class="card-title">${m.name}</h3>
        <div class="card-links">
          ${m.email ? `<a href="mailto:${m.email}">Email</a>` : ''}
          ${m.linkedin ? `<a href="${m.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ''}
        </div>
      </div>
    </article>
  `;
}

function eventCard(e) {
  return `
    <a href="./event.html?id=${encodeURIComponent(e.id)}" class="card event-card-link">
      <div class="card-media">
        ${e.image ? `<img src="${e.image}" alt="${e.title}" loading="lazy" />` : '<span>NO IMAGE</span>'}
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>${e.society || 'IEEE SB'}</span>
          <span>${e.date || ''}</span>
        </div>
        <h3 class="card-title">${e.title}</h3>
        <p class="card-desc">${e.summary || ''}</p>
        <div class="card-links">
          <span>Read details →</span>
        </div>
      </div>
    </a>
  `;
}


function achievementCard(item) {
  return `
    <article class="card">
      ${mediaTag(item.image, item.title, false)}
      <div class="card-body">
        <div class="card-meta">
          <span>${item.category}</span>
          <span>${item.date}</span>
        </div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.description}</p>
      </div>
    </article>
  `;
}

/* Page Loaders */
async function initHome() {
  const eventsEl = document.getElementById('home-events');
  const leadersEl = document.getElementById('home-leaders');

  if (eventsEl) {
    const events = await fetch('./data/events.json').then(r => r.json());
    eventsEl.innerHTML = events.slice(0, 3).map(eventCard).join('');
  }

  if (leadersEl) {
    const idx = await fetch('./data/execom/index.json').then(r => r.json());
    const data = await fetch(`./data/execom/${idx.current}.json`).then(r => r.json());
    const featured = data.groups
      .flatMap(g => g.members)
      .filter(m => m.featuredOnHome);
    leadersEl.innerHTML = featured.map(memberCard).join('');
  }
}

async function initExecom() {
  const select = document.getElementById('term-select');
  const container = document.getElementById('execom-list');
  const idx = await fetch('./data/execom/index.json').then(r => r.json());

  select.innerHTML = idx.terms
    .map(t => `<option value="${t.id}" ${t.id === idx.current ? 'selected' : ''}>${t.label}${t.id === idx.current ? ' (Current)' : ''}</option>`)
    .join('');

async function loadTerm(termId) {
  const data = await fetch(`./data/execom/${termId}.json`).then(r => r.json());
  container.innerHTML = data.groups.map(group => `
    <h2 class="group-heading">
      ${group.logo ? `<img src="${group.logo}" alt="${group.name} logo" class="group-logo" />` : ''}
      <span>${group.name}</span>
    </h2>
    <div class="grid-4">
      ${group.members.map(memberCard).join('')}
    </div>
  `).join('');
}


  select.addEventListener('change', e => loadTerm(e.target.value));
  loadTerm(idx.current);
}

async function initEvents() {
  const termSelect = document.getElementById('events-term');
  const societySelect = document.getElementById('events-society');
  const heading = document.getElementById('events-heading');
  const container = document.getElementById('events-list');

  const events = await fetch('./data/events.json').then(r => r.json());
  const params = new URLSearchParams(window.location.search);
  const initialSociety = params.get('society') || 'ALL';

  const terms = [...new Set(events.map(e => e.term))];
  const societies = ['PES', 'CS', 'RAS', 'WIE', 'SIGHT', 'IAS-IES', 'EdSoc', 'Sensors'];

  termSelect.innerHTML = `<option value="ALL">All Terms</option>` +
    terms.map(t => `<option value="${t}">${t}</option>`).join('');

  societySelect.innerHTML = `<option value="ALL">All Chapters</option>` +
    societies.map(s => `<option value="${s}" ${s.toLowerCase() === initialSociety.toLowerCase() ? 'selected' : ''}>${s}</option>`).join('');

  function render() {
    const term = termSelect.value;
    const society = societySelect.value;

    heading.textContent = society === 'ALL' ? 'Events' : `${society} Events`;

    const filtered = events.filter(e => {
      const matchTerm = term === 'ALL' || e.term === term;
      const matchSociety = society === 'ALL' || (e.society || '').toLowerCase() === society.toLowerCase();
      return matchTerm && matchSociety;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<p class="mono" style="grid-column: 1 / -1; padding: 32px 0;">No events listed for ${society === 'ALL' ? 'this term' : society} yet.</p>`;
      return;
    }

    container.innerHTML = filtered.map(eventCard).join('');
  }

  termSelect.addEventListener('change', render);
  societySelect.addEventListener('change', () => {
    const url = new URL(window.location);
    if (societySelect.value === 'ALL') {
      url.searchParams.delete('society');
    } else {
      url.searchParams.set('society', societySelect.value);
    }
    window.history.replaceState({}, '', url);
    render();
  });

  render();
}

async function initEventDetail() {
  const container = document.getElementById('event-detail');
  if (!container) return;

  const id = new URLSearchParams(window.location.search).get('id');
  const events = await fetch('./data/events.json').then(r => r.json());
  const ev = events.find(e => e.id === id);

  if (!ev) {
    container.innerHTML = `<p class="mono" style="margin-top:24px;">Event not found.</p>`;
    return;
  }

  document.title = `${ev.title} — IEEE SB CEA`;

  const paragraphs = Array.isArray(ev.description)
    ? ev.description.map(p => `<p>${p}</p>`).join('')
    : `<p>${ev.description || ev.summary || ''}</p>`;

  const galleryHtml = ev.gallery && ev.gallery.length
    ? `
      <div class="event-gallery-wrap">
        <h2 class="group-heading">Event Gallery</h2>
        <div class="event-gallery">
          ${ev.gallery.map(src => `
            <a href="${src}" target="_blank" rel="noopener" class="gallery-item">
              <img src="${src}" alt="${ev.title}" loading="lazy" />
            </a>
          `).join('')}
        </div>
      </div>
    `
    : '';

  container.innerHTML = `
    <div class="event-detail-head">
      <div class="card-meta" style="justify-content:flex-start; gap:16px;">
        <span>${ev.society || 'IEEE SB CEA'}</span>
        <span>${ev.date || ''}</span>
        ${ev.venue ? `<span>${ev.venue}</span>` : ''}
      </div>
      <h1>${ev.title}</h1>
      ${ev.summary ? `<p class="event-lead">${ev.summary}</p>` : ''}
    </div>

    ${ev.image ? `
      <div class="event-cover">
        <img src="${ev.image}" alt="${ev.title}" />
      </div>
    ` : ''}

    <div class="event-content">
      ${paragraphs}
    </div>

    ${galleryHtml}
  `;
}


async function initAchievements() {
  const select = document.getElementById('achievements-term');
  const container = document.getElementById('achievements-list');
  const items = await fetch('./data/achievements.json').then(r => r.json());
  const terms = [...new Set(items.map(i => i.term))];

  select.innerHTML = `<option value="ALL">All Terms</option>` +
    terms.map(t => `<option value="${t}">${t}</option>`).join('');

  function render(term) {
    const filtered = term === 'ALL' ? items : items.filter(i => i.term === term);
    container.innerHTML = filtered.map(achievementCard).join('');
  }

  select.addEventListener('change', e => render(e.target.value));
  render('ALL');
}
/* Scroll Progress Bar */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

/* Scroll Reveal Observer */
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeReveals(root = document) {
  const targets = root.querySelectorAll('.section-head, .about-grid, .controls-bar, .group-heading, .card');
  targets.forEach((el, i) => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
      // Stagger cards inside the same grid
      if (el.classList.contains('card')) {
        const siblingIndex = [...el.parentElement.children].indexOf(el);
        el.style.transitionDelay = `${(siblingIndex % 4) * 60}ms`;
      }
      revealObserver.observe(el);
    }
  });
}

/* Animated Counters for About Stats */
function initCounters() {
  const stats = document.querySelectorAll('.stat-row strong');
  const counterObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.textContent.trim();
      const match = raw.match(/^(\d+)(.*)$/);
      if (!match) return;

      const target = parseInt(match[1], 10);
      const suffix = match[2] || '';
      const startVal = target > 100 ? target - 40 : 0;
      const duration = 900;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(startVal + (target - startVal) * eased);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  stats.forEach(s => counterObs.observe(s));
}

/* Re-observe dynamically injected cards (Execom, Events, Achievements) */
const domObserver = new MutationObserver(() => observeReveals());

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  observeReveals();
  initCounters();
  domObserver.observe(document.querySelector('main') || document.body, {
    childList: true,
    subtree: true
  });
});
/* Smooth Page Swap Transitions */
function initPageTransitions() {
  requestAnimationFrame(() => {
    document.body.classList.add('page-ready');
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('http') ||
      link.target === '_blank' ||
      e.metaKey || e.ctrlKey || e.shiftKey
    ) {
      return;
    }

    e.preventDefault();
    document.body.classList.remove('page-ready');
    document.body.classList.add('page-leaving');

    setTimeout(() => {
      window.location.href = href;
    }, 180);
  });

  // Handle browser Back/Forward cache cleanly
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('page-leaving');
    document.body.classList.add('page-ready');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initPageTransitions();
});

async function initChapterDetail() {
  const heroEl = document.getElementById('chapter-hero');
  const eventsEl = document.getElementById('chapter-events');
  const achEl = document.getElementById('chapter-achievements');
  const allEventsLink = document.getElementById('chapter-all-events');
  if (!heroEl) return;

  const id = new URLSearchParams(window.location.search).get('id');
  const [chapters, events, achievements] = await Promise.all([
    fetch('./data/chapters.json').then(r => r.json()),
    fetch('./data/events.json').then(r => r.json()).catch(() => []),
    fetch('./data/achievements.json').then(r => r.json()).catch(() => [])
  ]);

  const chapter = chapters.find(c => c.id.toLowerCase() === (id || '').toLowerCase());
  if (!chapter) {
    heroEl.innerHTML = `<p class="mono" style="margin-top:24px;">Chapter not found.</p>`;
    return;
  }

  document.title = `${chapter.name} — IEEE SB CEA`;
  if (allEventsLink) allEventsLink.href = `./events.html?society=${encodeURIComponent(chapter.id)}`;

  heroEl.innerHTML = `
    <div class="chapter-hero-logo">
      <img src="${chapter.logo}" alt="${chapter.name}" />
    </div>
    <div>
      <span class="mono">${chapter.id}</span>
      <h1>${chapter.name}</h1>
      <p>${chapter.description}</p>
    </div>
  `;

  const chapterEvents = events.filter(e => (e.society || '').toLowerCase() === chapter.id.toLowerCase());
  eventsEl.innerHTML = chapterEvents.length
    ? chapterEvents.map(eventCard).join('')
    : `<p class="mono" style="grid-column:1 / -1;">No events listed for ${chapter.id} yet.</p>`;

  const chapterAch = achievements.filter(a => (a.society || '').toLowerCase() === chapter.id.toLowerCase());
  achEl.innerHTML = chapterAch.length
    ? chapterAch.map(a => `
        <div class="card">
          <div class="card-body">
            <div class="card-meta">
              <span>${a.society || chapter.id}</span>
              <span>${a.date || a.year || ''}</span>
            </div>
            <h3 class="card-title">${a.title}</h3>
            <p class="card-desc">${a.description || ''}</p>
          </div>
        </div>
      `).join('')
    : `<p class="mono" style="grid-column:1 / -1;">No achievements listed for ${chapter.id} yet.</p>`;
}

async function initResources() {
  const highlightsEl = document.getElementById('resources-highlights');
  const magazinesEl = document.getElementById('resources-magazines');
  const speakersEl = document.getElementById('resources-speakers');
  if (!highlightsEl) return;

  const [resources, events, achievements] = await Promise.all([
    fetch('./data/resources.json').then(r => r.json()).catch(() => ({ magazines: [], speakers: [] })),
    fetch('./data/events.json').then(r => r.json()).catch(() => []),
    fetch('./data/achievements.json').then(r => r.json()).catch(() => [])
  ]);

  // 1. Highlights (from events + achievements marked highlight: true)
  const highlightedEvents = events.filter(e => e.highlight).map(e => ({ ...e, _type: 'event' }));
  const highlightedAch = achievements.filter(a => a.highlight).map(a => ({ ...a, _type: 'achievement' }));
  const highlights = [...highlightedEvents, ...highlightedAch].slice(0, 3);

  highlightsEl.innerHTML = highlights.length
    ? highlights.map(item => item._type === 'event'
        ? eventCard(item)
        : `
          <div class="card">
            <div class="card-body">
              <div class="card-meta">
                <span>${item.society || 'Achievement'}</span>
                <span>${item.date || item.year || ''}</span>
              </div>
              <h3 class="card-title">${item.title}</h3>
              <p class="card-desc">${item.description || ''}</p>
            </div>
          </div>
        `
      ).join('')
    : `<p class="mono" style="grid-column:1 / -1;">No highlights pinned yet.</p>`;

  // 2. Weekly Magazines
  const mags = resources.magazines || [];
  magazinesEl.innerHTML = mags.length
    ? mags.map(m => `
        <a href="${m.url}" target="_blank" rel="noopener" class="card">
          <div class="card-media">
            ${m.cover ? `<img src="${m.cover}" alt="${m.title}" loading="lazy" />` : '<span>MAGAZINE</span>'}
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span>Weekly Magazine</span>
              <span>${m.date || ''}</span>
            </div>
            <h3 class="card-title">${m.title}</h3>
            <p class="card-desc">${m.summary || ''}</p>
            <div class="card-links">
              <span>Read / Download ↗</span>
            </div>
          </div>
        </a>
      `).join('')
    : `<p class="mono" style="grid-column:1 / -1;">No magazines published yet.</p>`;

  // 3. Our Speakers
  const speakers = resources.speakers || [];
  speakersEl.innerHTML = speakers.length
    ? speakers.map(s => `
        <div class="card">
          <div class="card-media">
            ${s.photo ? `<img src="${s.photo}" alt="${s.name}" loading="lazy" />` : '<span>SPEAKER</span>'}
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span>${s.role || 'Speaker'}</span>
              <span>${s.date || ''}</span>
            </div>
            <h3 class="card-title">${s.name}</h3>
            <p class="card-desc">${s.topic || ''}</p>
            ${s.linkedin ? `<div class="card-links"><a href="${s.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a></div>` : ''}
          </div>
        </div>
      `).join('')
    : `<p class="mono" style="grid-column:1 / -1;">No speakers listed yet.</p>`;
}

function initHeroParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip touch devices

  const canvas = document.createElement('canvas');
  canvas.className = 'hero-canvas';
  hero.prepend(canvas);
  const ctx = canvas.getContext('2d');

  let w, h, particles = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    w = canvas.width = hero.offsetWidth;
    h = canvas.height = hero.offsetHeight;
    const count = Math.min(100, Math.floor((w * h) / 5000)); // was 45 and 18000
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2.2 + 1.5
    }));
  }

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  hero.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener('resize', resize);
  resize();

    function draw() {
    ctx.clearRect(0, 0, w, h);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    // 1. Update positions & reset connection state
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.connected = false;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 110 && distM > 0) {
        p.x += (dxm / distM) * 1.2;
        p.y += (dym / distM) * 1.2;
      }
    }

    // 2. Draw connecting lines first
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          p.connected = true;
          q.connected = true;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(125, 211, 252, ${(1 - dist / 130) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // 3. Draw dots on top of the line joints
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const radius = p.connected ? p.r + 1.2 : p.r;

      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.shadowBlur = isDark && p.connected ? 12 : 0;
      ctx.shadowColor = isDark ? 'rgba(46, 163, 255, 0.2)' : 'transparent';
      ctx.fillStyle = 'rgba(224, 176, 138, 0.72)';

      ctx.fill();
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(draw);
  }


  draw();
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroParticles();
});



function tagSocietyPills() {
  document.querySelectorAll('.card-meta span:first-child').forEach(el => {
    const label = el.textContent.trim();
    if (label) el.dataset.society = label;
  });
}

// Re-tag whenever async cards finish rendering
new MutationObserver(tagSocietyPills).observe(document.body, {
  childList: true,
  subtree: true
});
tagSocietyPills();

function applyChapterTheme() {
  if (!window.location.pathname.includes('chapter.html')) return;
  const id = new URLSearchParams(window.location.search).get('id');
  if (id) document.body.dataset.chapter = id.toLowerCase();
}

applyChapterTheme();


function initScrollProgress() {
  const header = document.getElementById('site-header');
  if (!header) return;

  let bar = header.querySelector('.scroll-progress');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    header.appendChild(bar);
  }

  let ticking = false;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress =
      maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
    bar.style.transform = `scaleX(${progress})`;
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

initScrollProgress();

async function loadHomeHighlights({
  eventsLimit = 3,
  achievementsLimit = 3,
  intervalMs = 3500
} = {}) {
  const viewport = document.getElementById('highlights-grid');
  if (!viewport) return;

  const section = viewport.closest('.highlights-section');

  const toTimestamp = (value) => {
    const t = Date.parse(value || '');
    return Number.isNaN(t) ? -Infinity : t;
  };

  const sortNewestFirst = (list) =>
    [...list].sort((a, b) => {
      const ta = toTimestamp(a.date);
      const tb = toTimestamp(b.date);
      if (ta === tb) return 0;
      return tb - ta;
    });

  const fetchList = async (url, key) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} failed: HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : (data[key] || []);
  };

  const [eventsResult, achievementsResult] = await Promise.allSettled([
    fetchList('./data/events.json', 'events'),
    fetchList('./data/achievements.json', 'achievements')
  ]);

  const rawEvents = eventsResult.status === 'fulfilled' ? eventsResult.value : [];
  const rawAchievements = achievementsResult.status === 'fulfilled' ? achievementsResult.value : [];

  if (eventsResult.status === 'rejected') console.error(eventsResult.reason);
  if (achievementsResult.status === 'rejected') console.error(achievementsResult.reason);

  const events = sortNewestFirst(rawEvents)
    .slice(0, eventsLimit)
    .map((item) => ({
      kind: 'event',
      kindLabel: 'Event',
      tag: (item.society || 'IEEE').trim(),
      title: item.title || 'Untitled Event',
      date: item.date || item.term || '',
      rawDate: item.date || '',
      text:
        item.summary ||
        (Array.isArray(item.description) ? item.description[0] : item.description) ||
        '',
      image: item.image || '',
      href: './events.html',
      linkText: 'View events →'
    }));

  const achievements = sortNewestFirst(rawAchievements)
    .slice(0, achievementsLimit)
    .map((item) => ({
      kind: 'achievement',
      kindLabel: 'Achievement',
      tag: (item.category || 'Highlight').trim(),
      title: item.title || 'Untitled Achievement',
      date: item.date || item.term || '',
      rawDate: item.date || '',
      text: item.description || '',
      image: item.image || '',
      href: './achievements.html',
      linkText: 'View achievements →'
    }));

  const combined = [...events, ...achievements].sort((a, b) => {
    const ta = toTimestamp(a.rawDate);
    const tb = toTimestamp(b.rawDate);
    if (ta === tb) return 0;
    return tb - ta;
  });

  if (combined.length === 0) {
    if (section) section.hidden = true;
    return;
  }

  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-roledescription', 'carousel');
  viewport.setAttribute('aria-label', 'Recent highlights');
  viewport.innerHTML = '';

  const total = combined.length;

  combined.forEach((entry, i) => {
    const slide = document.createElement('div');
    slide.className = 'highlight-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${i + 1} of ${total}`);

    const card = document.createElement('article');
    card.className = `card highlight-card is-${entry.kind}`;

    if (entry.image) {
      card.classList.add('has-media');
      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'highlight-media-wrap';

      const img = document.createElement('img');
      img.src = entry.image;
      img.alt = entry.title;
      img.className = 'card-media';
      img.loading = i === 0 ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        mediaWrap.remove();
        card.classList.remove('has-media');
      });

      mediaWrap.appendChild(img);
      card.appendChild(mediaWrap);
    }

    const body = document.createElement('div');
    body.className = 'highlight-body';

    const meta = document.createElement('div');
    meta.className = 'card-meta';

    const pill = document.createElement('span');
    pill.textContent = entry.tag;
    pill.dataset.society = entry.tag;

    const dateEl = document.createElement('span');
    dateEl.className = 'mono';
    dateEl.textContent = entry.date;

    meta.append(pill, dateEl);
    body.appendChild(meta);

    const title = document.createElement('h3');
    title.textContent = entry.title;
    body.appendChild(title);

    if (entry.text) {
      const desc = document.createElement('p');
      desc.textContent = entry.text;
      body.appendChild(desc);
    }

    const footer = document.createElement('div');
    footer.className = 'highlight-footer';

    const kind = document.createElement('span');
    kind.className = 'highlight-kind mono';
    kind.textContent = entry.kindLabel;

    const link = document.createElement('a');
    link.className = 'highlight-link';
    link.href = entry.href;
    link.textContent = entry.linkText;

    footer.append(kind, link);
    body.appendChild(footer);
    card.appendChild(body);
    slide.appendChild(card);
    viewport.appendChild(slide);
  });

  // Remove old controls if re-initialized
  const oldControls = viewport.parentElement?.querySelector('.highlights-controls');
  if (oldControls) oldControls.remove();

  if (total <= 1) return;

  const controls = document.createElement('div');
  controls.className = 'highlights-controls';

  const dotsWrap = document.createElement('div');
  dotsWrap.className = 'highlights-dots';

  const dots = combined.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'highlights-dot';
    dot.setAttribute('aria-label', `Show highlight ${i + 1}`);
    dot.addEventListener('click', () => {
      goTo(i);
      scheduleNext();
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  const nav = document.createElement('div');
  nav.className = 'highlights-nav';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'highlights-btn';
  prevBtn.setAttribute('aria-label', 'Previous highlight');
  prevBtn.textContent = '‹';

  const counter = document.createElement('span');
  counter.className = 'highlights-counter mono';

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'highlights-btn';
  nextBtn.setAttribute('aria-label', 'Next highlight');
  nextBtn.textContent = '›';

  nav.append(prevBtn, counter, nextBtn);
  controls.append(dotsWrap, nav);
  viewport.insertAdjacentElement('afterend', controls);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer = null;
  let scrollDebounce = null;
  let hovered = false;
  let focused = false;
  let interacting = false;

  const isPaused = () => hovered || focused || interacting || document.hidden;

  const updateUI = (index) => {
    current = index;
    counter.textContent = `${index + 1} / ${total}`;
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  const goTo = (target, instant = false) => {
    const nextIndex = ((target % total) + total) % total;
    updateUI(nextIndex);
    viewport.scrollTo({
      left: nextIndex * viewport.clientWidth,
      behavior: instant || reducedMotion ? 'auto' : 'smooth'
    });
  };

  const scheduleNext = () => {
    clearTimeout(timer);
    if (reducedMotion || isPaused()) return;
    timer = setTimeout(() => {
      goTo(current + 1);
      scheduleNext();
    }, intervalMs);
  };

  prevBtn.addEventListener('click', () => {
    goTo(current - 1);
    scheduleNext();
  });

  nextBtn.addEventListener('click', () => {
    goTo(current + 1);
    scheduleNext();
  });

  // Sync dots and restart timer after manual trackpad/touch swipe
  viewport.addEventListener('scroll', () => {
    clearTimeout(scrollDebounce);
    scrollDebounce = setTimeout(() => {
      const width = viewport.clientWidth;
      if (width <= 0) return;
      const snapped = Math.round(viewport.scrollLeft / width);
      const clamped = Math.max(0, Math.min(total - 1, snapped));
      if (clamped !== current) {
        updateUI(clamped);
        scheduleNext();
      }
    }, 120);
  }, { passive: true });

  const hoverTargets = [viewport, controls];
  hoverTargets.forEach((el) => {
    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        hovered = true;
        clearTimeout(timer);
      }
    });
    el.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        hovered = false;
        scheduleNext();
      }
    });
    el.addEventListener('focusin', () => {
      focused = true;
      clearTimeout(timer);
    });
    el.addEventListener('focusout', () => {
      focused = false;
      scheduleNext();
    });
  });

  viewport.addEventListener('pointerdown', () => {
    interacting = true;
    clearTimeout(timer);
  });
  const endInteraction = () => {
    if (!interacting) return;
    interacting = false;
    scheduleNext();
  };
  viewport.addEventListener('pointerup', endInteraction, { passive: true });
  viewport.addEventListener('pointercancel', endInteraction, { passive: true });

  window.addEventListener('resize', () => goTo(current, true), { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(timer);
    else scheduleNext();
  });

  updateUI(0);
  scheduleNext();
}

loadHomeHighlights();
