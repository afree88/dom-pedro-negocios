// ============================================================
// Dom Pedro Negócios – app.js
// Carrega negócios dinamicamente de /data/negocios/*.json
// ============================================================

// Lista dos slugs de negócios (sincronize ao adicionar via CMS)
const NEGOCIOS_SLUGS = ['audacia', 'kl-construtora'];

// Gradientes por cor
const COR_MAP = {
  purple: 'linear-gradient(135deg,#c026d3 0%,#7c3aed 100%)',
  orange: 'linear-gradient(135deg,#f59e0b 0%,#ea580c 100%)',
  blue:   'linear-gradient(135deg,#3b82f6 0%,#2563eb 100%)',
  green:  'linear-gradient(135deg,#22c55e 0%,#15803d 100%)',
  pink:   'linear-gradient(135deg,#ec4899 0%,#be185d 100%)',
  teal:   'linear-gradient(135deg,#14b8a6 0%,#0f766e 100%)',
};

const LABEL_MAP = {
  moda:       '👗 Moda & Calçados',
  construcao: '🏗️ Construção Civil',
  alimentacao:'🍽️ Alimentação',
  servicos:   '🔧 Serviços',
  saude:      '🏥 Saúde',
  educacao:   '📚 Educação',
  tecnologia: '💻 Tecnologia',
  outros:     '📦 Outros',
};

// ── Fetch & Render ──────────────────────────────────────────
async function fetchNegocio(slug) {
  const res = await fetch(`/data/negocios/${slug}.json`);
  if (!res.ok) throw new Error(`Não encontrado: ${slug}`);
  return res.json();
}

function buildCard(neg, idx) {
  const grad = COR_MAP[neg.cor] || COR_MAP.purple;
  const ribbonLabel = LABEL_MAP[neg.categoria] || neg.categoria;
  const tags = (neg.subcategorias || []).map(t => `<span class="tag">${t}</span>`).join('');
  const extraRow = neg.extra
    ? `<div class="info-item">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
        <span>${neg.extra}</span>
       </div>` : '';
  const respRow = neg.responsavel
    ? `<div class="info-item">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Resp.: ${neg.responsavel}</span>
       </div>` : '';
  const parcBadge = neg.parcerias
    ? `<span class="conn-badge idea" style="margin-top:.25rem">🤝 Aberto a parcerias</span>` : '';

  return `
  <article class="biz-card" data-category="${neg.categoria}" data-slug="${neg.slug}" id="card-${neg.slug}" tabindex="0" style="animation-delay:${idx * 0.12}s">
    <div class="card-ribbon" style="background:${grad}">${ribbonLabel}</div>
    <div class="card-header" style="background:${grad}">
      <div class="card-avatar"><span class="avatar-emoji">${neg.emoji}</span></div>
      <div class="card-status active"><span class="status-dot"></span> ${neg.status === 'ativo' ? 'Ativo' : 'Inativo'}</div>
    </div>
    <div class="card-body">
      <h2 class="card-name">${neg.nome}</h2>
      <p class="card-tagline">${neg.tagline}</p>
      <div class="card-tags">${tags}</div>
      <div class="card-info-list">
        <div class="info-item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${neg.endereco}</span>
        </div>
        <div class="info-item">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>Desde ${neg.fundado}</span>
        </div>
        ${respRow}${extraRow}
      </div>
      <p class="card-desc">${neg.descricao}</p>
      ${parcBadge}
      <div class="card-actions" style="margin-top:.85rem">
        <a href="https://wa.me/${neg.whatsapp}" target="_blank" rel="noopener" class="action-btn whatsapp" id="btn-wpp-${neg.slug}" aria-label="WhatsApp ${neg.nome}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
          <span>${formatPhone(neg.whatsapp)}</span>
        </a>
        <a href="https://instagram.com/${neg.instagram}" target="_blank" rel="noopener" class="action-btn instagram" id="btn-ig-${neg.slug}" aria-label="Instagram ${neg.nome}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          <span>@${neg.instagram}</span>
        </a>
      </div>
    </div>
  </article>`;
}

function formatPhone(num) {
  // 5599991495507 → (99) 99149-5507
  const n = num.replace(/\D/g, '').replace(/^55/, '');
  if (n.length === 11) return `(${n.slice(0,2)}) ${n.slice(2,7)}-${n.slice(7)}`;
  if (n.length === 10) return `(${n.slice(0,2)}) ${n.slice(2,6)}-${n.slice(6)}`;
  return num;
}

async function loadNegocios() {
  const grid = document.getElementById('cards-grid');
  const empty = document.getElementById('empty-state');
  const statEl = document.getElementById('stat-negocios');

  const results = await Promise.allSettled(
    NEGOCIOS_SLUGS.map(s => fetchNegocio(s).then(d => ({ ...d, slug: s })))
  );

  const negocios = results
    .filter(r => r.status === 'fulfilled')
    .map(r => r.value)
    .filter(n => n.status === 'ativo');

  if (!negocios.length) {
    empty.style.display = 'block';
    return;
  }

  grid.innerHTML = negocios.map((n, i) => buildCard(n, i)).join('');

  // Atualiza stat
  if (statEl) statEl.dataset.target = negocios.length;

  // Categorias únicas
  const statCats = document.getElementById('stat-cats');
  if (statCats) {
    const cats = new Set(negocios.map(n => n.categoria));
    statCats.dataset.target = cats.size;
  }

  // Popula filtros dinâmicos
  buildFilters(negocios);

  // Reaplica busca/filtro e animações
  initSearch();
  animateCards();
}

function buildFilters(negocios) {
  const wrap = document.getElementById('filter-chips');
  if (!wrap) return;
  const cats = [...new Set(negocios.map(n => n.categoria))];
  const extra = cats.map(c => {
    const label = LABEL_MAP[c] || c;
    return `<button class="chip" data-filter="${c}" id="chip-${c}">${label}</button>`;
  }).join('');
  wrap.innerHTML = `<button class="chip active" data-filter="all" id="chip-all">Todos</button>${extra}`;
}

// ── Search & Filter ─────────────────────────────────────────
function initSearch() {
  const searchInput = document.getElementById('search-input');
  const wrap        = document.getElementById('filter-chips');
  let activeFilter  = 'all';

  function filterCards() {
    const q = (searchInput?.value || '').toLowerCase().trim();
    const cards = document.querySelectorAll('.biz-card');
    let visible = 0;
    cards.forEach(card => {
      const match = (activeFilter === 'all' || card.dataset.category === activeFilter)
                 && (!q || card.innerText.toLowerCase().includes(q));
      card.classList.toggle('hidden', !match);
      if (match) visible++;
    });
    const empty = document.getElementById('empty-state');
    if (empty) empty.style.display = visible === 0 ? 'block' : 'none';
  }

  searchInput?.addEventListener('input', filterCards);

  wrap?.addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    wrap.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeFilter = chip.dataset.filter;
    filterCards();
  });
}

// ── Card entrance animation ──────────────────────────────────
function animateCards() {
  const cards = document.querySelectorAll('.biz-card');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }, i * 100);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(28px)';
    card.style.transition = 'opacity .5s ease, transform .5s ease, box-shadow .25s, border-color .25s';
    obs.observe(card);
  });
}

// ── Counter Animation ────────────────────────────────────────
function animateCounter(el, target, duration = 1200) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(timer); return; }
    el.textContent = Math.floor(start);
  }, 16);
}
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.stat-num[data-target]').forEach(c =>
          animateCounter(c, parseInt(c.dataset.target))
        );
      }
    });
  }, { threshold: 0.5 }).observe(heroContent);
}

// ── Navbar scroll ────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar?.classList.toggle('scrolled', window.scrollY > 40));

// ── Hamburger ────────────────────────────────────────────────
document.getElementById('hamburger')?.addEventListener('click', () =>
  document.getElementById('nav-mobile')?.classList.toggle('open')
);
document.querySelectorAll('.nav-link-m').forEach(l =>
  l.addEventListener('click', () => document.getElementById('nav-mobile')?.classList.remove('open'))
);

// ── Modal ────────────────────────────────────────────────────
const overlay = document.getElementById('modal-overlay');
document.getElementById('modal-close')?.addEventListener('click', () => overlay?.classList.remove('open'));
overlay?.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') overlay?.classList.remove('open'); });

// ── Smooth scroll ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  })
);

// ── Connection map animation ─────────────────────────────────
const connMap = document.getElementById('connection-map');
if (connMap) {
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.conn-node,.conn-line-wrap').forEach((el, i) => {
        Object.assign(el.style, { opacity:'0', transform:'scale(.85)', transition:`opacity .4s ${i*.15}s ease,transform .4s ${i*.15}s ease` });
        setTimeout(() => Object.assign(el.style, { opacity:'1', transform:'scale(1)' }), 80);
      });
    });
  }, { threshold: 0.3 }).observe(connMap);
}

// ── Netlify Identity redirect ────────────────────────────────
if (window.netlifyIdentity) {
  window.netlifyIdentity.on('init', user => {
    if (!user) window.netlifyIdentity.on('login', () => document.location.href = '/admin/');
  });
}

// ── Form feedback ────────────────────────────────────────────
const updateForm = document.getElementById('form-atualizacao');
if (updateForm) {
  updateForm.addEventListener('submit', () => {
    // Netlify Forms cuida do envio; só mostramos feedback visual
    setTimeout(() => {
      document.getElementById('form-success')?.classList.remove('hidden');
      updateForm.reset();
    }, 400);
  });
}

// ── INIT ─────────────────────────────────────────────────────
loadNegocios();
