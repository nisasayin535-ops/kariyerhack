/* =========================================================
   KariyerPusulası — Uygulama Mantığı
   ========================================================= */

/* ────────────────────────────────────────────────────────
   TRACKING — Semantik veri katmanı
   ──────────────────────────────────────────────────────── */
window.kpDataLayer = window.kpDataLayer || [];

function kpTrack(event, props = {}) {
  const payload = { event, ts: Date.now(), path: location.pathname, ...props };
  window.kpDataLayer.push(payload);
  // GA4 / Plausible buraya bağlanır; şimdilik sadece dataLayer'a yazıyoruz
}

/* ────────────────────────────────────────────────────────
   STATE
   ──────────────────────────────────────────────────────── */
let currentView    = 'home';
let currentCareer  = null;
let currentUser    = null;
let favorites      = JSON.parse(localStorage.getItem('kp_favs') || '[]');
let testAnswers    = [];
let testIdx        = 0;
let testDone       = false;
let mouseX = 0, mouseY = 0;

/* ────────────────────────────────────────────────────────
   CANVAS BACKGROUND
   ──────────────────────────────────────────────────────── */
const canvas = document.getElementById('bg-canvas');
const ctx2d  = canvas.getContext('2d');
let bgParticles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function makeParticle() {
  return {
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
    r: Math.random() * 3 + 1,
    color: `hsl(${250 + Math.random() * 60},70%,70%)`,
    alpha: Math.random() * .6 + .2
  };
}

for (let i = 0; i < 80; i++) bgParticles.push(makeParticle());

document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

function drawCanvas() {
  ctx2d.clearRect(0, 0, canvas.width, canvas.height);
  bgParticles.forEach(p => {
    const dx = mouseX - p.x, dy = mouseY - p.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) { p.vx -= dx / dist * .05; p.vy -= dy / dist * .05; }
    p.vx *= .99; p.vy *= .99;
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;  if (p.x > canvas.width)  p.x = 0;
    if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
    ctx2d.beginPath();
    ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx2d.fillStyle = p.color;
    ctx2d.globalAlpha = p.alpha;
    ctx2d.fill();
  });
  ctx2d.globalAlpha = .06;
  ctx2d.strokeStyle = '#6c63ff';
  ctx2d.lineWidth = 1;
  for (let i = 0; i < bgParticles.length; i++) {
    for (let j = i + 1; j < bgParticles.length; j++) {
      const dx = bgParticles[i].x - bgParticles[j].x, dy = bgParticles[i].y - bgParticles[j].y;
      if (Math.sqrt(dx * dx + dy * dy) < 100) {
        ctx2d.beginPath();
        ctx2d.moveTo(bgParticles[i].x, bgParticles[i].y);
        ctx2d.lineTo(bgParticles[j].x, bgParticles[j].y);
        ctx2d.stroke();
      }
    }
  }
  ctx2d.globalAlpha = 1;
  requestAnimationFrame(drawCanvas);
}
drawCanvas();

/* ────────────────────────────────────────────────────────
   AUTH (kişiselleştirme katmanı — içerik herkese açık)
   ──────────────────────────────────────────────────────── */
function openLoginModal() {
  document.getElementById('modal-login').classList.remove('hidden');
  document.getElementById('inp-user').focus();
  kpTrack('login_modal_opened');
}

function closeLoginModal() {
  document.getElementById('modal-login').classList.add('hidden');
}

function doLogin() {
  const u = document.getElementById('inp-user').value.trim();
  if (!u) { showToast('Kullanıcı adı girin'); return; }
  currentUser = u;
  document.getElementById('user-name').textContent = u;
  document.getElementById('user-avatar').textContent = u[0].toUpperCase();
  document.getElementById('user-badge').style.display = 'flex';
  document.getElementById('btn-login').style.display = 'none';
  closeLoginModal();
  showToast(`Hoş geldin, ${u}! ✨`);
  kpTrack('login_success', { username: u });
}

/* ────────────────────────────────────────────────────────
   SEO — Sayfa meta & JSON-LD güncellemeleri
   ──────────────────────────────────────────────────────── */
function updatePageMeta(title, description) {
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);
}

function updateCareerJsonLd(name, c) {
  const faqEntities = (c.faq || []).map(f => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a }
  }));

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Occupation",
        "name": name,
        "description": c.desc,
        "occupationalCategory": c.tags[0],
        "skills": c.hardSkills.map(s => s.n),
        "educationRequirements": c.bolumler.join(', ')
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://kariyerpuslasi.com/" },
          { "@type": "ListItem", "position": 2, "name": "Meslekler", "item": "https://kariyerpuslasi.com/meslekler/" },
          { "@type": "ListItem", "position": 3, "name": name, "item": `https://kariyerpuslasi.com/meslekler/${c.slug}/` }
        ]
      },
      ...(faqEntities.length ? [{ "@type": "FAQPage", "mainEntity": faqEntities }] : [])
    ]
  };
  document.getElementById('jsonld-career').textContent = JSON.stringify(ld);
}

function resetJsonLd() {
  document.getElementById('jsonld-career').textContent = '';
}

/* ────────────────────────────────────────────────────────
   VIEWS
   ──────────────────────────────────────────────────────── */
function showView(name) {
  currentView = name;
  ['home', 'detail', 'compare', 'test', 'favorites'].forEach(v => {
    const el = document.getElementById('view-' + v);
    el.style.display = (v === name) ? 'flex' : 'none';
  });
  ['btn-compare', 'btn-test', 'btn-favs'].forEach(b => {
    document.getElementById(b)?.classList.remove('active');
  });
  if (name === 'compare')   document.getElementById('btn-compare').classList.add('active');
  if (name === 'test')      document.getElementById('btn-test').classList.add('active');
  if (name === 'favorites') { document.getElementById('btn-favs').classList.add('active'); renderFavorites(); }

  const main = document.getElementById('content');
  if (main) main.scrollTop = 0;

  kpTrack('page_view', { page_type: name });
}

/* ────────────────────────────────────────────────────────
   POPULAR CARDS
   ──────────────────────────────────────────────────────── */
function renderPopular() {
  const grid = document.getElementById('popular-cards');
  grid.innerHTML = '';
  Object.entries(CAREERS).forEach(([name, c]) => {
    const isFav = favorites.includes(name);
    const card = document.createElement('div');
    card.className = 'career-card';
    card.setAttribute('role', 'listitem');
    card.setAttribute('aria-label', name);
    card.innerHTML = `
      <button class="fav-btn" aria-label="${isFav ? name + ' favorilerden çıkar' : name + ' favorilere ekle'}"
              onclick="event.stopPropagation();toggleFav('${name}',this)">${isFav ? '❤️' : '🤍'}</button>
      <div class="card-icon" aria-hidden="true">${c.icon}</div>
      <h3>${name}</h3>
      <p>${c.desc.substring(0, 90)}…</p>
      <span class="card-tag">${c.tags[0]}</span>`;
    card.addEventListener('click', () => searchCareer(name));
    grid.appendChild(card);
  });
}

/* ────────────────────────────────────────────────────────
   SEARCH
   ──────────────────────────────────────────────────────── */
function doSearch() {
  const q = document.getElementById('main-search').value.trim();
  if (!q) return;
  const match = Object.keys(CAREERS).find(k => k.toLowerCase().includes(q.toLowerCase()));
  if (match) {
    searchCareer(match);
    kpTrack('search_executed', { query: q, result_count: 1, source: 'navbar' });
  } else {
    showToast('Meslek bulunamadı. Yazılım Mühendisi, Doktor, Mimar, Veri Bilimcisi, Psikolog veya Avukat deneyin.');
    kpTrack('search_executed', { query: q, result_count: 0, source: 'navbar' });
  }
}

function searchCareer(name) {
  currentCareer = name;
  const c = CAREERS[name];
  if (!c) return;
  spawnParticles(c.particles);
  showView('detail');
  renderDetail(name, c);
  updatePageMeta(
    `${name} Nedir, Ne İş Yapar? Maaş, Eğitim & Kariyer | KariyerPusulası`,
    `${name} mesleğinin günlük hayatı, maaş aralığı, hangi bölümden mezun olunacağı ve kariyer yolu. Türkiye verileriyle detaylı analiz.`
  );
  updateCareerJsonLd(name, c);
  kpTrack('career_view', { career_slug: c.slug, entry_source: currentView === 'home' ? 'home' : 'search' });
}

/* ────────────────────────────────────────────────────────
   DETAIL RENDER
   ──────────────────────────────────────────────────────── */
function renderDetail(name, c) {
  const isFav = favorites.includes(name);

  document.getElementById('detail-header').innerHTML = `
    <div class="detail-icon" aria-hidden="true">${c.icon}</div>
    <div class="detail-header-info" style="flex:1">
      <h1>${name}</h1>
      <p>${c.desc}</p>
      <div class="detail-tags">
        ${c.tags.map(t => `<span class="tag tag-blue">${t}</span>`).join('')}
      </div>
    </div>
    <div style="display:flex;gap:10px;flex-shrink:0">
      <button class="btn-secondary" onclick="toggleFav('${name}',this)" aria-label="${isFav ? name + ' favorilerden çıkar' : name + ' favorilere ekle'}">
        ${isFav ? '❤️ Favoride' : '🤍 Favoriye Ekle'}
      </button>
      <button class="btn-primary" style="padding:10px 20px" onclick="window.print()" aria-label="${name} analizini PDF olarak kaydet">📄 PDF</button>
    </div>`;

  // Tab 0: Tanım
  document.getElementById('tab-0').innerHTML = `
    <div class="info-grid">
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">📖 Mesleki Tanım</h2>
        <p>${c.desc}</p>
      </div>
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🎓 Akademik Bağlantılar</h2>
        <ul>${c.bolumler.map(b => `<li>${b}</li>`).join('')}</ul>
      </div>
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🔀 Alt Dallar / Uzmanlıklar</h2>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
          ${c.altDallar.map(a => `<span class="tag tag-blue">${a}</span>`).join('')}
        </div>
      </div>
    </div>
    ${renderFaqBlock(c.faq)}`;

  // Tab 1: Profesyonel
  document.getElementById('tab-1').innerHTML = `
    <div class="info-grid">
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🕐 Günlük Rutin</h2>
        <p>${c.gunlukRutin}</p>
      </div>
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🏢 Sektörel Dağılım</h2>
        <ul>${c.sektorler.map(s => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">📋 Sorumluluklar</h2>
        <p>${c.sorumluluklar}</p>
      </div>
    </div>`;

  // Tab 2: Yetkinlikler
  const hs = c.hardSkills.map(s => `
    <div class="skill-bar-wrap">
      <div class="skill-bar-label"><span>${s.n}</span><span>${s.v}%</span></div>
      <div class="skill-bar-bg"><div class="skill-bar-fill" style="width:0%" data-target="${s.v}%"></div></div>
    </div>`).join('');
  const ss = c.softSkills.map(s => `
    <div class="skill-bar-wrap">
      <div class="skill-bar-label"><span>${s.n}</span><span>${s.v}%</span></div>
      <div class="skill-bar-bg"><div class="skill-bar-fill" style="width:0%;background:linear-gradient(90deg,#10b981,#6ee7b7)" data-target="${s.v}%"></div></div>
    </div>`).join('');

  document.getElementById('tab-2').innerHTML = `
    <div class="info-grid">
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">⚡ Sert Yetenekler (Hard Skills)</h2>
        ${hs}
      </div>
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🌟 Yumuşak Yetenekler (Soft Skills)</h2>
        ${ss}
      </div>
      <div class="info-card" style="grid-column:span 2">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🗺️ Gelişim Yol Haritası</h2>
        <div class="timeline" style="margin-top:12px">
          ${c.roadmap.map(r => `
            <div class="tl-item">
              <div class="tl-line" aria-hidden="true"></div>
              <div class="tl-dot" aria-hidden="true">${r.step.split(' ')[0]}</div>
              <div class="tl-body">
                <h3 style="font-size:.95rem;font-weight:700;margin-bottom:4px;">${r.step} — ${r.title}</h3>
                <p>${r.body}</p>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;

  // Tab 3: Akademik
  const dersData = [
    { label: "Matematik Odağı",   val: c.dersOdak.mat },
    { label: "Teorik Ağırlık",    val: c.dersOdak.teorik },
    { label: "Uygulamalı Ağırlık", val: c.dersOdak.uygulamali }
  ];
  document.getElementById('tab-3').innerHTML = `
    <div class="info-grid">
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">📚 Müfredat Odağı</h2>
        ${dersData.map(d => `
          <div class="skill-bar-wrap">
            <div class="skill-bar-label"><span>${d.label}</span><span>${d.val}%</span></div>
            <div class="skill-bar-bg"><div class="skill-bar-fill" style="width:0%;background:linear-gradient(90deg,#f59e0b,#fcd34d)" data-target="${d.val}%"></div></div>
          </div>`).join('')}
      </div>
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🔥 Zorlayan Dersler</h2>
        <ul>${c.zorDersler.map(z => `<li>${z}</li>`).join('')}</ul>
        <p style="margin-top:10px"><strong>Çalışma Yükü:</strong> ${c.calisma}</p>
      </div>
      <div class="info-card">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🏆 Öğrenim Çıktıları</h2>
        <ul>${c.ciktilar.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
    </div>`;

  // Tab 4: Gelecek
  document.getElementById('tab-4').innerHTML = `
    <div class="info-grid">
      <div class="info-card" style="grid-column:span 2">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">💰 Maaş Skalası (Türkiye, 2026)</h2>
        <div class="salary-grid" style="margin-top:14px">
          <div class="salary-card">
            <div class="level">Başlangıç</div>
            <div class="amount">${c.maaslar.baslangic}</div>
            <div class="note">0-2 yıl deneyim</div>
          </div>
          <div class="salary-card">
            <div class="level">Orta Seviye</div>
            <div class="amount">${c.maaslar.orta}</div>
            <div class="note">3-7 yıl deneyim</div>
          </div>
          <div class="salary-card">
            <div class="level">Kıdemli</div>
            <div class="amount">${c.maaslar.kıdemli}</div>
            <div class="note">8+ yıl deneyim</div>
          </div>
        </div>
      </div>
      <div class="info-card" style="grid-column:span 2">
        <h2 style="font-size:.95rem;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:8px;">🌍 Global Vizyon</h2>
        <p>${c.global}</p>
      </div>
    </div>`;

  switchTab(0);
  setTimeout(animateBars, 300);

  // Related careers aside
  const aside = document.getElementById('related-careers');
  const related = (c.ilgiliMeslekler || []).filter(m => CAREERS[m]);
  if (related.length) {
    aside.style.display = '';
    aside.innerHTML = `
      <div class="related-aside">
        <h3>İlgili Meslekler</h3>
        <div class="related-list">
          ${related.map(m => `
            <button class="related-btn" onclick="searchCareer('${m}')" aria-label="${m} mesleğini incele">
              ${CAREERS[m].icon} ${m}
            </button>`).join('')}
        </div>
      </div>`;
  } else {
    aside.style.display = 'none';
  }
}

function renderFaqBlock(faq) {
  if (!faq || !faq.length) return '';
  return `
    <div class="info-card" style="margin-top:16px">
      <h2 style="font-size:.95rem;font-weight:700;margin-bottom:14px;display:flex;align-items:center;gap:8px;">❓ Sıkça Sorulan Sorular</h2>
      ${faq.map(f => `
        <details style="margin-bottom:12px;border-bottom:1px solid var(--border);padding-bottom:12px">
          <summary style="cursor:pointer;font-size:.9rem;font-weight:600;color:var(--text);list-style:none;padding:4px 0">
            ${f.q}
          </summary>
          <p style="font-size:.85rem;color:var(--text2);line-height:1.7;margin-top:8px">${f.a}</p>
        </details>`).join('')}
    </div>`;
}

function switchTab(i) {
  document.querySelectorAll('.tab-btn').forEach((b, j) => {
    b.classList.toggle('active', i === j);
    b.setAttribute('aria-selected', String(i === j));
  });
  document.querySelectorAll('.tab-panel').forEach((p, j) => p.classList.toggle('active', i === j));
  setTimeout(animateBars, 200);
  if (currentCareer) kpTrack('section_engaged', { career_slug: CAREERS[currentCareer]?.slug, section_id: i });
}

function animateBars() {
  document.querySelectorAll('.skill-bar-fill').forEach(el => {
    el.style.width = el.dataset.target;
  });
}

/* ────────────────────────────────────────────────────────
   FAVORITES
   ──────────────────────────────────────────────────────── */
function toggleFav(name, btn) {
  const idx = favorites.indexOf(name);
  if (idx === -1) {
    favorites.push(name);
    showToast(`❤️ "${name}" favorilere eklendi`);
    kpTrack('favorite_toggled', { career_slug: CAREERS[name]?.slug, state: 'added' });
  } else {
    favorites.splice(idx, 1);
    showToast(`🗑️ "${name}" favorilerden çıkarıldı`);
    kpTrack('favorite_toggled', { career_slug: CAREERS[name]?.slug, state: 'removed' });
  }
  localStorage.setItem('kp_favs', JSON.stringify(favorites));
  if (btn) {
    const isFav = favorites.includes(name);
    if (btn.classList.contains('fav-btn')) {
      btn.textContent = isFav ? '❤️' : '🤍';
      btn.setAttribute('aria-label', isFav ? name + ' favorilerden çıkar' : name + ' favorilere ekle');
    } else {
      btn.textContent = isFav ? '❤️ Favoride' : '🤍 Favoriye Ekle';
    }
  }
}

function renderFavorites() {
  const el = document.getElementById('favs-list');
  if (!favorites.length) {
    el.innerHTML = `<div class="empty-state">
      <div class="empty-icon" aria-hidden="true">🤍</div>
      <h3>Henüz favori yok</h3>
      <p>Meslek kartlarındaki ❤️ butonuna tıklayarak kariyerleri buraya ekleyebilirsin.</p>
    </div>`;
    return;
  }
  el.innerHTML = `<div class="cards-grid" role="list">
    ${favorites.map(name => {
      const c = CAREERS[name];
      if (!c) return '';
      return `<div class="career-card" role="listitem" aria-label="${name}" onclick="searchCareer('${name}')">
        <button class="fav-btn" aria-label="${name} favorilerden çıkar"
                onclick="event.stopPropagation();toggleFav('${name}',this)">❤️</button>
        <div class="card-icon" aria-hidden="true">${c.icon}</div>
        <h3>${name}</h3>
        <p>${c.desc.substring(0, 90)}…</p>
        <span class="card-tag">${c.tags[0]}</span>
      </div>`;
    }).join('')}
  </div>`;
}

/* ────────────────────────────────────────────────────────
   COMPARE
   ──────────────────────────────────────────────────────── */
function doCompare() {
  const a  = document.getElementById('cmp-a').value.trim();
  const b  = document.getElementById('cmp-b').value.trim();
  const ca = Object.keys(CAREERS).find(k => k.toLowerCase().includes(a.toLowerCase()));
  const cb = Object.keys(CAREERS).find(k => k.toLowerCase().includes(b.toLowerCase()));
  const el = document.getElementById('compare-result');

  if (!ca || !cb) {
    el.innerHTML = `<div class="info-card"><p>Lütfen listede bulunan meslekler girin.</p></div>`;
    return;
  }

  const A = CAREERS[ca], B = CAREERS[cb];
  kpTrack('compare_initiated', { a_slug: A.slug, b_slug: B.slug });

  const rows = [
    ["Alan",              A.tags[0],                         B.tags[0]],
    ["Eğitim",            A.bolumler[0],                     B.bolumler[0]],
    ["Başlangıç Maaşı",   A.maaslar.baslangic,               B.maaslar.baslangic],
    ["Kıdemli Maaş",      A.maaslar.kıdemli,                 B.maaslar.kıdemli],
    ["Global Geçerlilik", A.global.substring(0, 80) + '…',   B.global.substring(0, 80) + '…'],
    ["Günlük Araçlar",    A.gunlukRutin.substring(0, 70) + '…', B.gunlukRutin.substring(0, 70) + '…'],
    ["Alt Dallar",        A.altDallar.slice(0, 3).join(', '), B.altDallar.slice(0, 3).join(', ')],
    ["Zorlayan Ders",     A.zorDersler[0],                   B.zorDersler[0]]
  ];

  el.innerHTML = `<div class="compare-table">
    <table>
      <caption style="text-align:left;padding:14px 20px;font-weight:700;font-size:.9rem;">
        ${A.icon} ${ca} ve ${B.icon} ${cb} karşılaştırması
      </caption>
      <thead><tr>
        <th scope="col">Kriter</th>
        <th scope="col">${A.icon} ${ca}</th>
        <th scope="col">${B.icon} ${cb}</th>
      </tr></thead>
      <tbody>${rows.map(r => `<tr>
        <td>${r[0]}</td>
        <td>${r[1]}</td>
        <td>${r[2]}</td>
      </tr>`).join('')}</tbody>
    </table>
  </div>`;
}

/* ────────────────────────────────────────────────────────
   TEST
   ──────────────────────────────────────────────────────── */
let testStartTime = 0;

function initTest() {
  testAnswers = []; testIdx = 0; testDone = false;
  testStartTime = Date.now();
  renderTestQuestion();
  kpTrack('quiz_started', { source: currentView });
}

function renderTestQuestion() {
  const container = document.getElementById('test-container');
  if (testDone) { renderTestResults(); return; }
  const q   = TEST_QUESTIONS[testIdx];
  const pct = (testIdx / TEST_QUESTIONS.length * 100).toFixed(0);
  container.innerHTML = `
    <div class="test-progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
      <div class="test-progress-fill" style="width:${pct}%"></div>
    </div>
    <div style="font-size:.82rem;color:var(--text2);margin-bottom:8px" aria-live="polite">Soru ${testIdx + 1} / ${TEST_QUESTIONS.length}</div>
    <p class="test-q">${q.q}</p>
    <div class="test-options" role="group" aria-label="Cevap seçenekleri">
      ${q.opts.map((o, i) => `
        <button class="test-option" onclick="selectOpt(${i},'${o.k}')" data-idx="${i}" aria-pressed="false">
          <span class="opt-icon" aria-hidden="true">${['🅰️', '🅱️', '🅲', '🅳'][i]}</span>${o.t}
        </button>`).join('')}
    </div>
    <div class="test-nav">
      <button class="btn-secondary" onclick="initTest()">🔄 Baştan Başla</button>
      <button class="btn-primary" id="btn-next" style="padding:12px 28px;opacity:.4;cursor:default" disabled onclick="nextTestQ()">İleri →</button>
    </div>`;
}

function selectOpt(i, key) {
  document.querySelectorAll('.test-option').forEach((o, j) => {
    o.classList.toggle('selected', j === i);
    o.setAttribute('aria-pressed', String(j === i));
  });
  testAnswers[testIdx] = key;
  const btn = document.getElementById('btn-next');
  btn.disabled = false; btn.style.opacity = '1'; btn.style.cursor = 'pointer';
}

function nextTestQ() {
  if (testAnswers[testIdx] === undefined) return;
  testIdx++;
  if (testIdx >= TEST_QUESTIONS.length) testDone = true;
  renderTestQuestion();
}

function renderTestResults() {
  const scores  = { tech: 0, social: 0, analytical: 0, creative: 0 };
  testAnswers.forEach(k => { if (scores[k] !== undefined) scores[k]++; });
  const topKey  = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const recs    = TEST_RESULTS[topKey];
  const medals  = ['🥇', '🥈', '🥉'];
  const matchPcts = [92, 84, 75];
  const duration = Date.now() - testStartTime;

  kpTrack('quiz_completed', { duration_ms: duration, result_top3: recs.join(',') });

  document.getElementById('test-container').innerHTML = `
    <div class="test-progress" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
      <div class="test-progress-fill" style="width:100%"></div>
    </div>
    <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:8px">Sonuçların hazır! 🎉</h2>
    <p style="color:var(--text2);font-size:.9rem">Profil tipine göre sana en uygun 3 meslek:</p>
    <div class="results-grid" role="list">
      ${recs.map((r, i) => {
        const c = CAREERS[r];
        return `<div class="result-card" role="listitem" onclick="searchCareer('${r}')" tabindex="0"
                     onkeydown="if(event.key==='Enter')searchCareer('${r}')"
                     aria-label="${r} — %${matchPcts[i]} uyum">
          <div class="medal" aria-hidden="true">${medals[i]}</div>
          <div style="font-size:2rem" aria-hidden="true">${c.icon}</div>
          <h3>${r}</h3>
          <p>${c.desc.substring(0, 70)}…</p>
          <div class="match-pct">%${matchPcts[i]} Uyum</div>
        </div>`;
      }).join('')}
    </div>
    <button class="btn-secondary" style="margin-top:24px" onclick="initTest()">🔄 Testi Tekrarla</button>`;
}

/* ────────────────────────────────────────────────────────
   PARTICLES OVERLAY
   ──────────────────────────────────────────────────────── */
function spawnParticles(emojis) {
  const overlay = document.getElementById('anim-overlay');
  overlay.innerHTML = '';
  for (let i = 0; i < 14; i++) {
    const el = document.createElement('div');
    el.className = 'float-particle';
    el.setAttribute('aria-hidden', 'true');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left            = (10 + Math.random() * 80) + '%';
    el.style.bottom          = (Math.random() * 30) + '%';
    el.style.animationDelay  = (Math.random() * 2) + 's';
    el.style.fontSize        = (1 + Math.random() * 1.5) + 'rem';
    overlay.appendChild(el);
  }
}

/* ────────────────────────────────────────────────────────
   TOAST
   ──────────────────────────────────────────────────────── */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ────────────────────────────────────────────────────────
   INIT
   ──────────────────────────────────────────────────────── */
/* ────────────────────────────────────────────────────────
   MOTIVATION CARD STACK (Hero içi carousel)
   ──────────────────────────────────────────────────────── */
function initMotivationStack() {
  const stack = document.getElementById('motivation-stack');
  if (!stack) return;

  const cards = Array.from(stack.querySelectorAll('.motivation-card'));
  if (!cards.length) return;

  // Başlangıç pozisyonları
  cards.forEach((c, i) => c.setAttribute('data-pos', String(i)));

  let isAnimating = false;

  const advance = () => {
    if (isAnimating) return;
    isAnimating = true;

    const top = stack.querySelector('[data-pos="0"]');
    if (!top) { isAnimating = false; return; }

    top.classList.add('flying');

    setTimeout(() => {
      const all = stack.querySelectorAll('.motivation-card');
      all.forEach(card => {
        const cur = parseInt(card.getAttribute('data-pos'), 10);
        const next = (cur - 1 + all.length) % all.length;
        card.setAttribute('data-pos', String(next));
      });
      top.classList.remove('flying');
      isAnimating = false;
    }, 560);
  };

  cards.forEach(card => {
    card.addEventListener('click', () => {
      kpTrack('motivation_card_clicked', { card_idx: cards.indexOf(card) });
      advance();
    });

    // Klavye desteği (Enter / Space)
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Enter key on login inputs
  document.getElementById('inp-pass')?.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
  document.getElementById('inp-user')?.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

  // Escape closes modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLoginModal();
  });

  // Enter key on main search
  document.getElementById('main-search')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') doSearch();
  });

  renderPopular();
  showView('home');
  initTest();
  initMotivationStack();

  kpTrack('page_view', { page_type: 'home' });
});
