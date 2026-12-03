/* ===================================================================
   REVIT DOWNLOAD HUB · App — Business Layer
   =================================================================== */
(function(){
  'use strict';

  // ===== MOBILE DETECTION (run first) =====
  const isMobile = (() => {
    const ua = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const narrow = window.innerWidth < 768;
    const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    return ua || (narrow && touch);
  })();
  if (isMobile) document.documentElement.classList.add('is-mobile');

  const state = {
    data: null,
    currentSW: 'revit',
    filterMode: 'all',
    searchQuery: '',
    bootDone: false,
    isMobile: isMobile,
    lang: 'zh'
  };

  // ===== I18N DICTIONARY =====
  const I18N = {
    zh: {
      'nav.home': '▣ 首页',
      'nav.about': 'ⓘ 关于',
      'hero.sub': '选择版本 · 进入矩阵 · 访问官方下载资源',
      'hero.versions': '版本',
      'hero.patches': '补丁',
      'hero.links': '链接',
      'filter.title': '▸ 版本选择',
      'filter.all': '全部',
      'filter.top3': '前3',
      'filter.search': '搜索版本...',
      'detail.back': '◂ 返回',
      'detail.installer': '📦 安装包',
      'detail.patches': '🔧 补丁',
      'detail.libraries': '📚 族库',
      'detail.tipInstall': '▲ 完整下载后双击自解压文件',
      'detail.tipPatch': '⚠ 需先安装主版本',
      'detail.chs': '简体中文',
      'detail.cht': '繁体中文',
      'detail.enus': 'English',
      'about.title': '关于',
      'about.source': '数据源',
      'about.sourceTitle': '数据源',
      'about.usage': '使用说明',
      'about.li1': '复制链接到浏览器下载',
      'about.li2': '主版本全部下载后双击自解压',
      'about.li3': '补丁需先安装主版本',
      'about.disclaimerTitle': '免责声明',
      'about.disclaimerText': '本站仅提供 Autodesk 官方下载链接的索引与整理，不存储任何安装包。所有软件版权归 Autodesk, Inc. 所有，仅供学习交流使用，严禁用于商业用途。',
      'footer.data': '数据来源',
      'footer.note': '仅供学习使用',
      'toast.copied': '✓ 链接已复制到剪贴板',
      'tab.revit': '🏗️ Revit',
      'tab.cad': '📐 AutoCAD',
      'tab.civil3d': '🛣️ Civil 3D',
      'detail.installerShort': '安装包',
      'detail.patchShort': '补丁',
      'detail.libShort': '族库',
      'list.copy': '复制链接',
      'list.download': '下载 ↗',
      'list.noData': '暂无数据',
      'list.source': 'AUTODESK 官方下载'
    },
    en: {
      'nav.home': '▣ HOME',
      'nav.about': 'ⓘ ABOUT',
      'hero.sub': 'Select version · enter matrix · official downloads',
      'hero.versions': 'VERSIONS',
      'hero.patches': 'PATCHES',
      'hero.links': 'LINKS',
      'filter.title': '▸ VERSION',
      'filter.all': 'ALL',
      'filter.top3': 'TOP_3',
      'filter.search': 'Search version...',
      'detail.back': '◂ BACK',
      'detail.installer': '📦 INSTALLER',
      'detail.patches': '🔧 PATCHES',
      'detail.libraries': '📚 LIBRARIES',
      'detail.tipInstall': '▲ Run self-extractor after all files downloaded',
      'detail.tipPatch': '⚠ Main version required first',
      'detail.chs': 'Simplified CN',
      'detail.cht': 'Traditional CN',
      'detail.enus': 'English',
      'about.title': 'ABOUT',
      'about.source': 'DATA_SOURCE',
      'about.sourceTitle': 'DATA SOURCES',
      'about.usage': 'USAGE',
      'about.li1': 'Copy links into browser to download',
      'about.li2': 'Double-click self-extractor after all parts ready',
      'about.li3': 'Patch requires main version installed first',
      'about.disclaimerTitle': 'DISCLAIMER',
      'about.disclaimerText': 'This site only indexes and curates official Autodesk download links — no installers are hosted here. All software copyright belongs to Autodesk, Inc. Educational use only. Commercial use strictly prohibited.',
      'footer.data': 'DATA_FROM',
      'footer.note': 'EDUCATIONAL_USE',
      'toast.copied': '✓ Link copied to clipboard',
      'tab.revit': '🏗️ Revit',
      'tab.cad': '📐 AutoCAD',
      'tab.civil3d': '🛣️ Civil 3D',
      'detail.installerShort': 'Installer',
      'detail.patchShort': 'Patch',
      'detail.libShort': 'Library',
      'list.copy': 'COPY',
      'list.download': 'DL ↗',
      'list.noData': 'NO_DATA',
      'list.source': 'AUTODESK_OFFICIAL'
    }
  };

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        // preserve SVG inside nav-btn-gh by only updating text nodes
        if (el.querySelector('svg')) {
          // clear existing text
          [...el.childNodes].forEach(n => { if (n.nodeType === Node.TEXT_NODE) n.remove(); });
          el.appendChild(document.createTextNode(' ' + dict[key]));
        } else {
          el.textContent = dict[key];
        }
      }
    });
    // input placeholders
    const searchInput = document.getElementById('versionSearch');
    if (searchInput) searchInput.placeholder = dict['filter.search'];
    // re-render dynamic content if data loaded
    if (state.data) {
      const isDetail = document.getElementById('page-detail').classList.contains('active');
      if (isDetail) {
        const parts = (window.location.hash || '#/').split('/');
        state.currentSW = parts[2] || state.currentSW;
        renderDetail(parts[3]);
      } else {
        renderHome();
      }
    }
  }

  // ===== BOOT =====
  function boot() {
    const startTime = performance.now();
    const BOOT_DURATION = 3500;
    const barFill = document.getElementById('bootFill');
    const pct = document.getElementById('bootPct');
    if (barFill) barFill.style.width = '0%';

    // 同步百分比数字
    function tick(now) {
      const elapsed = now - startTime;
      const p = Math.min(100, Math.round((elapsed / BOOT_DURATION) * 100));
      if (pct) pct.textContent = p + '%';
      if (barFill) barFill.style.width = p + '%';
      if (p < 100) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    setTimeout(() => {
      const boot = document.getElementById('bootScreen');
      boot.classList.add('hidden');
      setTimeout(() => boot.remove(), 1200);
      state.bootDone = true;
    }, BOOT_DURATION);
  }

  // ===== DATA =====
  async function loadData() {
    const paths = ['data.json', './data.json', '../data.json'];
    for (const p of paths) {
      try {
        const res = await fetch(p, { cache: 'no-cache' });
        if (res.ok) { state.data = await res.json(); return; }
      } catch { /* try next */ }
    }
    console.error('[Revit Hub] data.json failed to load from all paths');
  }

  // ===== PARTICLES =====
  function setupParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let parts = [], W, H;
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', () => { resize(); create(); });
    function create() {
      parts = [];
      const n = isMobile ? 40 : Math.min(140, Math.floor(W * H / 14000));
      for (let i = 0; i < n; i++) {
        parts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          s: Math.random() * 1.2 + 0.3,
          c: Math.random() > 0.7 ? '#ffab00' : '#ff3d00'
        });
      }
    }
    create();
    let mx = -9999, my = -9999;
    const linkDist = isMobile ? 80 : 140;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
        ctx.fillStyle = p.c; ctx.globalAlpha = 0.5; ctx.fill();
      }
      ctx.globalAlpha = 0.08;
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i], b = parts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkDist) {
            ctx.globalAlpha = (1 - d / linkDist) * 0.12;
            ctx.strokeStyle = '#ff3d00'; ctx.lineWidth = 0.4;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        if (!isMobile) {
          const dx = parts[i].x - mx, dy = parts[i].y - my;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 160) {
            ctx.globalAlpha = (1 - d / 160) * 0.3;
            ctx.strokeStyle = '#ff6d00'; ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(mx, my); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ===== CURSOR GLOW =====
  function setupCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (!glow) return;
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let gx = mx, gy = my;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function tick() {
      gx += (mx - gx) * 0.06;
      gy += (my - gy) * 0.06;
      glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ===== ROUTER =====
  let initialVersionAfterLoad = null;
  function handleRoute() {
    const hash = window.location.hash || '#/';
    const path = hash.replace(/^#/, '');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.route === path));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    if (path === '/about') show('page-about');
    else if (path.startsWith('/detail/')) {
      const parts = path.split('/');
      state.currentSW = parts[2] || 'revit';
      const version = parts[3];
      show('page-detail');
      if (state.data) renderDetail(version);
      else initialVersionAfterLoad = version;
    } else {
      show('page-home');
      if (state.data) renderHome();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function show(id) { document.getElementById(id).classList.add('active'); }

  window.addEventListener('hashchange', () => { handleRoute(); });

  // ===== HOME =====
  function renderTabBar() {
    const D = I18N[state.lang];
    const bar = document.getElementById('tabBar');
    const actives = state.data.software.filter(s => s.status === 'active');
    bar.innerHTML = '';
    actives.forEach(sw => {
      const btn = document.createElement('button');
      btn.className = 'tab-btn' + (sw.id === state.currentSW ? ' active' : '');
      btn.dataset.tab = sw.id;
      btn.innerHTML = `
        <span>${D['tab.' + sw.id] || sw.name}</span>
        <span class="tab-badge">${sw.versions.length}</span>
      `;
      btn.addEventListener('click', () => {
        state.currentSW = sw.id;
        renderHome();
      });
      bar.appendChild(btn);
    });
  }

  function renderHome() {
    if (!state.data) return;
    renderTabBar();
    const sw = state.data.software.find(s => s.id === state.currentSW);
    if (!sw) return;

    // Stats
    let patches = 0, links = 0;
    sw.versions.forEach(v => {
      patches += (v.patches || []).length;
      links += (v.installers || []).length + (v.patches || []).length + (v.libraries || []).length;
    });
    animateNum('hsVersions', sw.versions.length);
    animateNum('hsPatches', patches);
    animateNum('hsLinks', links);

    renderVersions(sw.versions, sw.name);
  }

  function animateNum(id, target) {
    const el = document.getElementById(id);
    if (!el) return;
    const t0 = performance.now(), dur = 1000;
    function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderVersions(all, swName = 'Revit') {
    const grid = document.getElementById('versionGrid');
    grid.innerHTML = '';

    const prefix = (swName || 'Revit').toUpperCase().replace(/\s+/g, '_');

    let versions = [...all];
    if (state.filterMode === 'latest') versions = versions.slice(0, 3);
    if (state.searchQuery) versions = versions.filter(v =>
      v.version.includes(state.searchQuery) || String(v.year).includes(state.searchQuery)
    );

    if (!versions.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--dim);font-family:var(--mono);font-size:12px;">NO_RESULTS_FOUND</div>`;
      return;
    }

    versions.forEach((v, i) => {
      const card = document.createElement('div');
      card.className = `v-card reveal ${v.isLatest ? 'is-latest' : ''}`;
      card.style.animationDelay = `${i * 0.06}s`;

      const total = (v.installers || []).length + (v.patches || []).length + (v.libraries || []).length;

      card.innerHTML = `
        <div class="v-scan"></div>
        ${v.isLatest ? '<span class="v-badge">LATEST</span>' : ''}
        <div class="v-inner">
          <div class="v-year">${v.year}</div>
          <div class="v-label">${prefix}_${v.version}</div>
          <div class="v-meta">
            <span>${(v.installers||[]).length}</span> PKG
            <span>${(v.patches||[]).length}</span> PAT
          </div>
        </div>
      `;

      // 3D tilt — skip on mobile
      if (!isMobile) {
        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          card.style.setProperty('--rx', (y - 0.5) * -10 + 'deg');
          card.style.setProperty('--ry', (x - 0.5) * 10 + 'deg');
        });
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      }

      card.addEventListener('click', () => {
        window.location.hash = `#/detail/${state.currentSW}/${v.version}`;
      });

      grid.appendChild(card);
    });
  }

  // ===== DETAIL =====
  function renderDetail(versionStr) {
    if (!state.data) return;
    const sw = state.data.software.find(s => s.id === state.currentSW);
    const v = sw?.versions.find(x => x.version === versionStr);
    if (!sw || !v) return;
    const D = I18N[state.lang];

    // Hero
    const hero = document.getElementById('detailHero');
    const officialText = state.lang === 'zh' ? '官方' : 'OFFICIAL';
    const prefix = (sw.name || sw.id || 'Revit').toUpperCase().replace(/\s+/g, '_');
    if (hero) hero.innerHTML = `
      <div>
        <div class="detail-title glitch-text" data-text="${prefix}_${v.version}">${prefix}_${v.version}</div>
        <div class="detail-sub">AUTODESK :: ${v.year} :: ${officialText}</div>
        <div class="detail-info">
          ${v.isLatest ? `<span class="dp-chip">⭐ ${state.lang==='zh'?'最新':'LATEST'}</span>` : ''}
          <span class="dp-chip">${(v.installers||[]).length} ${D['detail.installerShort'].toUpperCase()}</span>
          <span class="dp-chip">${(v.patches||[]).length} ${D['detail.patchShort'].toUpperCase()}</span>
          <span class="dp-chip">${(v.libraries||[]).length} ${D['detail.libShort'].toUpperCase()}</span>
        </div>
      </div>
    `;

    // Render lists FIRST — critical: if anything below crashes, lists are already populated
    renderList('dpListInstall', v.installers || []);
    renderList('dpListPatch', v.patches || []);
    renderLibraries(v.libraries || []);

    // Reset tabs
    document.querySelectorAll('.dp-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === 'installers'));
    document.querySelectorAll('.dp-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === 'installers'));

    // Safe null-guarded tab number updates
    const numInstall = document.getElementById('dpNumInstall');
    if (numInstall) numInstall.textContent = v.installers?.length || 0;
    const numPatch = document.getElementById('dpNumPatch');
    if (numPatch) numPatch.textContent = v.patches?.length || 0;
    const numLib = document.getElementById('dpNumLib');
    if (numLib) numLib.textContent = v.libraries?.length || 0;
  }

  function renderList(elId, items) {
    const list = document.getElementById(elId);
    if (!list) return;
    const D = I18N[state.lang] || { 'list.noData': 'NO_DATA', 'list.source': '', 'list.copy': 'COPY', 'list.download': 'DL' };
    list.innerHTML = '';
    if (!items.length) {
      list.innerHTML = `<div style="padding:40px;text-align:center;color:var(--dim);font-family:var(--mono);font-size:11px;">${D['list.noData']}</div>`;
      return;
    }
    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'dp-item';
      const name = item.name || item.region;
      div.innerHTML = `
        <div class="dp-item-info">
          <div class="dp-item-name" title="${item.url}">${name}</div>
          <div class="dp-item-meta">${D['list.source']}</div>
        </div>
        <div class="dp-item-actions">
          <button class="dp-btn btn-copy">${D['list.copy']}</button>
          <button class="dp-btn primary btn-dl">${D['list.download']}</button>
        </div>
      `;
      div.querySelector('.btn-copy').addEventListener('click', e => { e.stopPropagation(); copyURL(item.url); });
      div.querySelector('.btn-dl').addEventListener('click', e => { e.stopPropagation(); window.open(item.url, '_blank'); });
      list.appendChild(div);
    });
  }

  function renderLibraries(libraries) {
    renderList('dpListLib', libraries);
    const filter = document.getElementById('dpRegionFilter');
    filter.innerHTML = '';
    filter.replaceChildren(); // 清除所有子节点和旧监听器
    const D = I18N[state.lang];

    const btnAll = document.createElement('button');
    btnAll.className = 'dp-filter-btn active';
    btnAll.textContent = D['filter.all'];
    btnAll.dataset.region = 'all';
    filter.appendChild(btnAll);

    // 每次 renderDetail 后给 filter 重新挂一次（这里用 addEventListener 在 filter 上，每次 replaceChildren 会清掉旧的）
    filter.onclick = e => {
      const btn = e.target.closest('.dp-filter-btn');
      if (!btn) return;
      filter.querySelectorAll('.dp-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const region = btn.dataset.region;
      const filtered = region === 'all' ? libraries : libraries.filter(i => i.region === region);
      renderList('dpListLib', filtered);
    };
  }

  // ===== COPY =====
  async function copyURL(text) {
    try { await navigator.clipboard.writeText(text); showToast('toast.copied', 'success'); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast('toast.copied', 'success'); }
      catch { showToast('COPY_FAILED', 'error'); }
      document.body.removeChild(ta);
    }
  }

  // ===== TOAST =====
  function showToast(msgKey, type) {
    const c = document.getElementById('toastContainer');
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    const txt = I18N[state.lang][msgKey] || msgKey;
    t.textContent = txt.startsWith('✓') || txt.startsWith('⚠') ? txt : `> ${txt}`;
    c.appendChild(t);
    setTimeout(() => {
      t.style.transition = 'all 0.3s';
      t.style.opacity = '0';
      t.style.transform = 'translateX(100%)';
      setTimeout(() => t.remove(), 300);
    }, 2400);
  }

  // ===== LISTENERS =====
  function setupListeners() {
    document.getElementById('backBtn')?.addEventListener('click', () => { window.location.hash = '#/'; });
    document.getElementById('versionSearch')?.addEventListener('input', e => {
      state.searchQuery = e.target.value.trim();
      const sw = state.data.software.find(s => s.id === state.currentSW);
      if (sw) renderVersions(sw.versions, sw.name);
    });
    document.querySelectorAll('.f-btn').forEach(b => {
      b.addEventListener('click', () => {
        document.querySelectorAll('.f-btn').forEach(t => t.classList.remove('active'));
        b.classList.add('active');
        state.filterMode = b.dataset.filter;
        const sw = state.data.software.find(s => s.id === state.currentSW);
        if (sw) renderVersions(sw.versions, sw.name);
      });
    });
    document.querySelectorAll('.dp-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.dp-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.dp-pane').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.querySelector(`.dp-pane[data-pane="${tab.dataset.tab}"]`).classList.add('active');
      });
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') window.location.hash = '#/'; });

    // Language switch
    document.getElementById('langSwitch')?.addEventListener('click', () => {
      applyLang(state.lang === 'zh' ? 'en' : 'zh');
    });
  }

  // ===== START =====
  async function start() {
    boot();
    await loadData();
    setupParticles();
    if (!isMobile) setupCursorGlow();
    setupListeners();
    handleRoute();
    applyLang('zh');

    // 补偿：hash 在 boot 期间被浏览器提前解析过 → data 当时还是 null
    // 现在数据就位了，必须补渲染一次（否则详情页空壳）
    if (initialVersionAfterLoad) {
      renderDetail(initialVersionAfterLoad);
      initialVersionAfterLoad = null;
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

})();
