// 地盤通 HK Site Slang — Visual-First Kinetic App Controller
(function () {
  const DATA = window.HK_SLANG_DATA;
  const SVGS = window.HK_SLANG_SVGS || {};
  const STORAGE_LEARNED = 'hk_site_slang_learned_v2';
  const STORAGE_SAVED = 'hk_site_slang_saved_v2';
  const STORAGE_THEME = 'hk_site_slang_theme_v1';

  const MILD_MAP = [
    ['屌你個老味', '哎呀喂'], ['屌你老味', '哎呀喂'], ['屌你個頭', '天呀'],
    ['屌你個機電二判', '真係服咗個機電二判'], ['屌你個泥頭車司機', '真係服咗個泥頭車司機'],
    ['屌你個', '真係服咗個'], ['屌醒', '點醒'], ['屌到', '鬧到'],
    ['屌爆', '鬧爆'], ['屌緊鬼', '呻緊氣'], ['圍屌', '圍攻'], ['屌', '[嗶]'],
    ['痴撚線', '離晒大譜'], ['做乜撚嘢', '做咩鬼嘢'], ['咪撚', '千祈唔好'],
    ['咪鳩', '千祈唔好亂'], ['停撚咗', '即刻停咗'], ['跳撚晒', '跳晒'],
    ['滑撚晒', '滑晒'], ['塞撚死', '塞死'], ['撞撚死', '撞正'],
    ['反撚咗', '翻咗'], ['壞撚咗', '壞咗'], ['遮撚咗', '遮住咗'],
    ['打撚晒', '鑿晒'], ['點撚樣', '點樣先'], ['快撚啲', '快手啲'],
    ['唔撚識', '唔識'], ['唔撚帶', '唔帶'], ['唔撚注水', '唔注水'],
    ['唔撚幫', '唔幫'], ['咁撚危險', '咁危險'], ['咁撚醒目', '咁醒目'],
    ['咁撚叻', '咁叻仔'], ['咁撚識', '咁識'], ['咁撚好', '咁好'],
    ['阻撚住', '阻住'], ['冇撚用', '幫唔到手'], ['懵撚', '大頭蝦'],
    ['撚樣', '老友'], ['玩鳩', '玩殘'], ['戇鳩仔', '發呆新仔'],
    ['戇鳩', '傻仔'], ['串柒柒', '寸寸貢'], ['笨柒', '叻仔'],
    ['仆街仔', '老友'], ['仆街', '大鑊'], ['頂你個肺', '暈得一陣陣'],
    ['食屎', '大件事'], ['條毛都', '一毫子都']
  ];

  const CAT_MAP = new Map(DATA.categories.map(c => [c.id, c]));
  const sfx = () => window.HKSiteSFX;

  const state = {
    mode: 'browse',
    category: 'all',
    search: '',
    statusFilter: 'all',
    viewMode: 'grid',
    learned: new Set(),
    saved: new Set(),
    activeTermId: null,
    modalTab: 'dialogue',
    acronymQuery: '',
    revealedSwears: new Set(),
    flashCategory: 'all',
    flashOrder: DATA.terms.map(t => t.id),
    flashIndex: 0,
    flashFlipped: false,
    flashDirection: 'yue-en',
    quizLength: 8,
    quizStarted: false,
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizStreak: 0,
    quizMascot: 'idle',
    quizMistakes: [],
    quizAnswered: false,
    quizDone: false,
    spiceMode: true,
    studioFilter: 'swears'
  };

  try {
    const l = JSON.parse(localStorage.getItem(STORAGE_LEARNED) || '[]');
    if (Array.isArray(l)) l.forEach(id => state.learned.add(id));
    const s = JSON.parse(localStorage.getItem(STORAGE_SAVED) || '[]');
    if (Array.isArray(s)) s.forEach(id => state.saved.add(id));
  } catch (_) {}

  function persist() {
    try {
      localStorage.setItem(STORAGE_LEARNED, JSON.stringify([...state.learned]));
      localStorage.setItem(STORAGE_SAVED, JSON.stringify([...state.saved]));
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
  }

  function spawnFloatingXP(text, originEl) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = document.createElement('div');
    el.className = 'xp-float';
    el.textContent = text;
    let x = window.innerWidth / 2, y = window.innerHeight * 0.35;
    if (originEl) {
      const r = originEl.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top;
    }
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  function launchConfetti(count = 26, originEl = null) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#F59E0B', '#EA580C', '#E11D48', '#0284C7', '#0D9488', '#7C3AED', '#FACC15'];
    let startX = window.innerWidth * 0.5;
    let startY = window.innerHeight * 0.35;
    if (originEl) {
      const r = originEl.getBoundingClientRect();
      startX = r.left + r.width / 2;
      startY = r.top + r.height / 2;
    }
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.background = colors[i % colors.length];
      p.style.left = startX + 'px';
      p.style.top = startY + 'px';
      if (i % 3 === 0) p.style.borderRadius = '50%';
      document.body.appendChild(p);
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const dist = 70 + Math.random() * 145;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 55 - Math.random() * 60;
      const rot = (Math.random() - 0.5) * 580;
      p.animate([
        { transform: 'translate(0, 0) rotate(0deg) scale(1)', opacity: 1 },
        { transform: `translate(${dx}px, ${dy + 135}px) rotate(${rot}deg) scale(0.35)`, opacity: 0 }
      ], { duration: 760 + Math.random() * 440, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' }).onfinish = () => p.remove();
    }
  }

  function applySpice(str) {
    let out = String(str);
    if (!state.spiceMode) {
      for (const [raw, mild] of MILD_MAP) out = out.split(raw).join(mild);
    }
    return out;
  }

  function hasSpicyWords(str) {
    return MILD_MAP.some(([raw]) => String(str).includes(raw));
  }

  function esc(str) {
    return applySpice(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getMediaHTML(term) {
    if (term.imageKey) {
      const embedded = window.EMBEDDED_IMAGES && window.EMBEDDED_IMAGES[term.imageKey];
      return `<img src="${embedded || 'assets/' + term.imageKey + '.webp'}" alt="${esc(term.slang)}" loading="lazy" />`;
    }
    if (term.svgKey && SVGS[term.svgKey]) return SVGS[term.svgKey];
    return '';
  }

  function speakCantonese(text, clipKey = null, isRadio = false, btnEl = null) {
    const cleanText = applySpice(text);
    const forceFallback = !state.spiceMode && hasSpicyWords(text);
    if (window.HKSiteVoice) {
      window.HKSiteVoice.play(clipKey, cleanText, { isRadio, btnEl, forceFallback });
    }
  }

  function getCurrentRank() {
    const count = state.learned.size;
    let rank = DATA.ranks[0], nextRank = null;
    for (let i = 0; i < DATA.ranks.length; i++) {
      if (count >= DATA.ranks[i].min) { rank = DATA.ranks[i]; nextRank = DATA.ranks[i + 1] || null; }
    }
    return { rank, nextRank };
  }

  function updateRankUI() {
    const { rank, nextRank } = getCurrentRank();
    const total = DATA.terms.length;
    const count = state.learned.size;
    const pct = Math.round((count / total) * 100);

    document.getElementById('rank-count').textContent = `${count}/${total}`;
    document.getElementById('rank-name').textContent = rank.title;
    document.getElementById('hero-progress-label').textContent = `${count} / ${total} 已解鎖（${pct}%）`;
    document.getElementById('hero-progress-next').textContent = nextRank
      ? `仲差 ${nextRank.min - count} 個 → ${nextRank.title}`
      : '👑 全能老總解鎖！';
    document.getElementById('hero-progress-fill').style.width = `${pct}%`;
    document.getElementById('hero-saved-count').textContent = state.saved.size;

    const ladder = document.getElementById('career-ladder');
    if (ladder) {
      const shortNames = ['白紙AE', '實習生', 'SE', '科文級', '老總'];
      ladder.innerHTML = DATA.ranks.map((r, i) => {
        const reached = count >= r.min;
        const isCurrent = rank.title === r.title;
        return `<div class="ladder-step ${reached ? 'reached' : ''} ${isCurrent ? 'current' : ''}">${isCurrent ? '⛑️' : (reached ? '✓' : '')}${shortNames[i]}</div>`;
      }).join('');
    }
  }

  function toggleLearned(id, e) {
    if (e) e.stopPropagation();
    const prevRank = getCurrentRank().rank.title;
    const added = !state.learned.has(id);
    if (added) state.learned.add(id);
    else state.learned.delete(id);
    persist();
    updateRankUI();
    const newRank = getCurrentRank().rank.title;
    if (added && newRank !== prevRank) {
      sfx()?.playRankUp();
      launchConfetti(48, e?.currentTarget);
      spawnFloatingXP('🎉 升職！' + newRank, e?.currentTarget);
      showToast('🎉 恭喜升職為「' + newRank + '」！');
    } else if (added) {
      sfx()?.playLearn();
      launchConfetti(14, e?.currentTarget);
      spawnFloatingXP('+1 經驗!', e?.currentTarget);
    } else {
      sfx()?.playTap();
    }
    renderCurrentMode();
    if (state.activeTermId === id) renderModal(id);
  }

  function toggleSaved(id, e) {
    if (e) e.stopPropagation();
    const added = !state.saved.has(id);
    if (added) state.saved.add(id);
    else state.saved.delete(id);
    persist();
    updateRankUI();
    sfx()?.playChip();
    if (added) spawnFloatingXP('★ 已收藏', e?.currentTarget);
    renderCurrentMode();
    if (state.activeTermId === id) renderModal(id);
  }

  function getFilteredTerms() {
    const q = state.search.trim().toLowerCase();
    return DATA.terms.filter(t => {
      if (state.category !== 'all' && t.category !== state.category) return false;
      if (state.statusFilter === 'essential' && t.level !== 'essential') return false;
      if (state.statusFilter === 'saved' && !state.saved.has(t.id)) return false;
      if (state.statusFilter === 'unlearned' && state.learned.has(t.id)) return false;
      if (!q) return true;
      return [t.slang, t.aka, t.jyutping, t.english, t.formal, t.literal].join(' ').toLowerCase().includes(q);
    });
  }

  function renderCategoryChips() {
    const el = document.getElementById('category-chips');
    if (!el) return;
    el.innerHTML = DATA.categories.map(c => {
      const count = c.id === 'all' ? DATA.terms.length : DATA.terms.filter(t => t.category === c.id).length;
      return `<button type="button" class="cat-chip ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}" style="--chip-color:${c.color || '#D97706'}"><span>${c.icon} ${c.label}</span><span class="chip-count">${count}</span></button>`;
    }).join('');
    el.querySelectorAll('.cat-chip').forEach(btn => {
      btn.addEventListener('click', () => { sfx()?.playChip(); state.category = btn.dataset.cat; renderCategoryChips(); renderBrowse(); });
    });
  }

  function attachCardTilt() {
    // Pure CSS hover lift + glossy sheen handles card motion cleanly without breaking click hit-testing
  }

  function renderBrowse() {
    document.querySelectorAll('[data-status]').forEach(btn => btn.classList.toggle('active', btn.dataset.status === state.statusFilter));
    document.querySelectorAll('[data-view]').forEach(btn => btn.classList.toggle('active', btn.dataset.view === state.viewMode));
    document.getElementById('search-clear')?.classList.toggle('hidden', !state.search);

    const grid = document.getElementById('cards-container');
    if (!grid) return;
    const terms = getFilteredTerms();

    if (!terms.length) {
      grid.className = '';
      grid.innerHTML = `<div class="empty-state"><p style="font-weight:900;margin:0 0 10px;">搵唔到術語 🧐</p><button type="button" class="primary-btn" id="reset-filters-btn">重設篩選</button></div>`;
      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        state.category = 'all'; state.search = ''; state.statusFilter = 'all';
        document.getElementById('search-input').value = '';
        renderCategoryChips(); renderBrowse();
      });
      return;
    }

    if (state.viewMode === 'list') {
      grid.className = 'cards-list';
      grid.innerHTML = terms.map((t, idx) => {
        const isLearned = state.learned.has(t.id), isSaved = state.saved.has(t.id);
        const cat = CAT_MAP.get(t.category) || { icon: '🔥', label: '', color: '#D97706' };
        return `
          <article class="list-row" style="--i:${idx};--cat-color:${cat.color}" data-id="${t.id}" tabindex="0" role="button">
            <div class="list-thumb">${getMediaHTML(t)}</div>
            <div style="min-width:0;">
              <div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:6px;">
                <span class="level-badge cat-pill" style="--cat-color:${cat.color};font-size:0.68rem;">${cat.icon} ${cat.label}</span>
                <strong style="font-size:1.05rem;">${esc(t.slang)}</strong>
                <span class="jyutping-tag" style="font-size:0.74rem;">${esc(t.jyutping)}</span>
                <span class="english-term" style="font-size:0.82rem;">${esc(t.english)}</span>
              </div>
              <div style="font-size:0.76rem;color:var(--ink-muted);margin-top:2px;">💬 ${esc(t.shortHook || t.literal)}</div>
            </div>
            <div class="list-actions">
              <button type="button" class="speak-mini" data-speak="${esc(t.slang)}" data-clip="term_${t.id}">🔊</button>
              <button type="button" class="speak-mini" data-save="${t.id}">${isSaved ? '★' : '☆'}</button>
              <button type="button" class="speak-mini" data-learn="${t.id}">${isLearned ? '✓' : '+'}</button>
            </div>
          </article>`;
      }).join('');
    } else {
      grid.className = 'cards-grid';
      grid.innerHTML = terms.map((t, idx) => {
        const isLearned = state.learned.has(t.id), isSaved = state.saved.has(t.id);
        const lvl = DATA.levels[t.level];
        const cat = CAT_MAP.get(t.category) || { icon: '🔥', label: '', color: '#D97706' };
        return `
          <article class="slang-card" style="--i:${idx};--cat-color:${cat.color}" data-id="${t.id}" tabindex="0" role="button" aria-label="${esc(t.slang)}">
            <div class="card-media">
              ${getMediaHTML(t)}
              <div class="card-overlay-top">
                <div class="badge-stack">
                  <span class="level-badge cat-pill" style="--cat-color:${cat.color}">${cat.icon} ${cat.label}</span>
                  ${t.level === 'essential' ? `<span class="level-badge essential">⭐ ${lvl.zh}</span>` : ''}
                </div>
                <div class="card-corner-btns">
                  <button type="button" class="circle-action ${isSaved ? 'is-saved' : ''}" data-save="${t.id}" title="收藏">${isSaved ? '★' : '☆'}</button>
                  <button type="button" class="circle-action ${isLearned ? 'is-learned' : ''}" data-learn="${t.id}" title="已學會">${isLearned ? '✓' : '+'}</button>
                </div>
              </div>
            </div>
            <div class="card-body">
              <div class="card-top-line">
                <h3 class="card-slang">${esc(t.slang)}</h3>
                <button type="button" class="speak-mini" data-speak="${esc(t.slang)}" data-clip="term_${t.id}" title="聽讀音">🔊</button>
              </div>
              <div class="card-meta-line">
                <span class="jyutping-tag">${esc(t.jyutping)}</span>
                <span class="english-term">${esc(t.english)}</span>
              </div>
              <div class="card-pun-pill">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">💬 「${esc(t.literal)}」</span>
                <span class="card-arrow">→</span>
              </div>
            </div>
          </article>`;
      }).join('');
      attachCardTilt(grid);
    }

    grid.querySelectorAll('[data-id]').forEach(card => {
      const id = card.dataset.id;
      card.addEventListener('click', () => { sfx()?.playTap(); openModal(id); });
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sfx()?.playTap(); openModal(id); } });
    });
    grid.querySelectorAll('[data-learn]').forEach(btn => btn.addEventListener('click', e => toggleLearned(btn.dataset.learn, e)));
    grid.querySelectorAll('[data-save]').forEach(btn => btn.addEventListener('click', e => toggleSaved(btn.dataset.save, e)));
    grid.querySelectorAll('[data-speak]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); speakCantonese(btn.dataset.speak, btn.dataset.clip, false, btn); }));
  }

  function openModal(id) {
    state.activeTermId = id;
    state.modalTab = 'dialogue';
    renderModal(id);
    const backdrop = document.getElementById('detail-modal');
    backdrop?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    state.activeTermId = null;
    document.getElementById('detail-modal')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderModal(id) {
    const term = DATA.terms.find(t => t.id === id);
    const content = document.getElementById('modal-content');
    if (!term || !content) return;

    const list = getFilteredTerms();
    const navList = list.some(x => x.id === id) ? list : DATA.terms;
    const idx = navList.findIndex(x => x.id === id);
    const prevTerm = navList[(idx - 1 + navList.length) % navList.length];
    const nextTerm = navList[(idx + 1) % navList.length];
    const isLearned = state.learned.has(term.id), isSaved = state.saved.has(term.id);
    const relatedTerms = (term.related || []).map(rid => DATA.terms.find(x => x.id === rid)).filter(Boolean);
    const cat = CAT_MAP.get(term.category) || { icon: '🔥', label: '', color: '#D97706' };

    let tabBody = '';
    if (state.modalTab === 'dialogue') {
      tabBody = `
        <div class="detail-block">
          <div class="dialogue-box" style="border-left-color:${cat.color}">
            <div class="dialogue-speaker" style="color:${cat.color}">${esc(term.dialogue.speaker)}</div>
            <p class="dialogue-yue">${esc(term.dialogue.cantonese)}</p>
            <p class="dialogue-en">${esc(term.dialogue.english)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;">
              <button type="button" class="primary-btn" id="modal-speak-dialogue" style="padding:6px 12px;font-size:0.78rem;">${window.HKSiteVoice?.hasCustomClip('dlg_' + term.id) ? '🧑🏻 播你把聲' : '🎙️ 聽地盤佬讀對白'}</button>
              <button type="button" class="speak-mini" id="modal-record-dialogue">🔴 錄我把聲</button>
            </div>
          </div>
        </div>`;
    } else if (state.modalTab === 'origin') {
      tabBody = `<div class="detail-block"><h3>💡 點解咁叫？</h3><p>${esc(term.origin)}</p></div>`;
    } else if (state.modalTab === 'intro') {
      tabBody = `<div class="detail-block"><h3>📐 工程解說 · 書面語：${esc(term.formal)}</h3><p>${esc(term.intro)}</p></div>`;
    } else {
      tabBody = `<div class="tip-block"><h3 style="margin:0 0 6px;font-size:0.92rem;font-weight:900;">🦺 啱啱入行生存貼士</h3><p style="margin:0;font-size:0.9rem;">${esc(term.proTip)}</p></div>`;
    }

    content.innerHTML = `
      <div class="modal-hero" style="border-top:5px solid ${cat.color}">
        <div class="modal-image-box">${getMediaHTML(term)}</div>
        <div>
          <span class="level-badge cat-pill" style="--cat-color:${cat.color};display:inline-block;margin-bottom:4px;">${cat.icon} ${cat.label}</span>
          <h2 class="modal-title">${esc(term.slang)}</h2>
          <p style="margin:4px 0 8px;font-size:0.84rem;font-weight:800;color:var(--ink-secondary);">${esc(term.shortHook || '')}</p>
          <div class="modal-kv-grid">
            <div class="kv-box"><div class="kv-label">粵拼</div><div class="kv-val" style="font-family:monospace;">${esc(term.jyutping)}</div></div>
            <div class="kv-box"><div class="kv-label">English</div><div class="kv-val" style="color:var(--blueprint);">${esc(term.english)}</div></div>
            <div class="kv-box"><div class="kv-label">書面語</div><div class="kv-val">${esc(term.formal)}</div></div>
            <div class="kv-box"><div class="kv-label">字面</div><div class="kv-val">「${esc(term.literal)}」</div></div>
          </div>
          <div class="modal-actions">
            <button type="button" class="primary-btn" id="modal-speak-btn">🔊 讀音</button>
            <button type="button" class="secondary-btn ${isLearned ? 'learned' : ''}" id="modal-learn-btn">${isLearned ? '✓ 已學識' : '+ 學會'}</button>
            <button type="button" class="secondary-btn ${isSaved ? 'saved' : ''}" id="modal-save-btn">${isSaved ? '★ 已收藏' : '☆ 收藏'}</button>
            <button type="button" class="secondary-btn" id="modal-copy-btn">📋</button>
          </div>
        </div>
      </div>

      <div class="modal-tabs" role="tablist">
        <button type="button" class="modal-tab-btn ${state.modalTab === 'dialogue' ? 'active' : ''}" data-mtab="dialogue">🗣️ 地盤對白</button>
        <button type="button" class="modal-tab-btn ${state.modalTab === 'origin' ? 'active' : ''}" data-mtab="origin">💡 點解咁叫</button>
        <button type="button" class="modal-tab-btn ${state.modalTab === 'intro' ? 'active' : ''}" data-mtab="intro">📐 工程解說</button>
        <button type="button" class="modal-tab-btn ${state.modalTab === 'tip' ? 'active' : ''}" data-mtab="tip">🦺 入行貼士</button>
      </div>

      <div class="modal-sections">
        ${tabBody}
        ${relatedTerms.length ? `
          <div class="related-chips">
            ${relatedTerms.map(rt => `<button type="button" class="related-chip" data-jump="${rt.id}">🔗 ${esc(rt.slang)}</button>`).join('')}
          </div>` : ''}
      </div>

      <div class="modal-footer-nav">
        <button type="button" class="secondary-btn" id="modal-prev-btn">← ${esc(prevTerm.slang)}</button>
        <span style="font-size:0.78rem;color:var(--ink-muted);font-weight:800;">${idx + 1} / ${navList.length}</span>
        <button type="button" class="secondary-btn" id="modal-next-btn">${esc(nextTerm.slang)} →</button>
      </div>`;

    content.querySelectorAll('[data-mtab]').forEach(btn => btn.addEventListener('click', () => { sfx()?.playChip(); state.modalTab = btn.dataset.mtab; renderModal(id); }));
    document.getElementById('modal-speak-btn')?.addEventListener('click', e => speakCantonese(term.slang, 'term_' + term.id, false, e.currentTarget));
    document.getElementById('modal-speak-dialogue')?.addEventListener('click', e => speakCantonese(term.dialogue.cantonese, 'dlg_' + term.id, true, e.currentTarget));
    document.getElementById('modal-record-dialogue')?.addEventListener('click', () => {
      sfx()?.playTap(); closeModal(); state.studioFilter = 'dialogues'; setMode('studio');
      setTimeout(() => document.getElementById('studio-row-dlg_' + term.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    });
    document.getElementById('modal-learn-btn')?.addEventListener('click', e => toggleLearned(term.id, e));
    document.getElementById('modal-save-btn')?.addEventListener('click', e => toggleSaved(term.id, e));
    document.getElementById('modal-copy-btn')?.addEventListener('click', () => {
      sfx()?.playChip();
      const txt = applySpice(`【地盤通】${term.slang} (${term.jyutping}) = ${term.english}\n對白：${term.dialogue.cantonese}`);
      navigator.clipboard?.writeText(txt).then(() => showToast('📋 已複製筆記！'));
    });
    document.getElementById('modal-prev-btn')?.addEventListener('click', () => { sfx()?.playTap(); openModal(prevTerm.id); });
    document.getElementById('modal-next-btn')?.addEventListener('click', () => { sfx()?.playTap(); openModal(nextTerm.id); });
    content.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => { sfx()?.playTap(); openModal(btn.dataset.jump); }));
  }

  function renderSurvivalKit() {
    const root = document.getElementById('kit-view');
    if (!root) return;
    const kit = DATA.survivalKit;
    const aq = state.acronymQuery.trim().toLowerCase();
    const filteredAcronyms = kit.acronyms.filter(a => !aq || `${a.code} ${a.full} ${a.zh}`.toLowerCase().includes(aq));

    root.innerHTML = `
      <div class="kit-grid">
        <section class="kit-panel" style="border-top:4px solid #DC2626;">
          <h2>🌶️ 地盤「問候語」翻譯機（撳卡片秒翻人話！）</h2>
          <p class="kit-intro">點任何一句爆粗對白，即時彈出真實意思同神級回應 👇</p>
          <div class="swear-grid">
            ${(kit.swearDecoder || []).map((s, sIdx) => {
              const rev = state.revealedSwears.has(sIdx);
              return `
                <div class="swear-flip ${rev ? 'revealed' : ''}" data-sidx="${sIdx}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <span style="font-size:0.75rem;font-weight:900;color:var(--danger);">${esc(s.speaker)}</span>
                    <button type="button" class="speak-mini" data-phrase="${esc(s.raw)}" data-clip="swear_${sIdx}" data-radio="1">🎙️ 聽原聲</button>
                  </div>
                  <div style="font-size:0.96rem;font-weight:900;line-height:1.4;">${esc(s.raw)}</div>
                  <div style="font-size:0.75rem;font-weight:800;color:var(--accent-hover);">${rev ? '▲ 收起翻譯' : '👆 撳一下翻譯人話'}</div>
                  <div class="swear-decode-panel">
                    <div style="font-size:0.82rem;color:var(--blueprint);font-weight:800;">📐 ${esc(s.actual)}</div>
                    <div style="font-size:0.81rem;color:var(--success);font-weight:700;">✅ ${esc(s.reply)}</div>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </section>

        <section class="kit-panel" style="border-top:4px solid #EA580C;">
          <h2>🔥 稱呼禮儀 · 切忌踩雷！</h2>
          <div class="etiquette-list">
            ${kit.etiquette.map(item => `
              <div class="etiquette-item">
                <div style="font-weight:900;font-size:0.92rem;">${esc(item.who)}</div>
                <div class="etiquette-tags">
                  <span class="tag-good">✓ ${esc(item.say)}</span>
                  <span class="tag-bad">✕ ${esc(item.avoid)}</span>
                </div>
                ${item.roast ? `<div class="roast-box">${esc(item.roast)}</div>` : ''}
              </div>`).join('')}
          </div>
        </section>

        <section class="kit-panel" style="border-top:4px solid #0284C7;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
            <h2 style="margin:0;">🔤 20 個必識縮寫</h2>
            <input type="search" id="acronym-search" class="search-input" style="max-width:220px;padding:7px 11px;" placeholder="篩選 VO / ELS / BD..." value="${esc(state.acronymQuery)}" />
          </div>
          <div class="acronyms-grid">
            ${filteredAcronyms.map(a => `
              <div class="acronym-card">
                <div class="acronym-top"><span class="acronym-code">${esc(a.code)}</span><span class="acronym-cat">${esc(a.cat)}</span></div>
                <div style="font-size:0.82rem;font-weight:800;">${esc(a.zh)}</div>
              </div>`).join('')}
          </div>
        </section>

        <section class="kit-panel" style="border-top:4px solid #F59E0B;">
          <h2>⛑️ 安全帽顏色</h2>
          <div class="helmet-grid">
            ${kit.helmets.map(h => `
              <div class="helmet-card">
                <div class="helmet-head"><span class="helmet-swatch" style="background:${h.color};border-color:${h.border};"></span><strong>${esc(h.name)}</strong></div>
                <div style="font-size:0.8rem;font-weight:700;">${esc(h.roles)}</div>
              </div>`).join('')}
          </div>
        </section>

        <section class="kit-panel" style="border-top:4px solid #0D9488;">
          <h2>💬 6 句萬能生存金句</h2>
          <div class="etiquette-list">
            ${kit.phrases.map((p, idx) => `
              <div class="phrase-item">
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:900;font-size:0.93rem;">${idx + 1}. ${esc(p.cantonese)}</div>
                  <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:2px;">${esc(p.when)}</div>
                </div>
                <button type="button" class="speak-mini" data-phrase="${esc(p.cantonese)}" data-clip="phrase_${idx}">🔊</button>
              </div>`).join('')}
          </div>
        </section>
      </div>`;

    root.querySelectorAll('.swear-flip').forEach(card => {
      card.addEventListener('click', e => {
        if (e.target.closest('button')) return;
        const i = Number(card.dataset.sidx);
        if (state.revealedSwears.has(i)) { state.revealedSwears.delete(i); sfx()?.playTap(); }
        else { state.revealedSwears.add(i); sfx()?.playBoing(); }
        card.classList.toggle('revealed');
        renderSurvivalKit();
      });
    });
    const aInp = document.getElementById('acronym-search');
    if (aInp) {
      aInp.addEventListener('input', e => {
        state.acronymQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderSurvivalKit();
        const n = document.getElementById('acronym-search');
        if (n) { n.focus(); n.setSelectionRange(pos, pos); }
      });
    }
    root.querySelectorAll('[data-phrase]').forEach(btn => {
      btn.addEventListener('click', e => { e.stopPropagation(); speakCantonese(btn.dataset.phrase, btn.dataset.clip, btn.dataset.radio === '1', btn); });
    });
  }

  function getFlashcardDeck() {
    const byId = new Map(DATA.terms.map(t => [t.id, t]));
    return state.flashOrder.map(id => byId.get(id)).filter(Boolean).filter(t => {
      if (state.flashCategory === 'all') return true;
      if (state.flashCategory === 'unlearned') return !state.learned.has(t.id);
      if (state.flashCategory === 'saved') return state.saved.has(t.id);
      return t.category === state.flashCategory;
    });
  }

  function renderFlashcards() {
    const root = document.getElementById('flashcards-view');
    if (!root) return;
    const deck = getFlashcardDeck();
    const ctrl = `
      <div class="flashcard-controls">
        <select id="flash-cat-select" class="icon-btn">
          <option value="all" ${state.flashCategory === 'all' ? 'selected' : ''}>📚 全部 (${DATA.terms.length})</option>
          <option value="unlearned" ${state.flashCategory === 'unlearned' ? 'selected' : ''}>🆕 未學 (${DATA.terms.length - state.learned.size})</option>
          <option value="saved" ${state.flashCategory === 'saved' ? 'selected' : ''}>🔖 收藏 (${state.saved.size})</option>
          ${DATA.categories.filter(c => c.id !== 'all').map(c => `<option value="${c.id}" ${state.flashCategory === c.id ? 'selected' : ''}>${c.icon} ${c.label}</option>`).join('')}
        </select>
        <div style="display:flex;gap:6px;">
          <button type="button" class="icon-btn" id="flash-shuffle-btn">🔀 洗牌</button>
          <button type="button" class="icon-btn" id="flash-dir-btn">${state.flashDirection === 'yue-en' ? '粵 → 英' : '英 → 粵'}</button>
        </div>
      </div>`;

    if (!deck.length) {
      root.innerHTML = `<div class="flashcard-wrap">${ctrl}<div class="empty-state"><button type="button" class="primary-btn" id="flash-show-all">顯示全部閃卡</button></div></div>`;
      bindFlashEvents();
      document.getElementById('flash-show-all')?.addEventListener('click', () => { sfx()?.playChip(); state.flashCategory = 'all'; state.flashIndex = 0; renderFlashcards(); });
      return;
    }

    if (state.flashIndex >= deck.length) state.flashIndex = 0;
    const term = deck[state.flashIndex];
    const isLearned = state.learned.has(term.id), isSaved = state.saved.has(term.id);
    const yueFirst = state.flashDirection === 'yue-en';
    const cat = CAT_MAP.get(term.category) || { icon: '🔥', label: '', color: '#D97706' };

    root.innerHTML = `
      <div class="flashcard-wrap">
        ${ctrl}
        <div class="progress-track"><div class="progress-fill" style="width:${Math.round(((state.flashIndex + 1) / deck.length) * 100)}%"></div></div>
        <div class="flashcard-stage ${state.flashFlipped ? 'flipped' : ''}" id="flash-stage" tabindex="0" role="button">
          <div class="flashcard-inner">
            <div class="flash-face flash-front" style="border-top:5px solid ${cat.color}">
              <span class="level-badge cat-pill" style="--cat-color:${cat.color}">${cat.icon} ${cat.label}</span>
              <div class="flash-img">${getMediaHTML(term)}</div>
              ${yueFirst ? `<h2 class="flash-big">${esc(term.slang)}</h2><span class="jyutping-tag">${esc(term.jyutping)}</span><button type="button" class="speak-mini" id="flash-speak-front">🔊 聽讀音</button>`
                         : `<h2 class="flash-big" style="font-size:1.55rem;color:var(--blueprint);">${esc(term.english)}</h2>`}
              <div style="font-size:0.76rem;color:var(--ink-muted);">點擊翻卡 ↻</div>
            </div>
            <div class="flash-face flash-back" style="border-top:5px solid ${cat.color}">
              <div>
                <h2 style="margin:0;font-size:1.45rem;font-weight:900;">${esc(term.slang)} <span class="jyutping-tag" style="font-size:0.78rem;">${esc(term.jyutping)}</span></h2>
                <div style="font-size:0.95rem;font-weight:800;color:var(--blueprint);margin-top:4px;">${esc(term.english)} · 「${esc(term.literal)}」</div>
              </div>
              <div class="dialogue-box" style="border-left-color:${cat.color}">
                <div class="dialogue-speaker" style="color:${cat.color}">${esc(term.dialogue.speaker)}</div>
                <p class="dialogue-yue" style="font-size:0.92rem;">${esc(term.dialogue.cantonese)}</p>
              </div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">💡 ${esc(term.origin)}</div>
            </div>
          </div>
        </div>
        <div class="flash-nav">
          <button type="button" class="secondary-btn" id="flash-prev">←</button>
          <div style="display:flex;gap:6px;">
            <button type="button" class="secondary-btn ${isSaved ? 'saved' : ''}" id="flash-save-btn">${isSaved ? '★' : '☆'}</button>
            <button type="button" class="${isLearned ? 'secondary-btn learned' : 'primary-btn'}" id="flash-mark-learned">${isLearned ? '✓ 已學識' : '✓ 識咗！'}</button>
          </div>
          <button type="button" class="secondary-btn" id="flash-next">→</button>
        </div>
      </div>`;
    bindFlashEvents(deck, term);
  }

  function bindFlashEvents(deck = [], term = null) {
    document.getElementById('flash-cat-select')?.addEventListener('change', e => { sfx()?.playChip(); state.flashCategory = e.target.value; state.flashIndex = 0; state.flashFlipped = false; renderFlashcards(); });
    document.getElementById('flash-shuffle-btn')?.addEventListener('click', () => {
      sfx()?.playFlip();
      for (let i = state.flashOrder.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [state.flashOrder[i], state.flashOrder[j]] = [state.flashOrder[j], state.flashOrder[i]]; }
      state.flashIndex = 0; state.flashFlipped = false; showToast('🔀 洗牌完成！'); renderFlashcards();
    });
    document.getElementById('flash-dir-btn')?.addEventListener('click', () => { sfx()?.playChip(); state.flashDirection = state.flashDirection === 'yue-en' ? 'en-yue' : 'yue-en'; state.flashFlipped = false; renderFlashcards(); });
    if (!term) return;
    document.getElementById('flash-stage')?.addEventListener('click', e => { if (e.target.closest('button')) return; sfx()?.playFlip(); state.flashFlipped = !state.flashFlipped; document.getElementById('flash-stage')?.classList.toggle('flipped', state.flashFlipped); });
    document.getElementById('flash-speak-front')?.addEventListener('click', e => { e.stopPropagation(); speakCantonese(term.slang, 'term_' + term.id, false, e.currentTarget); });
    document.getElementById('flash-prev')?.addEventListener('click', () => { sfx()?.playTap(); state.flashIndex = (state.flashIndex - 1 + deck.length) % deck.length; state.flashFlipped = false; renderFlashcards(); });
    document.getElementById('flash-next')?.addEventListener('click', () => { sfx()?.playTap(); state.flashIndex = (state.flashIndex + 1) % deck.length; state.flashFlipped = false; renderFlashcards(); });
    document.getElementById('flash-mark-learned')?.addEventListener('click', e => toggleLearned(term.id, e));
    document.getElementById('flash-save-btn')?.addEventListener('click', e => toggleSaved(term.id, e));
  }

  function startQuiz(len) {
    sfx()?.playChip();
    const pool = DATA.quiz.map((q, origIdx) => ({ ...q, origIdx }));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    state.quizLength = len; state.quizQuestions = pool.slice(0, len);
    state.quizIndex = 0; state.quizScore = 0; state.quizStreak = 0; state.quizMascot = 'idle';
    state.quizMistakes = []; state.quizAnswered = false; state.quizDone = false; state.quizStarted = true;
    renderQuiz();
  }

  function renderQuiz() {
    const root = document.getElementById('quiz-view');
    if (!root) return;

    if (!state.quizStarted) {
      root.innerHTML = `
        <div class="quiz-wrap">
          <div class="quiz-card" style="text-align:center;border-top:5px solid #E11D48;">
            <div style="font-size:3.2rem;margin-bottom:4px;" class="mascot-happy">👷🏻‍♂️</div>
            <h2 style="margin:0 0 6px;font-size:1.5rem;font-weight:900;">香港地盤爆笑實戰 Q&amp;A</h2>
            <p style="margin:0 0 18px;color:var(--ink-muted);font-size:0.88rem;">土木・機電・裝修真實地獄題！小心分辨邊啲粗口係「秒死地雷」、邊啲反而係「救命答案」😂</p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="quiz-cta-btn" id="start-quiz-8">⚡ 8 題速戰 →</button>
              <button type="button" class="secondary-btn" id="start-quiz-all">🏆 ${DATA.quiz.length} 題終極考 →</button>
            </div>
          </div>
        </div>`;
      document.getElementById('start-quiz-8')?.addEventListener('click', () => startQuiz(8));
      document.getElementById('start-quiz-all')?.addEventListener('click', () => startQuiz(DATA.quiz.length));
      return;
    }

    const questions = state.quizQuestions;
    if (state.quizDone) {
      const pct = Math.round((state.quizScore / questions.length) * 100);
      const verdict = pct >= 88 ? '👑 傳說級老總！' : pct >= 65 ? '🦺 獨當一面 SE！' : '📐 醒目實習生！';
      root.innerHTML = `
        <div class="quiz-wrap">
          <div class="quiz-card" style="text-align:center;border-top:5px solid #0D9488;">
            <div style="font-size:3.4rem;" class="mascot-happy">${pct >= 75 ? '🏆' : '⛑️'}</div>
            <h2 style="margin:6px 0 4px;font-size:1.6rem;font-weight:900;">${state.quizScore} / ${questions.length}（${pct}%）· ${verdict}</h2>
            <div style="display:flex;justify-content:center;gap:8px;margin:16px 0;">
              <button type="button" class="primary-btn" id="quiz-restart">再戰一次</button>
              <button type="button" class="secondary-btn" id="quiz-back-browse">返回圖鑑</button>
            </div>
            ${state.quizMistakes.length ? `
              <div style="text-align:left;border-top:1px solid var(--border);padding-top:14px;display:grid;gap:8px;">
                ${state.quizMistakes.map(m => `<div class="detail-block" style="padding:10px 12px;"><div style="font-size:0.82rem;font-weight:800;">${esc(m.q.question)}</div><div style="font-size:0.8rem;color:var(--success);font-weight:800;margin-top:3px;">✓ ${esc(m.q.options[m.q.answer])}</div></div>`).join('')}
              </div>` : ''}
          </div>
        </div>`;
      document.getElementById('quiz-restart')?.addEventListener('click', () => { sfx()?.playTap(); state.quizStarted = false; renderQuiz(); });
      document.getElementById('quiz-back-browse')?.addEventListener('click', () => setMode('browse'));
      return;
    }

    const q = questions[state.quizIndex];
    const mascotFace = state.quizMascot === 'happy' ? '🤩' : state.quizMascot === 'panic' ? '😱' : '👷🏻‍♂️';
    const mascotCls = state.quizMascot === 'happy' ? 'mascot-happy' : state.quizMascot === 'panic' ? 'mascot-panic' : '';
    const mascotMsg = state.quizMascot === 'happy' ? '好醒目襟撈！' : state.quizMascot === 'panic' ? '大鑊！踩地雷啦！' : `第 ${state.quizIndex + 1} / ${questions.length} 題`;

    root.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-card" style="border-top:5px solid #7C3AED;">
          <div class="quiz-mascot-bar">
            <div class="mascot-bubble"><span class="mascot-emoji ${mascotCls}" id="quiz-mascot">${mascotFace}</span><span>${mascotMsg}</span></div>
            <div style="font-size:0.82rem;font-weight:900;">${state.quizStreak >= 2 ? `<span class="streak-badge">🔥 連啱 ${state.quizStreak}</span> ` : ''}${state.quizScore} 分</div>
          </div>
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${((state.quizIndex + (state.quizAnswered ? 1 : 0)) / questions.length) * 100}%"></div></div>
          <div class="quiz-scenario">
            ${esc(q.scenario)}
            <div style="margin-top:7px;"><button type="button" class="speak-mini" id="quiz-speak-btn">🎙️ 聽現場聲</button></div>
          </div>
          <h3 style="margin:0;font-size:1.02rem;font-weight:900;">${esc(q.question)}</h3>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `<button type="button" class="quiz-opt" data-opt="${i}"><strong>${String.fromCharCode(65 + i)}.</strong> ${esc(opt)}</button>`).join('')}
          </div>
          <div id="quiz-feedback" class="quiz-feedback hidden"></div>
        </div>
      </div>`;

    document.getElementById('quiz-speak-btn')?.addEventListener('click', e => speakCantonese(q.scenario, 'quiz_' + q.origIdx, true, e.currentTarget));
    const optBtns = root.querySelectorAll('.quiz-opt');
    optBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = Number(btn.dataset.opt);
        const isCorrect = chosen === q.answer;
        const mEl = document.getElementById('quiz-mascot');
        if (isCorrect) {
          state.quizScore += 1; state.quizStreak += 1; state.quizMascot = 'happy';
          sfx()?.playCorrect();
          launchConfetti(24, btn); spawnFloatingXP('+1 醒目!', btn);
          if (mEl) { mEl.textContent = '🤩'; mEl.className = 'mascot-emoji mascot-happy'; }
        } else {
          state.quizStreak = 0; state.quizMascot = 'panic'; state.quizMistakes.push({ q, chosen });
          sfx()?.playWrong();
          if (mEl) { mEl.textContent = '😱'; mEl.className = 'mascot-emoji mascot-panic'; }
        }
        optBtns.forEach((b, idx) => { b.disabled = true; if (idx === q.answer) b.classList.add('correct'); else if (idx === chosen) b.classList.add('wrong'); });
        const fb = document.getElementById('quiz-feedback');
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = `<div style="font-weight:900;margin-bottom:5px;color:${isCorrect ? 'var(--success)' : 'var(--danger)'};">${isCorrect ? '✅ 答啱晒！' : '❌ 中伏啦！'}</div><p style="margin:0 0 10px;">${esc(q.explanation)}</p><button type="button" class="primary-btn" id="quiz-next-btn">${state.quizIndex + 1 < questions.length ? '下一題 →' : '睇成績 →'}</button>`;
          document.getElementById('quiz-next-btn')?.addEventListener('click', () => {
            sfx()?.playTap();
            if (state.quizIndex + 1 < questions.length) { state.quizIndex += 1; state.quizAnswered = false; state.quizMascot = 'idle'; }
            else { state.quizDone = true; }
            renderQuiz();
            if (state.quizDone && state.quizScore / questions.length >= 0.75) { sfx()?.playRankUp(); launchConfetti(54); }
          });
        }
      });
    });
  }

  function getStudioItems() {
    const items = [];
    DATA.survivalKit.swearDecoder.forEach((s, i) => items.push({ key: 'swear_' + i, group: 'swears', role: s.speaker, title: '🌶️ 問候語 #' + (i + 1), text: s.raw, isRadio: true }));
    DATA.terms.forEach(t => {
      items.push({ key: 'term_' + t.id, group: 'terms', role: '讀音', title: t.slang, text: t.slang, isRadio: false });
      items.push({ key: 'dlg_' + t.id, group: 'dialogues', role: t.dialogue.speaker, title: t.slang + ' 對白', text: t.dialogue.cantonese, isRadio: true });
    });
    DATA.survivalKit.phrases.forEach((p, i) => items.push({ key: 'phrase_' + i, group: 'phrases', role: '金句', title: '金句 #' + (i + 1), text: p.cantonese, isRadio: false }));
    DATA.quiz.forEach((q, i) => items.push({ key: 'quiz_' + i, group: 'quiz', role: '測驗', title: '情景 #' + (i + 1), text: q.scenario, isRadio: true }));
    return items;
  }

  function renderStudio() {
    const root = document.getElementById('studio-view');
    if (!root || !window.HKSiteVoice) return;
    const allItems = getStudioItems(), recCount = window.HKSiteVoice.getCustomCount();
    const tabs = [
      { id: 'swears', label: `🌶️ 問候語 (${DATA.survivalKit.swearDecoder.length})` },
      { id: 'dialogues', label: `🗣️ 對白 (${DATA.terms.length})` },
      { id: 'terms', label: `🧱 讀音 (${DATA.terms.length})` },
      { id: 'phrases', label: `💬 金句 (${DATA.survivalKit.phrases.length})` },
      { id: 'quiz', label: `🎯 測驗 (${DATA.quiz.length})` },
      { id: 'recorded', label: '✅ 已錄 (' + recCount + ')' }
    ];
    const list = allItems.filter(it => state.studioFilter === 'recorded' ? window.HKSiteVoice.hasCustomClip(it.key) : it.group === state.studioFilter);

    root.innerHTML = `
      <div class="kit-grid">
        <section class="kit-panel" style="border-top:4px solid #0D9488;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
            <div>
              <h2 style="margin:0;">🎙️ 自己配音室（${recCount} / ${allItems.length}）</h2>
              <p class="kit-intro" style="margin:2px 0 0;">即場開咪或上載手機錄音，即時變你把真・香港地盤佬聲！</p>
            </div>
            <div style="display:flex;gap:7px;">
              <button type="button" class="primary-btn" id="studio-export-btn">💾 匯出</button>
              <label class="secondary-btn" style="cursor:pointer;">📂 匯入<input type="file" id="studio-import-input" accept=".json" style="display:none;" /></label>
            </div>
          </div>
          <div class="filter-row">${tabs.map(t => `<button type="button" class="cat-chip ${state.studioFilter === t.id ? 'active' : ''}" data-sf="${t.id}" style="--chip-color:#0D9488">${t.label}</button>`).join('')}</div>
        </section>
        <div style="display:grid;gap:9px;">
          ${list.length ? list.map(it => {
            const hasMine = window.HKSiteVoice.hasCustomClip(it.key), isRec = window.HKSiteVoice.isRecordingKey(it.key);
            return `
              <div class="studio-row ${hasMine ? 'is-recorded' : ''} ${isRec ? 'is-recording' : ''}" id="studio-row-${it.key}">
                <div style="flex:1 1 280px;min-width:0;">
                  <div style="display:flex;gap:6px;align-items:center;margin-bottom:3px;"><strong style="font-size:0.84rem;">${esc(it.title)}</strong>${hasMine ? '<span class="tag-good">🧑🏻 你把聲</span>' : ''}</div>
                  <div style="font-size:0.93rem;font-weight:800;">${esc(it.text)}</div>
                </div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                  ${isRec ? `<span class="meter-bar"><span class="meter-fill" id="meter-${it.key}"></span></span>` : ''}
                  <button type="button" class="rec-btn ${isRec ? 'recording' : ''}" data-rec="${it.key}">${isRec ? '⏹ 停' : '🔴 錄音'}</button>
                  <label class="speak-mini" style="cursor:pointer;">📂 上載<input type="file" accept="audio/*" data-upload="${it.key}" style="display:none;" /></label>
                  <button type="button" class="speak-mini" data-preview="${it.key}" data-radio="${it.isRadio ? '1' : '0'}" data-text="${esc(it.text)}">▶</button>
                  ${hasMine ? `<button type="button" class="speak-mini" data-del="${it.key}">🗑️</button>` : ''}
                </div>
              </div>`;
          }).join('') : `<div class="empty-state">暫時未有錄音！揀「🌶️ 問候語」錄第一句啦！</div>`}
        </div>
      </div>`;

    root.querySelectorAll('[data-sf]').forEach(btn => btn.addEventListener('click', () => { sfx()?.playChip(); state.studioFilter = btn.dataset.sf; renderStudio(); }));
    root.querySelectorAll('[data-rec]').forEach(btn => btn.addEventListener('click', () => {
      const key = btn.dataset.rec;
      if (window.HKSiteVoice.isRecordingKey(key)) window.HKSiteVoice.stopRecording();
      else {
        window.HKSiteVoice.startRecording(key, lvl => { const m = document.getElementById('meter-' + key); if (m) m.style.width = Math.round(lvl * 100) + '%'; },
          () => { sfx()?.playLearn(); launchConfetti(14); showToast('🧑🏻 已換成你把聲！'); renderStudio(); }, err => { showToast(err); renderStudio(); });
        setTimeout(() => renderStudio(), 60);
      }
    }));
    root.querySelectorAll('[data-upload]').forEach(inp => inp.addEventListener('change', async e => {
      const f = e.target.files?.[0]; if (!f) return;
      try { await window.HKSiteVoice.saveUploadedFile(inp.dataset.upload, f); sfx()?.playLearn(); launchConfetti(14); showToast('🧑🏻 上載成功！'); renderStudio(); } catch (_) { showToast('上載失敗'); }
    }));
    root.querySelectorAll('[data-preview]').forEach(btn => btn.addEventListener('click', () => speakCantonese(btn.dataset.text, btn.dataset.preview, btn.dataset.radio === '1', btn)));
    root.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', async () => { sfx()?.playTap(); await window.HKSiteVoice.deleteCustomClip(btn.dataset.del); renderStudio(); }));
    document.getElementById('studio-export-btn')?.addEventListener('click', () => {
      if (!window.HKSiteVoice.getCustomCount()) { showToast('未有錄音可匯出'); return; }
      sfx()?.playChip();
      const url = URL.createObjectURL(new Blob([window.HKSiteVoice.exportVoicePack()], { type: 'application/json' }));
      const a = document.createElement('a'); a.href = url; a.download = 'hk-site-slang-my-voice-pack.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    document.getElementById('studio-import-input')?.addEventListener('change', async e => {
      const f = e.target.files?.[0]; if (!f) return;
      try { const n = await window.HKSiteVoice.importVoicePack(await f.text()); sfx()?.playLearn(); showToast('📂 匯入 ' + n + ' 條配音！'); renderStudio(); } catch (_) { showToast('匯入失敗'); }
    });
  }

  function setMode(mode) {
    sfx()?.playChip();
    state.mode = mode;
    document.querySelectorAll('.mode-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.mode === mode));
    ['browse', 'kit', 'flashcards', 'quiz', 'studio'].forEach(m => {
      const el = document.getElementById(m + '-view');
      if (!el) return;
      el.classList.toggle('hidden', m !== mode);
      if (m === mode) { el.classList.remove('view-reveal'); void el.offsetWidth; el.classList.add('view-reveal'); }
    });
    renderCurrentMode();
  }

  function renderCurrentMode() {
    if (state.mode === 'browse') renderBrowse();
    else if (state.mode === 'kit') renderSurvivalKit();
    else if (state.mode === 'flashcards') renderFlashcards();
    else if (state.mode === 'quiz') renderQuiz();
    else if (state.mode === 'studio') renderStudio();
  }

  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    let saved = null; try { saved = localStorage.getItem(STORAGE_THEME); } catch (_) {}
    const theme = saved || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const apply = t => { document.documentElement.setAttribute('data-theme', t); btn.textContent = t === 'dark' ? '☀️' : '🌙'; };
    apply(theme);
    btn.addEventListener('click', () => {
      sfx()?.playTap();
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next); try { localStorage.setItem(STORAGE_THEME, next); } catch (_) {}
    });
  }

  function init() {
    initTheme();
    updateRankUI();
    renderCategoryChips();
    window.HKSiteVoice?.loadAllCustomClips().then(() => { if (state.mode === 'studio') renderStudio(); });

    // Clickable animated diorama hotspots & quick-tap pills with horn SFX!
    document.querySelectorAll('[data-hero-jump]').forEach(g => {
      g.addEventListener('click', () => { sfx()?.playHorn(); openModal(g.dataset.heroJump); });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sfx()?.playHorn(); openModal(g.dataset.heroJump); } });
    });
    document.querySelectorAll('[data-hero-pill]').forEach(b => {
      b.addEventListener('click', () => { sfx()?.playHorn(); openModal(b.dataset.heroPill); });
    });

    const radioBtn = document.getElementById('radio-toggle');
    if (radioBtn && window.HKSiteVoice) {
      const syncR = () => { radioBtn.textContent = window.HKSiteVoice.isRadioMode() ? '🎙️ 對講機' : '🔊 清晰聲'; };
      syncR();
      radioBtn.addEventListener('click', () => { sfx()?.playChip(); window.HKSiteVoice.setRadioMode(!window.HKSiteVoice.isRadioMode()); syncR(); showToast(window.HKSiteVoice.isRadioMode() ? '🎙️ 對講機實景聲' : '🔊 清晰師傅原聲'); });
    }

    const sfxBtn = document.getElementById('sfx-toggle');
    if (sfxBtn && window.HKSiteSFX) {
      const syncF = () => {
        const on = window.HKSiteSFX.isSfxOn();
        sfxBtn.textContent = on ? '🔔 音效' : '🔕 靜音';
        sfxBtn.classList.toggle('sfx-on', on);
      };
      syncF();
      sfxBtn.addEventListener('click', () => {
        const next = !window.HKSiteSFX.isSfxOn();
        window.HKSiteSFX.setSfxOn(next);
        syncF();
        if (next) sfx()?.playLearn();
        showToast(next ? '🔔 互動音效開啟！' : '🔕 已關閉按鈕音效');
      });
    }

    const spiceBtn = document.getElementById('spice-toggle');
    if (spiceBtn) {
      const syncS = () => { spiceBtn.textContent = state.spiceMode ? '🌶️ 原汁版' : '😇 斯文版'; spiceBtn.classList.toggle('spice-on', state.spiceMode); };
      syncS();
      spiceBtn.addEventListener('click', () => {
        sfx()?.playBoing();
        state.spiceMode = !state.spiceMode; syncS(); renderCurrentMode();
        if (state.activeTermId) renderModal(state.activeTermId);
        showToast(state.spiceMode ? '🌶️ 原汁地盤版' : '😇 寫字樓斯文版');
      });
    }

    document.querySelectorAll('.mode-tab').forEach(tab => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
    document.getElementById('hero-random-btn')?.addEventListener('click', () => { sfx()?.playFlip(); openModal(DATA.terms[Math.floor(Math.random() * DATA.terms.length)].id); });
    document.getElementById('hero-quiz-btn')?.addEventListener('click', () => setMode('quiz'));
    document.getElementById('hero-saved-btn')?.addEventListener('click', () => { sfx()?.playChip(); state.statusFilter = 'saved'; state.category = 'all'; renderCategoryChips(); renderBrowse(); });

    const searchInput = document.getElementById('search-input');
    searchInput?.addEventListener('input', e => { state.search = e.target.value; renderBrowse(); });
    document.getElementById('search-clear')?.addEventListener('click', () => { sfx()?.playTap(); state.search = ''; if (searchInput) searchInput.value = ''; renderBrowse(); });
    document.querySelectorAll('[data-status]').forEach(btn => btn.addEventListener('click', () => { sfx()?.playChip(); state.statusFilter = btn.dataset.status; renderBrowse(); }));
    document.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => { sfx()?.playChip(); state.viewMode = btn.dataset.view; renderBrowse(); }));

    const backdrop = document.getElementById('detail-modal');
    backdrop?.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
    document.getElementById('modal-close-btn')?.addEventListener('click', () => { sfx()?.playTap(); closeModal(); });

    document.addEventListener('keydown', e => {
      if (state.activeTermId) {
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'ArrowRight') document.getElementById('modal-next-btn')?.click();
        else if (e.key === 'ArrowLeft') document.getElementById('modal-prev-btn')?.click();
      } else if (state.mode === 'flashcards' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT') {
        if (e.key === ' ') { e.preventDefault(); sfx()?.playFlip(); state.flashFlipped = !state.flashFlipped; document.getElementById('flash-stage')?.classList.toggle('flipped', state.flashFlipped); }
        else if (e.key === 'ArrowRight') document.getElementById('flash-next')?.click();
        else if (e.key === 'ArrowLeft') document.getElementById('flash-prev')?.click();
      }
    });

    const backTop = document.getElementById('back-top-btn');
    if (backTop) {
      window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 340), { passive: true });
      backTop.addEventListener('click', () => { sfx()?.playTap(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }

    renderBrowse();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

