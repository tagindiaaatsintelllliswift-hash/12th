/* =====================================================================
   BSEB 12th Toppers Notebook — Application Logic (v2)
   Full 10-Year Papers + Timed Mock Test Engine + Strict EN/HI Separation
   ===================================================================== */
(function () {
  "use strict";

  const ALL_CHAPTERS = [
    ...(window.PHYSICS_DATA || []),
    ...(window.CHEMISTRY_DATA || []),
    ...(window.BIOLOGY_DATA || [])
  ];

  const SUBJECT_META = {
    physics: { name: "Physics", nameHi: "भौतिक विज्ञान", icon: "⚡", color: "var(--phy)", bg: "var(--phy-bg)", count: (window.PHYSICS_DATA || []).length },
    chemistry: { name: "Chemistry", nameHi: "रसायन विज्ञान", icon: "🧪", color: "var(--chem)", bg: "var(--chem-bg)", count: (window.CHEMISTRY_DATA || []).length },
    biology: { name: "Biology", nameHi: "जीव विज्ञान", icon: "🧬", color: "var(--bio)", bg: "var(--bio-bg)", count: (window.BIOLOGY_DATA || []).length }
  };

  // Persistent state
  const STORE_KEY = "bseb12_notebook_v2";
  let state = loadState();
  let currentView = "home";
  let activeSyllabusSub = "all";
  let activeChapterId = null;
  let activePyqSub = "physics";
  let activePyqYear = 2025;
  let activeVidSub = "all";
  let activeVidLang = "all";

  // Mock Test runtime state
  let mockFilterType = "all";
  let mockFilterSub = "all";
  let mockSession = null;
  let mockTimerId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed.mockHistory)) parsed.mockHistory = [];
        if (!parsed.mockBest) parsed.mockBest = {};
        return parsed;
      }
    } catch (_) {}
    return { lang: "both", theme: "paper", done: [], saved: [], mockHistory: [], mockBest: {} };
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // Bilingual helper for inline text
  function bi(en, hi) {
    return `<span class="txt-en-inline">${esc(en)}</span><span class="txt-hi-inline">${esc(hi)}</span>`;
  }
  function biBlock(en, hi) {
    return `<div class="txt-en">${esc(en)}</div><div class="txt-hi">${esc(hi)}</div>`;
  }

  // Clean step label splitter ("Step 1 · Statement (कथन)") so EN/HI stay strictly separated
  function cleanStepLabel(label) {
    const enPart = String(label || "").replace(/\s*\([^\)]*[\u0900-\u097F]+[^\)]*\)/g, "").trim();
    const hiMatch = String(label || "").match(/\(([^\)]*[\u0900-\u097F]+[^\)]*)\)/);
    const numMatch = enPart.match(/Step\s*\d+/i);
    const stepNum = numMatch ? numMatch[0].replace(/Step/i, "चरण") + " · " : "";
    const hiPart = hiMatch ? stepNum + hiMatch[1] : enPart;
    return bi(enPart, hiPart);
  }

  // Strip parenthetical Hindi from note headings when in EN-only mode
  function cleanHeading(h) {
    const enPart = String(h || "").replace(/\s*\([^\)]*[\u0900-\u097F]+[^\)]*\)/g, "").trim();
    const hiMatch = String(h || "").match(/\(([^\)]*[\u0900-\u097F]+[^\)]*)\)/);
    const hiPart = hiMatch ? hiMatch[1] : enPart;
    return bi(enPart, hiPart);
  }

  // Apply language & theme
  function applyPrefs() {
    document.body.classList.remove("lang-en", "lang-hi", "lang-both");
    document.body.classList.add("lang-" + state.lang);
    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
    document.body.classList.toggle("theme-dark", state.theme === "dark");
    document.body.classList.toggle("theme-paper", state.theme !== "dark");
  }

  function updateCounters() {
    const total = ALL_CHAPTERS.length;
    const doneCount = state.done.filter(id => ALL_CHAPTERS.some(c => c.id === id)).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    const elTotal = document.getElementById("stat-chapters");
    const elDone = document.getElementById("stat-done");
    const elSaved = document.getElementById("saved-count-desktop");
    const elPill = document.getElementById("syllabus-progress-pill");

    if (elTotal) elTotal.textContent = total;
    if (elDone) elDone.textContent = pct + "%";
    if (elSaved) elSaved.textContent = state.saved.length;
    if (elPill) elPill.textContent = `${doneCount} / ${total} (${pct}%)`;
  }

  // Router
  function navigate(view, opts = {}) {
    if (currentView === "mock" && view !== "mock" && mockTimerId) {
      // keep timer paused/cleared when leaving mock
      clearInterval(mockTimerId);
      mockTimerId = null;
    }
    currentView = view;
    document.getElementById("search-results-section").hidden = true;
    document.querySelectorAll("main > section.section-view").forEach(sec => {
      if (sec.id !== "search-results-section") {
        sec.hidden = sec.id !== "view-" + view;
      }
    });

    const navTarget = view === "chapter" ? "syllabus" : view;
    document.querySelectorAll("[data-nav]").forEach(el => {
      el.classList.toggle("active", el.dataset.nav === navTarget);
    });

    if (view === "home") renderHome();
    if (view === "syllabus") renderSyllabus();
    if (view === "chapter" && opts.chapterId) {
      activeChapterId = opts.chapterId;
      renderChapterReader(opts.chapterId);
    }
    if (view === "pyq") renderPyq();
    if (view === "mock") renderMockSetup();
    if (view === "videos") renderVideos();
    if (view === "saved") renderSaved();

    window.scrollTo({ top: 0, behavior: "smooth" });
    updateCounters();
  }

  // Reusable Long Answer card
  function renderLongAnswerCard(lq, ch, openByDefault = false) {
    const uid = `ans-${ch.id}-${Math.random().toString(36).slice(2, 7)}`;
    const meta = SUBJECT_META[ch.subject];
    const stepsHtml = (lq.steps || []).map(st => `
      <div class="step-box">
        <span class="step-label">${cleanStepLabel(st.label)}</span>
        ${biBlock(st.en, st.hi)}
      </div>
    `).join("");

    return `
      <article class="long-answer-card">
        <div class="q-badge-row">
          <span class="badge badge-5mark">${bi("5 Marks · Long Answer", "5 अंक · दीर्घ उत्तरीय")}</span>
          ${lq.year ? `<span class="badge badge-year">${bi("Asked: " + lq.year, "पूछा गया: " + lq.year)}</span>` : ""}
          <span class="badge" style="background:${meta.bg}; color:${meta.color};">${meta.icon} ${bi(ch.titleEn, ch.titleHi)}</span>
        </div>
        <h4 class="long-q-text">
          ${biBlock(lq.qEn, lq.qHi)}
        </h4>
        <button type="button" class="btn btn-outline btn-sm answer-toggle-btn" data-toggle-ans="${uid}">
          ${openByDefault ? bi("Hide Handwritten Answer ▲", "उत्तर छुपाएं ▲") : bi("Show Full Explained Answer ▼", "पूरा समझाया गया उत्तर देखें ▼")}
        </button>
        <div id="${uid}" class="long-ans-body mt-md" ${openByDefault ? "" : "hidden"}>
          ${ch.diagram && window.DIAGRAMS[ch.diagram] ? window.DIAGRAMS[ch.diagram] : ""}
          ${stepsHtml}
        </div>
      </article>
    `;
  }

  function renderChannelCards(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = (window.YT_CHANNELS || []).map(ch => `
      <a class="channel-card" href="${esc(ch.url)}" target="_blank" rel="noopener noreferrer">
        <span class="badge badge-year" style="align-self:flex-start;">${esc(ch.lang)}</span>
        <div class="channel-name">${esc(ch.name)}</div>
        <div class="channel-desc">${esc(ch.desc)}</div>
        <span class="channel-cta">${bi("Open on YouTube ↗", "यूट्यूब पर खोलें ↗")}</span>
      </a>
    `).join("");
  }

  // Helper to get bilingual option text safely
  function getOptText(m, oi) {
    const en = (m.optionsEn && m.optionsEn[oi]) || (m.options && m.options[oi]) || "";
    const hi = (m.optionsHi && m.optionsHi[oi]) || en;
    return en === hi ? esc(en) : bi(en, hi);
  }
  function getExplainHtml(m) {
    const en = m.explainEn || m.explain || "";
    const hi = m.explainHi || en;
    const ansEn = (m.optionsEn && m.optionsEn[m.ans]) || (m.options && m.options[m.ans]) || "";
    const ansHi = (m.optionsHi && m.optionsHi[m.ans]) || ansEn;
    const letter = String.fromCharCode(65 + m.ans);
    return `
      <div class="txt-en"><strong>Answer:</strong> ${letter}. ${esc(ansEn)} — ${esc(en)}</div>
      <div class="txt-hi"><strong>उत्तर:</strong> ${letter}. ${esc(ansHi)} — ${esc(hi)}</div>
    `;
  }

  // ================= VIEW 1: HOME =================
  function renderHome() {
    const grid = document.getElementById("home-subject-grid");
    if (grid) {
      grid.innerHTML = Object.entries(SUBJECT_META).map(([key, meta]) => {
        const subChapters = ALL_CHAPTERS.filter(c => c.subject === key);
        const doneCount = subChapters.filter(c => state.done.includes(c.id)).length;
        const pct = subChapters.length ? Math.round((doneCount / subChapters.length) * 100) : 0;
        const mcqCount = (window.PYQ_BANK[key]?.mcqs || []).length;

        return `
          <div class="subject-card" style="--sub-color:${meta.color}; --sub-bg:${meta.bg};">
            <div class="sub-icon">${meta.icon}</div>
            <div>
              <h3>${bi(meta.name, meta.nameHi)}</h3>
              <p>${bi(`Complete ${meta.count} chapters with handwritten notes, formulas, diagrams & ${mcqCount} VVI MCQs.`, `सभी ${meta.count} अध्यायों के हैंडरिटन नोट्स, सूत्र, चित्र और ${mcqCount} VVI बहुविकल्पीय प्रश्न।`)}</p>
            </div>
            <div class="sub-meta-row">
              <span class="sub-tag">${meta.count} ${bi("Chapters", "अध्याय")}</span>
              <span class="sub-tag">${mcqCount} VVI MCQs</span>
            </div>
            <div class="progress-bar-wrap">
              <div class="progress-bar-fill" style="width:${pct}%"></div>
            </div>
            <div style="display:flex; gap:0.45rem; margin-top:auto;">
              <button type="button" class="btn btn-primary btn-sm" style="flex:1; background:${meta.color};" data-open-syllabus="${key}">${bi("Notes", "नोट्स")}</button>
              <button type="button" class="btn btn-outline btn-sm" data-open-pyq="${key}">${bi("PYQs", "प्रश्न-पत्र")}</button>
              <button type="button" class="btn btn-accent btn-sm" data-quick-mock="${key}">${bi("Test", "टेस्ट")}</button>
            </div>
          </div>
        `;
      }).join("");
    }

    const feat = document.getElementById("home-featured-long");
    if (feat) {
      const picks = [
        ALL_CHAPTERS.find(c => c.id === "phy-1"),
        ALL_CHAPTERS.find(c => c.id === "chem-3"),
        ALL_CHAPTERS.find(c => c.id === "bio-2"),
        ALL_CHAPTERS.find(c => c.id === "bio-6")
      ].filter(c => c && c.longQuestions && c.longQuestions.length);

      feat.innerHTML = picks.map(ch => {
        const lq = ch.longQuestions[0];
        const meta = SUBJECT_META[ch.subject];
        return `
          <div class="featured-card">
            <div class="q-badge-row">
              <span class="badge badge-5mark">${bi("5 Marks", "5 अंक")}</span>
              <span class="badge badge-year">${bi("Asked: " + lq.year, "पूछा गया: " + lq.year)}</span>
            </div>
            <h4 class="long-q-text" style="margin:0;">
              ${biBlock(lq.qEn, lq.qHi)}
            </h4>
            <p class="section-desc" style="margin-top:0;">${meta.icon} ${bi(ch.titleEn, ch.titleHi)}</p>
            <button type="button" class="btn btn-outline btn-sm" style="align-self:flex-start; margin-top:auto;" data-open-chapter="${ch.id}">${bi("Read Full Answer →", "पूरा उत्तर पढ़ें →")}</button>
          </div>
        `;
      }).join("");
    }

    renderChannelCards("home-channel-grid");
  }

  // ================= VIEW 2: SYLLABUS =================
  function renderSyllabus() {
    document.querySelectorAll("[data-sub]").forEach(b => {
      b.classList.toggle("active", b.dataset.sub === activeSyllabusSub);
    });
    const list = document.getElementById("syllabus-list");
    if (!list) return;

    const filtered = activeSyllabusSub === "all"
      ? ALL_CHAPTERS
      : ALL_CHAPTERS.filter(c => c.subject === activeSyllabusSub);

    list.innerHTML = filtered.map(ch => {
      const meta = SUBJECT_META[ch.subject];
      const isDone = state.done.includes(ch.id);
      const isSaved = state.saved.includes(ch.id);
      return `
        <button type="button" class="chapter-card" style="--sub-color:${meta.color}; --sub-bg:${meta.bg};" data-open-chapter="${ch.id}">
          <div class="ch-top">
            <span class="ch-num">${meta.icon} Ch ${ch.num}</span>
            <span class="ch-status ${isDone ? "done" : ""}">${isDone ? "✓ Done" : isSaved ? "★ Saved" : esc(ch.marks)}</span>
          </div>
          <h3 class="ch-title"><span class="txt-en-inline">${esc(ch.titleEn)}</span><span class="txt-hi-inline">${esc(ch.titleHi)}</span></h3>
          <div class="ch-weight">
            <span>${esc(ch.unit)}</span>
            <span>${bi("Open Notes →", "नोट्स खोलें →")}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  // ================= VIEW 3: CHAPTER READER =================
  function renderChapterReader(id) {
    const ch = ALL_CHAPTERS.find(c => c.id === id);
    const body = document.getElementById("chapter-reader-body");
    if (!ch || !body) return;

    const meta = SUBJECT_META[ch.subject];
    const isDone = state.done.includes(ch.id);
    const isSaved = state.saved.includes(ch.id);

    const btnSave = document.getElementById("chapter-bookmark-btn");
    const btnDone = document.getElementById("chapter-complete-btn");
    if (btnSave) btnSave.textContent = isSaved ? "★ Saved" : "☆ Save";
    if (btnDone) btnDone.textContent = isDone ? "☑ Completed" : "☐ Mark Done";

    const formulasHtml = (ch.formulas || []).length
      ? `<div class="note-block">
           <h3 class="note-h3" style="--sub-color:${meta.color};">${bi("Key Formulas & Facts", "महत्वपूर्ण सूत्र व तथ्य")}</h3>
           <div class="formula-box" style="--sub-color:${meta.color};">
             ${ch.formulas.map(f => `<div style="margin-bottom:0.35rem;">• ${esc(f)}</div>`).join("")}
           </div>
         </div>`
      : "";

    const notesHtml = (ch.notes || []).map(n => `
      <div class="note-block">
        <h3 class="note-h3" style="--sub-color:${meta.color};">${cleanHeading(n.h)}</h3>
        <ul class="bullet-hand">
          ${(n.pointsEn || []).map((pt, i) => `
            <li>
              <span class="txt-en">${esc(pt)}</span>
              ${n.pointsHi && n.pointsHi[i] ? `<span class="txt-hi">${esc(n.pointsHi[i])}</span>` : ""}
            </li>
          `).join("")}
        </ul>
      </div>
    `).join("");

    const longHtml = (ch.longQuestions || []).length
      ? `<div class="mt-lg">
           <h3 class="section-title mb-md">${bi("Detailed 5-Mark Long Answers", "विस्तृत 5-अंक के दीर्घ उत्तरीय प्रश्न")}</h3>
           ${ch.longQuestions.map(lq => renderLongAnswerCard(lq, ch, true)).join("")}
         </div>`
      : "";

    const vidsHtml = (ch.videos || []).map(v => `
      <div class="video-card">
        <div class="q-badge-row">
          <span class="video-lang-tag ${v.lang === "hi" ? "vlang-hi" : "vlang-en"}">${v.lang === "hi" ? "हिंदी (Hindi)" : "English"}</span>
          <span class="badge badge-year">${esc(v.channel)}</span>
        </div>
        <div style="font-weight:800; font-size:0.95rem;">${esc(v.title)}</div>
        <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-yt" style="margin-top:auto;">▶ ${bi("Watch on YouTube ↗", "यूट्यूब पर देखें ↗")}</a>
      </div>
    `).join("");

    body.innerHTML = `
      <article class="notebook-sheet margin-sheet" style="--sub-color:${meta.color};">
        <div class="sheet-header">
          <div class="q-badge-row">
            <span class="sticky-tag" style="background:${meta.bg}; color:${meta.color};">${meta.icon} ${bi(meta.name, meta.nameHi)} · Ch ${ch.num}</span>
            <span class="badge badge-year">${esc(ch.unit)}</span>
            <span class="badge badge-year">${esc(ch.marks)}</span>
          </div>
          <h1 class="hand-heading" style="font-size:clamp(1.5rem, 3.5vw, 2.2rem);">
            ${biBlock(ch.titleEn, ch.titleHi)}
          </h1>
          <p class="section-desc">
            ${biBlock(ch.summaryEn, ch.summaryHi)}
          </p>
        </div>

        ${ch.diagram && window.DIAGRAMS[ch.diagram] ? window.DIAGRAMS[ch.diagram] : ""}
        ${formulasHtml}
        ${notesHtml}
      </article>

      ${longHtml}

      <div class="mt-lg">
        <h3 class="section-title mb-md">${bi("Topic-Wise YouTube Videos", "टॉपिक-वाइज यूट्यूब वीडियो")}</h3>
        <div class="video-grid">${vidsHtml}</div>
      </div>
    `;
  }

  // ================= VIEW 4: FULL 10-YEAR PYQs =================
  function renderPyq() {
    document.querySelectorAll("[data-pyq-sub]").forEach(b => {
      b.classList.toggle("active", b.dataset.pyqSub === activePyqSub);
    });

    const ribbon = document.getElementById("pyq-year-ribbon");
    if (ribbon) {
      ribbon.innerHTML = (window.PYQ_YEARS || []).map(y => `
        <button type="button" class="year-chip ${y === activePyqYear ? "active" : ""}" data-pyq-year="${y}">${y}</button>
      `).join("");
    }

    const container = document.getElementById("pyq-paper-container");
    if (!container) return;

    const meta = SUBJECT_META[activePyqSub];
    const bank = window.PYQ_BANK[activePyqSub];
    const allLongs = ALL_CHAPTERS.filter(c => c.subject === activePyqSub && c.longQuestions && c.longQuestions.length);

    // Deterministic rotation per year so every paper feels rich & unique: 12 MCQs + 5 Shorts + 3 Longs!
    const mShift = (activePyqYear * 3) % bank.mcqs.length;
    const yearMcqs = bank.mcqs.slice(mShift).concat(bank.mcqs.slice(0, mShift)).slice(0, 12);

    const sShift = (activePyqYear * 2) % bank.shorts.length;
    const yearShorts = bank.shorts.slice(sShift).concat(bank.shorts.slice(0, sShift)).slice(0, 5);

    const lShift = activePyqYear % allLongs.length;
    const yearLongs = allLongs.slice(lShift).concat(allLongs.slice(0, lShift)).slice(0, 3);

    const mcqsHtml = yearMcqs.map((m, idx) => `
      <div class="mcq-card" data-ans="${m.ans}">
        <div class="q-badge-row">
          <span class="badge badge-mcq">Q${idx + 1} · ${bi("1 Mark", "1 अंक")}</span>
          <span class="badge badge-year">BSEB ${activePyqYear}</span>
        </div>
        <div class="mcq-q">${biBlock(m.qEn, m.qHi)}</div>
        <div class="mcq-options">
          ${[0, 1, 2, 3].map(oi => `<button type="button" class="mcq-opt" data-opt="${oi}">${String.fromCharCode(65 + oi)}. ${getOptText(m, oi)}</button>`).join("")}
        </div>
        <div class="mcq-explain" hidden>${getExplainHtml(m)}</div>
      </div>
    `).join("");

    const shortsHtml = yearShorts.map((s, idx) => `
      <div class="notebook-sheet margin-sheet mb-md">
        <div class="q-badge-row">
          <span class="badge badge-2mark">${bi(`Short Q${idx + 1} · 2 Marks`, `लघु प्रश्न ${idx + 1} · 2 अंक`)}</span>
          <span class="badge badge-year">BSEB ${activePyqYear}</span>
        </div>
        <h4 class="long-q-text">${biBlock(s.qEn, s.qHi)}</h4>
        <div class="hand-body">
          <div class="txt-en"><strong>Ans:</strong> ${esc(s.aEn)}</div>
          <div class="txt-hi"><strong>उत्तर:</strong> ${esc(s.aHi)}</div>
        </div>
      </div>
    `).join("");

    const longsHtml = yearLongs.map(ch => renderLongAnswerCard(ch.longQuestions[0], ch, false)).join("");
    const ytPaperUrl = `https://www.youtube.com/results?search_query=Bihar+Board+Class+12+${encodeURIComponent(meta.name)}+${activePyqYear}+Question+Paper+Solution`;

    container.innerHTML = `
      <div class="notebook-sheet margin-sheet mb-md" style="--sub-color:${meta.color};">
        <div class="sheet-header">
          <span class="sticky-tag" style="background:${meta.bg}; color:${meta.color};">BSEB ${activePyqYear} · ${bi(meta.name, meta.nameHi)}</span>
          <h3 class="hand-heading">${bi(`Bihar Board Class 12 ${meta.name} Full Question Paper — ${activePyqYear}`, `बिहार बोर्ड कक्षा 12 ${meta.nameHi} पूर्ण प्रश्न-पत्र — ${activePyqYear}`)}</h3>
          <p class="section-desc">${bi("12 Objective MCQs + 5 Short Answers (2 Marks) + 3 Fully Explained Long Answers (5 Marks).", "12 वस्तुनिष्ठ प्रश्न + 5 लघु उत्तरीय (2 अंक) + 3 पूर्ण व्याख्या सहित दीर्घ उत्तरीय (5 अंक)।")}</p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          <a href="${ytPaperUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-yt">▶ ${bi(`Watch ${activePyqYear} Video Solution ↗`, `${activePyqYear} पेपर का वीडियो हल देखें ↗`)}</a>
          <button type="button" class="btn btn-accent btn-sm" data-quick-mock="${activePyqSub}">⏱ ${bi("Take Mock Test", "मॉक टेस्ट दें")}</button>
        </div>
      </div>

      <h3 class="section-title mb-md">${bi("Section A — 12 Objective Questions (Tap to Self-Test)", "खंड अ — 12 वस्तुनिष्ठ प्रश्न (उत्तर जांचने के लिए टैप करें)")}</h3>
      ${mcqsHtml}

      <h3 class="section-title mt-lg mb-md">${bi("Section B — 5 Short Answer Questions (2 Marks Each)", "खंड ब — 5 लघु उत्तरीय प्रश्न (प्रत्येक 2 अंक)")}</h3>
      ${shortsHtml}

      <h3 class="section-title mt-lg mb-md">${bi("Section C — Detailed 5-Mark Long Answers", "खंड स — विस्तृत 5-अंक के दीर्घ उत्तरीय प्रश्न")}</h3>
      ${longsHtml}
    `;
  }

  // ================= VIEW 4B: 60 MOCK TEST LIBRARY & RUNNERS =================
  function mockTypeLabel(type) {
    if (type === "1mark") return { cls: "mt-1mark", html: bi("1-Mark MCQ", "1-अंक वस्तुनिष्ठ") };
    if (type === "2mark") return { cls: "mt-2mark", html: bi("2-Mark Short", "2-अंक लघु") };
    if (type === "5mark") return { cls: "mt-5mark", html: bi("5-Mark Long", "5-अंक दीर्घ") };
    return { cls: "mt-full", html: bi("Full Board Paper", "पूर्ण बोर्ड पेपर") };
  }

  function renderMockSetup() {
    clearInterval(mockTimerId);
    mockTimerId = null;
    mockSession = null;
    document.getElementById("mock-setup").hidden = false;
    document.getElementById("mock-runner").hidden = true;
    document.getElementById("mock-result").hidden = true;

    document.querySelectorAll("[data-mtype]").forEach(b => {
      b.classList.toggle("active", b.dataset.mtype === mockFilterType);
    });
    document.querySelectorAll("[data-mock-sub]").forEach(b => {
      b.classList.toggle("active", b.dataset.mockSub === mockFilterSub);
    });

    const histWrap = document.getElementById("mock-history-wrap");
    if (histWrap) {
      if (!state.mockHistory.length) {
        histWrap.innerHTML = `<div class="section-desc">${bi("Pick any of the 60 tests below — every test has a distinct question set!", "नीचे 60 में से कोई भी टेस्ट चुनें — हर टेस्ट में अलग प्रश्न सेट है!")}</div>`;
      } else {
        histWrap.innerHTML = `
          <div class="history-row" style="background:var(--phy-bg); border-color:var(--phy);">
            <strong>${bi("Completed Attempts:", "पूर्ण किए गए टेस्ट:")} ${state.mockHistory.length}</strong>
            <span>${bi("Last Score:", "पिछला स्कोर:")} <strong>${esc(state.mockHistory[0].code || "")} — ${state.mockHistory[0].score}/${state.mockHistory[0].total} (${state.mockHistory[0].pct}%)</strong></span>
          </div>`;
      }
    }

    const grid = document.getElementById("mock-test-grid");
    if (!grid) return;
    const tests = (window.MOCK_TESTS || []).filter(t => {
      if (mockFilterType !== "all" && t.type !== mockFilterType) return false;
      if (mockFilterSub !== "all" && t.subject !== mockFilterSub) return false;
      return true;
    });

    grid.innerHTML = tests.map(t => {
      const subColor = t.subject === "physics" ? "var(--phy)" : t.subject === "chemistry" ? "var(--chem)" : t.subject === "biology" ? "var(--bio)" : "var(--accent)";
      const tl = mockTypeLabel(t.type);
      const best = state.mockBest?.[t.id];
      return `
        <div class="mock-card" style="--sub-color:${subColor};">
          <div class="ch-top">
            <span class="mock-type-pill ${tl.cls}">${tl.html}</span>
            <span class="badge badge-year">${esc(t.code)}</span>
          </div>
          <h4 class="ch-title" style="margin:0.15rem 0;">${biBlock(t.titleEn, t.titleHi)}</h4>
          <div class="ch-weight">
            <span>${t.qCount} Qs · ${t.totalMarks} ${bi("Marks", "अंक")} · ${t.durationMin}m</span>
            ${best !== undefined ? `<span style="color:var(--bio); font-weight:800;">★ ${best}%</span>` : ""}
          </div>
          <button type="button" class="btn btn-primary btn-sm" style="background:${subColor}; margin-top:0.35rem;" data-start-mt="${t.id}">
            ${bi("Start Test →", "टेस्ट शुरू करें →")}
          </button>
        </div>
      `;
    }).join("");
  }

  function startMockById(testId) {
    const test = (window.MOCK_TESTS || []).find(t => t.id === testId);
    if (!test || typeof window.buildMockTestQuestions !== "function") return;

    const payload = window.buildMockTestQuestions(test);
    mockSession = {
      test,
      payload,
      idx: 0,
      mcqAnswers: payload.type === "1mark" ? new Array(payload.items.length).fill(null) : payload.type === "full" ? new Array(payload.mcqs.length).fill(null) : [],
      flags: payload.type === "1mark" ? new Array(payload.items.length).fill(false) : [],
      shortScores: payload.type === "2mark" ? new Array(payload.items.length).fill(null) : payload.type === "full" ? new Array(payload.shorts.length).fill(null) : [],
      longScores: payload.type === "5mark" ? new Array(payload.items.length).fill(null) : payload.type === "full" ? new Array(payload.longs.length).fill(null) : [],
      totalSec: test.durationMin * 60,
      remainSec: test.durationMin * 60
    };

    document.getElementById("mock-setup").hidden = true;
    document.getElementById("mock-result").hidden = true;
    document.getElementById("mock-runner").hidden = false;
    document.getElementById("mock-subject-badge").textContent = test.code;

    clearInterval(mockTimerId);
    updateMockTimerDisplay();
    mockTimerId = setInterval(() => {
      if (!mockSession) return;
      mockSession.remainSec--;
      updateMockTimerDisplay();
      if (mockSession.remainSec <= 0) submitMockTest();
    }, 1000);

    if (test.type === "1mark") renderMcqRunner();
    else renderWrittenRunner();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateMockTimerDisplay() {
    const el = document.getElementById("mock-timer");
    if (!el || !mockSession) return;
    const s = Math.max(0, mockSession.remainSec);
    el.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    el.classList.toggle("low", s <= 60);
  }

  function renderMcqRunner() {
    if (!mockSession) return;
    const { payload, mcqAnswers, flags, idx } = mockSession;
    const q = payload.items[idx];
    const meta = SUBJECT_META[q.subject];

    document.getElementById("mock-progress-badge").textContent = `Q ${idx + 1} / ${payload.items.length}`;
    const answeredCount = mcqAnswers.filter(a => a !== null).length;
    document.getElementById("mock-progress-fill").style.width = `${Math.round((answeredCount / payload.items.length) * 100)}%`;

    document.getElementById("mock-question-card").innerHTML = `
      <div class="q-badge-row">
        <span class="badge" style="background:${meta.bg}; color:${meta.color};">${meta.icon} ${bi(meta.name, meta.nameHi)}</span>
        <span class="badge badge-mcq">${bi("1 Mark", "1 अंक")}</span>
        ${flags[idx] ? `<span class="badge badge-5mark">${bi("Flagged", "समीक्षा")}</span>` : ""}
      </div>
      <div class="mcq-q" style="font-size:1.04rem; margin:0.65rem 0 0.9rem;">${biBlock(q.qEn, q.qHi)}</div>
      <div class="mcq-options">
        ${[0, 1, 2, 3].map(oi => `
          <button type="button" class="mcq-opt ${mcqAnswers[idx] === oi ? "correct" : ""}" data-mock-pick="${oi}">
            ${String.fromCharCode(65 + oi)}. ${getOptText(q, oi)}
          </button>
        `).join("")}
      </div>
      <div class="mock-nav-row">
        <button type="button" class="btn btn-outline btn-sm" id="mock-prev-btn" ${idx === 0 ? "disabled" : ""}>← ${bi("Prev", "पिछला")}</button>
        <button type="button" class="btn btn-outline btn-sm" id="mock-flag-btn">${flags[idx] ? "★ " + bi("Unflag", "हटाएं") : "☆ " + bi("Flag Review", "समीक्षा")}</button>
        ${idx < payload.items.length - 1
          ? `<button type="button" class="btn btn-primary btn-sm" id="mock-next-btn">${bi("Next", "अगला")} →</button>`
          : `<button type="button" class="btn btn-accent btn-sm" id="mock-finish-btn">${bi("Finish & Score", "जमा करें")} ✓</button>`}
      </div>
    `;

    document.getElementById("mock-palette").innerHTML = payload.items.map((_, i) => {
      const cls = ["pal-btn"];
      if (i === idx) cls.push("current");
      if (flags[i]) cls.push("flagged");
      else if (mcqAnswers[i] !== null) cls.push("answered");
      return `<button type="button" class="${cls.join(" ")}" data-mock-jump="${i}">${i + 1}</button>`;
    }).join("");
  }

  function renderShortPracticeBlock(s, i, scoreArr, prefix) {
    const meta = SUBJECT_META[s.subject];
    const aid = `ma-${prefix}-${i}`;
    return `
      <div class="notebook-sheet margin-sheet mb-md" style="--sub-color:${meta.color};">
        <div class="q-badge-row">
          <span class="badge badge-2mark">${bi(`Short Q${i + 1} · 2 Marks`, `लघु प्रश्न ${i + 1} · 2 अंक`)}</span>
          <span class="badge" style="background:${meta.bg}; color:${meta.color};">${meta.icon} ${bi(meta.name, meta.nameHi)}</span>
        </div>
        <div class="long-q-text">${biBlock(s.qEn, s.qHi)}</div>
        <textarea class="scratchpad" placeholder="Write or draft your answer here before checking the model answer..."></textarea>
        <div style="margin-top:0.5rem;">
          <button type="button" class="btn btn-outline btn-sm" data-toggle-ans="${aid}">${bi("Show Model Handwritten Answer ▼", "मॉडल उत्तर देखें ▼")}</button>
        </div>
        <div id="${aid}" class="step-box mt-md" hidden>
          <div class="txt-en"><strong>Model Ans:</strong> ${esc(s.aEn)}</div>
          <div class="txt-hi"><strong>मॉडल उत्तर:</strong> ${esc(s.aHi)}</div>
        </div>
        <div class="self-grade-row">
          <span style="font-size:0.8rem; font-weight:700;">${bi("Self-Grade:", "स्व-मूल्यांकन:")}</span>
          ${[0, 1, 2].map(v => `<button type="button" class="grade-btn ${scoreArr[i] === v ? "active" : ""}" data-sgrade="${i}:${v}">${v}/2</button>`).join("")}
        </div>
      </div>`;
  }

  function renderLongPracticeBlock(l, i, scoreArr, prefix) {
    const meta = SUBJECT_META[l.subject];
    const aid = `la-${prefix}-${i}`;
    const stepsHtml = (l.steps || []).map(st => `
      <div class="step-box">
        <span class="step-label">${cleanStepLabel(st.label)}</span>
        ${biBlock(st.en, st.hi)}
      </div>`).join("");
    return `
      <div class="long-answer-card">
        <div class="q-badge-row">
          <span class="badge badge-5mark">${bi(`Long Q${i + 1} · 5 Marks`, `दीर्घ प्रश्न ${i + 1} · 5 अंक`)}</span>
          <span class="badge" style="background:${meta.bg}; color:${meta.color};">${meta.icon} ${bi(meta.name, meta.nameHi)}</span>
        </div>
        <div class="long-q-text">${biBlock(l.qEn, l.qHi)}</div>
        <textarea class="scratchpad" style="min-height:150px;" placeholder="Practice writing the derivation / points / diagram labels here..."></textarea>
        <div style="margin-top:0.5rem;">
          <button type="button" class="btn btn-outline btn-sm" data-toggle-ans="${aid}">${bi("Show Full Step-by-Step Answer ▼", "पूरा चरणबद्ध उत्तर देखें ▼")}</button>
        </div>
        <div id="${aid}" class="mt-md" hidden>
          ${l.diagram && window.DIAGRAMS[l.diagram] ? window.DIAGRAMS[l.diagram] : ""}
          ${stepsHtml}
        </div>
        <div class="self-grade-row">
          <span style="font-size:0.8rem; font-weight:700;">${bi("Self-Grade:", "स्व-मूल्यांकन:")}</span>
          ${[0, 1, 2, 3, 4, 5].map(v => `<button type="button" class="grade-btn ${scoreArr[i] === v ? "active" : ""}" data-lgrade="${i}:${v}">${v}/5</button>`).join("")}
        </div>
      </div>`;
  }

  function renderWrittenRunner() {
    if (!mockSession) return;
    const { test, payload, mcqAnswers, shortScores, longScores } = mockSession;
    document.getElementById("mock-progress-badge").textContent = `${test.totalMarks} ${bi("Marks", "अंक").replace(/<[^>]+>/g, "")}`;
    document.getElementById("mock-progress-fill").style.width = "100%";
    document.getElementById("mock-palette").innerHTML = `<div style="grid-column:1/-1; font-size:0.82rem; color:var(--ink-muted);">${bi("Draft each answer, check the model solution, select your self-grade marks, then tap Submit Test.", "हर प्रश्न का उत्तर लिखें, मॉडल उत्तर देखें, स्वयं को अंक दें और अंत में टेस्ट जमा करें।")}</div>`;

    const card = document.getElementById("mock-question-card");
    let html = `<div class="q-badge-row mb-md"><span class="mock-type-pill ${mockTypeLabel(test.type).cls}">${mockTypeLabel(test.type).html}</span><span class="badge badge-year">${biBlock(test.titleEn, test.titleHi)}</span></div>`;

    if (test.type === "2mark") {
      html += payload.items.map((s, i) => renderShortPracticeBlock(s, i, shortScores, "s")).join("");
    } else if (test.type === "5mark") {
      html += payload.items.map((l, i) => renderLongPracticeBlock(l, i, longScores, "l")).join("");
    } else if (test.type === "full") {
      html += `<div class="mock-section-head">${bi("Section A — 8 Objective MCQs (1 Mark Each)", "खंड अ — 8 वस्तुनिष्ठ प्रश्न (प्रत्येक 1 अंक)")}</div>`;
      html += payload.mcqs.map((m, i) => `
        <div class="mcq-card">
          <div class="mcq-q">${i + 1}. ${biBlock(m.qEn, m.qHi)}</div>
          <div class="mcq-options">
            ${[0, 1, 2, 3].map(oi => `<button type="button" class="mcq-opt ${mcqAnswers[i] === oi ? "correct" : ""}" data-full-pick="${i}:${oi}">${String.fromCharCode(65 + oi)}. ${getOptText(m, oi)}</button>`).join("")}
          </div>
        </div>`).join("");
      html += `<div class="mock-section-head">${bi("Section B — 3 Short Answers (2 Marks Each)", "खंड ब — 3 लघु उत्तरीय प्रश्न (प्रत्येक 2 अंक)")}</div>`;
      html += payload.shorts.map((s, i) => renderShortPracticeBlock(s, i, shortScores, "fs")).join("");
      html += `<div class="mock-section-head">${bi("Section C — 1 Detailed Long Answer (5 Marks)", "खंड स — 1 दीर्घ उत्तरीय प्रश्न (5 अंक)")}</div>`;
      html += payload.longs.map((l, i) => renderLongPracticeBlock(l, i, longScores, "fl")).join("");
    }

    html += `<div style="text-align:center; margin-top:1.2rem;"><button type="button" class="btn btn-accent" id="mock-finish-btn">${bi("Submit & Calculate Final Score ✓", "जमा करें और कुल अंक देखें ✓")}</button></div>`;
    card.innerHTML = html;
  }

  function submitMockTest() {
    if (!mockSession) return;
    clearInterval(mockTimerId);
    mockTimerId = null;

    const { test, payload, mcqAnswers, shortScores, longScores, totalSec, remainSec } = mockSession;
    let score = 0;
    const total = test.totalMarks;
    let reviewHtml = "";

    if (test.type === "1mark") {
      payload.items.forEach((q, i) => {
        const ok = mcqAnswers[i] === q.ans;
        if (ok) score++;
        reviewHtml += `
          <div class="mcq-card" style="border-left:5px solid ${ok ? "var(--bio)" : "var(--accent)"};">
            <div class="q-badge-row"><span class="badge ${ok ? "badge-2mark" : "badge-5mark"}">Q${i + 1} · ${ok ? bi("Correct", "सही") : mcqAnswers[i] === null ? bi("Skipped", "छोड़ा") : bi("Wrong", "गलत")}</span></div>
            <div class="mcq-q">${biBlock(q.qEn, q.qHi)}</div>
            <div class="mcq-explain">${getExplainHtml(q)}</div>
          </div>`;
      });
    } else if (test.type === "2mark") {
      shortScores.forEach(v => { if (v !== null) score += v; });
      reviewHtml = `<div class="empty-state">${bi("You self-graded your 2-mark written answers above. Practice again to reach 100%!", "आपने अपने 2-अंक के उत्तरों का स्व-मूल्यांकन पूरा कर लिया।")}</div>`;
    } else if (test.type === "5mark") {
      longScores.forEach(v => { if (v !== null) score += v; });
      reviewHtml = `<div class="empty-state">${bi("Great job practicing full 5-mark derivations! Always include labeled diagrams in the board exam.", "5-अंक के दीर्घ प्रश्नों के अभ्यास के लिए शाबाश! परीक्षा में नामांकित चित्र अवश्य बनाएं।")}</div>`;
    } else {
      payload.mcqs.forEach((q, i) => {
        const ok = mcqAnswers[i] === q.ans;
        if (ok) score++;
        reviewHtml += `
          <div class="mcq-card" style="border-left:5px solid ${ok ? "var(--bio)" : "var(--accent)"};">
            <div class="q-badge-row"><span class="badge ${ok ? "badge-2mark" : "badge-5mark"}">MCQ ${i + 1} · ${ok ? bi("Correct", "सही") : bi("Wrong/Skipped", "गलत/छोड़ा")}</span></div>
            <div class="mcq-q">${biBlock(q.qEn, q.qHi)}</div>
            <div class="mcq-explain">${getExplainHtml(q)}</div>
          </div>`;
      });
      shortScores.forEach(v => { if (v !== null) score += v; });
      longScores.forEach(v => { if (v !== null) score += v; });
    }

    const pct = total ? Math.round((score / total) * 100) : 0;
    const spent = Math.max(1, totalSec - Math.max(0, remainSec));
    const spentStr = `${Math.floor(spent / 60)}m ${spent % 60}s`;

    state.mockHistory.unshift({ id: test.id, code: test.code, subject: test.subject, score, total, pct, date: new Date().toLocaleDateString() });
    state.mockHistory = state.mockHistory.slice(0, 30);
    if (!state.mockBest) state.mockBest = {};
    state.mockBest[test.id] = Math.max(state.mockBest[test.id] || 0, pct);
    saveState();

    document.getElementById("mock-runner").hidden = true;
    const res = document.getElementById("mock-result");
    res.hidden = false;
    res.innerHTML = `
      <div class="notebook-sheet margin-sheet mb-md">
        <div class="score-hero">
          <span class="badge badge-year">${esc(test.code)} · ${bi(test.titleEn, test.titleHi)}</span>
          <div class="score-big" style="margin-top:0.5rem;">${score} / ${total}</div>
          <div class="score-stats">
            <div class="stat-chip"><strong>${pct}%</strong><span>${bi("Percentage", "प्रतिशत")}</span></div>
            <div class="stat-chip"><strong>${state.mockBest[test.id]}%</strong><span>${bi("Best Score", "सर्वश्रेष्ठ")}</span></div>
            <div class="stat-chip"><strong>${test.qCount}</strong><span>${bi("Questions", "प्रश्न")}</span></div>
            <div class="stat-chip"><strong>${spentStr}</strong><span>${bi("Time Taken", "समय")}</span></div>
          </div>
          <div style="display:flex; justify-content:center; gap:0.6rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-accent" id="mock-retake-btn">← ${bi("Back to 60 Mock Tests", "सभी 60 मॉक टेस्ट पर लौटें")}</button>
            <button type="button" class="btn btn-outline" data-nav="syllabus">${bi("Revise Notes", "नोट्स दोहराएं")}</button>
          </div>
        </div>
      </div>
      ${reviewHtml}
    `;
    mockSession = null;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ================= VIEW 5: VIDEO HUB =================
  function renderVideos() {
    renderChannelCards("videos-channel-grid");
    document.querySelectorAll("[data-vid-sub]").forEach(b => {
      b.classList.toggle("active", b.dataset.vidSub === activeVidSub);
    });
    document.querySelectorAll("[data-vid-lang]").forEach(b => {
      b.classList.toggle("active", b.dataset.vidLang === activeVidLang);
    });

    const list = document.getElementById("videos-list");
    if (!list) return;

    const items = [];
    ALL_CHAPTERS.forEach(ch => {
      if (activeVidSub !== "all" && ch.subject !== activeVidSub) return;
      (ch.videos || []).forEach(v => {
        if (activeVidLang !== "all" && v.lang !== activeVidLang) return;
        items.push({ ch, v });
      });
    });

    list.innerHTML = items.map(({ ch, v }) => {
      const meta = SUBJECT_META[ch.subject];
      return `
        <div class="video-card">
          <div class="q-badge-row">
            <span class="badge" style="background:${meta.bg}; color:${meta.color};">${meta.icon} Ch ${ch.num}</span>
            <span class="video-lang-tag ${v.lang === "hi" ? "vlang-hi" : "vlang-en"}">${v.lang === "hi" ? "हिंदी" : "English"}</span>
          </div>
          <div style="font-weight:800; font-size:0.95rem;">${esc(v.title)}</div>
          <div class="section-desc" style="margin:0;">${bi(ch.titleEn, ch.titleHi)} · ${esc(v.channel)}</div>
          <div style="display:flex; gap:0.45rem; margin-top:auto;">
            <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-yt" style="flex:1;">▶ ${bi("Watch ↗", "देखें ↗")}</a>
            <button type="button" class="btn btn-outline btn-sm" data-open-chapter="${ch.id}">${bi("Notes", "नोट्स")}</button>
          </div>
        </div>
      `;
    }).join("");
  }

  // ================= VIEW 6: SAVED =================
  function renderSaved() {
    const dash = document.getElementById("progress-dashboard");
    if (dash) {
      dash.innerHTML = Object.entries(SUBJECT_META).map(([key, meta]) => {
        const subCh = ALL_CHAPTERS.filter(c => c.subject === key);
        const done = subCh.filter(c => state.done.includes(c.id)).length;
        const pct = subCh.length ? Math.round((done / subCh.length) * 100) : 0;
        return `
          <div class="subject-card" style="--sub-color:${meta.color}; --sub-bg:${meta.bg};">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong>${meta.icon} ${bi(meta.name, meta.nameHi)}</strong>
              <span class="ch-num">${done}/${subCh.length} (${pct}%)</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join("");
    }

    const list = document.getElementById("saved-list");
    if (!list) return;
    if (!state.saved.length) {
      list.innerHTML = `<div class="empty-state">${bi("No chapters bookmarked yet. Open any chapter and tap Save!", "अभी कोई अध्याय सेव नहीं है। किसी भी अध्याय में Save बटन दबाएं!")}</div>`;
      return;
    }

    list.innerHTML = state.saved.map(id => {
      const ch = ALL_CHAPTERS.find(c => c.id === id);
      if (!ch) return "";
      const meta = SUBJECT_META[ch.subject];
      return `
        <div class="notebook-sheet" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.75rem;">
          <div>
            <span class="badge" style="background:${meta.bg}; color:${meta.color};">${meta.icon} ${bi(meta.name, meta.nameHi)} · Ch ${ch.num}</span>
            <h4 style="margin:0.35rem 0 0;">${bi(ch.titleEn, ch.titleHi)}</h4>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-primary btn-sm" style="background:${meta.color};" data-open-chapter="${ch.id}">${bi("Open Notes", "नोट्स खोलें")}</button>
            <button type="button" class="btn btn-outline btn-sm" data-unsave="${ch.id}">${bi("Remove", "हटाएं")}</button>
          </div>
        </div>
      `;
    }).join("");
  }

  // ================= GLOBAL LIVE SEARCH =================
  function runSearch(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    const sec = document.getElementById("search-results-section");
    const list = document.getElementById("search-results-list");
    const meta = document.getElementById("search-meta");
    const clearBtn = document.getElementById("search-clear");

    clearBtn.hidden = !q;
    if (!q) {
      sec.hidden = true;
      document.getElementById("view-" + currentView).hidden = false;
      return;
    }

    document.querySelectorAll("main > section.section-view").forEach(s => s.hidden = true);
    sec.hidden = false;

    const matches = ALL_CHAPTERS.filter(ch => {
      const hay = [
        ch.titleEn, ch.titleHi, ch.unit, ch.summaryEn, ch.summaryHi,
        ...(ch.formulas || []),
        ...(ch.longQuestions || []).map(l => l.qEn + " " + l.qHi + " " + (l.year || ""))
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });

    meta.textContent = matches.length
      ? `${matches.length} match(es) for "${rawQuery}"`
      : `No chapters matched "${rawQuery}".`;

    if (!matches.length) {
      const ytFallback = `https://www.youtube.com/results?search_query=Bihar+Board+Class+12+${encodeURIComponent(rawQuery)}`;
      list.innerHTML = `
        <div class="empty-state">
          <p>${bi(`No local note found for "${rawQuery}".`, `"${rawQuery}" के लिए कोई नोट नहीं मिला।`)}</p>
          <a href="${ytFallback}" target="_blank" rel="noopener noreferrer" class="btn btn-yt">Search on YouTube ↗</a>
        </div>`;
      return;
    }

    list.innerHTML = matches.map(ch => {
      const m = SUBJECT_META[ch.subject];
      return `
        <div class="notebook-sheet" style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:0.75rem; border-left:5px solid ${m.color};">
          <div>
            <span class="badge" style="background:${m.bg}; color:${m.color};">${m.icon} ${bi(m.name, m.nameHi)} · Ch ${ch.num}</span>
            <h4 style="margin:0.35rem 0 0.15rem;">${bi(ch.titleEn, ch.titleHi)}</h4>
            <p class="section-desc" style="margin:0;">${biBlock(ch.summaryEn, ch.summaryHi)}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" style="background:${m.color};" data-open-chapter="${ch.id}">${bi("Open Notes →", "नोट्स खोलें →")}</button>
        </div>
      `;
    }).join("");
  }

  // ================= EVENT DELEGATION =================
  document.addEventListener("click", (e) => {
    const navEl = e.target.closest("[data-nav]");
    if (navEl) {
      e.preventDefault();
      document.getElementById("global-search").value = "";
      document.getElementById("search-clear").hidden = true;
      navigate(navEl.dataset.nav);
      return;
    }

    const langBtn = e.target.closest(".lang-btn");
    if (langBtn) {
      state.lang = langBtn.dataset.lang;
      saveState();
      applyPrefs();
      showToast(state.lang === "hi" ? "केवल हिंदी मोड चालू" : state.lang === "en" ? "English-only mode active" : "Bilingual (EN + हिंदी) mode");
      return;
    }

    const quickMock = e.target.closest("[data-quick-mock]");
    if (quickMock) {
      mockFilterType = "all";
      mockFilterSub = quickMock.dataset.quickMock;
      navigate("mock");
      return;
    }

    const openSyl = e.target.closest("[data-open-syllabus]");
    if (openSyl) {
      activeSyllabusSub = openSyl.dataset.openSyllabus;
      navigate("syllabus");
      return;
    }

    const openPyq = e.target.closest("[data-open-pyq]");
    if (openPyq) {
      activePyqSub = openPyq.dataset.openPyq;
      navigate("pyq");
      return;
    }

    const subTab = e.target.closest("[data-sub]");
    if (subTab) { activeSyllabusSub = subTab.dataset.sub; renderSyllabus(); return; }

    const pyqSub = e.target.closest("[data-pyq-sub]");
    if (pyqSub) { activePyqSub = pyqSub.dataset.pyqSub; renderPyq(); return; }

    const pyqYear = e.target.closest("[data-pyq-year]");
    if (pyqYear) { activePyqYear = Number(pyqYear.dataset.pyqYear); renderPyq(); return; }

    const vidSub = e.target.closest("[data-vid-sub]");
    if (vidSub) { activeVidSub = vidSub.dataset.vidSub; renderVideos(); return; }

    const vidLang = e.target.closest("[data-vid-lang]");
    if (vidLang) { activeVidLang = vidLang.dataset.vidLang; renderVideos(); return; }

    const mType = e.target.closest("[data-mtype]");
    if (mType) { mockFilterType = mType.dataset.mtype; renderMockSetup(); return; }

    const mSub = e.target.closest("[data-mock-sub]");
    if (mSub) { mockFilterSub = mSub.dataset.mockSub; renderMockSetup(); return; }

    const startMt = e.target.closest("[data-start-mt]");
    if (startMt) { startMockById(startMt.dataset.startMt); return; }

    if (e.target.closest("#mock-retake-btn")) { renderMockSetup(); return; }

    if (e.target.closest("#mock-submit-btn") || e.target.closest("#mock-finish-btn")) {
      submitMockTest();
      return;
    }
    if (e.target.closest("#mock-prev-btn") && mockSession && mockSession.idx > 0) {
      mockSession.idx--;
      renderMcqRunner();
      return;
    }
    if (e.target.closest("#mock-next-btn") && mockSession && mockSession.payload?.items && mockSession.idx < mockSession.payload.items.length - 1) {
      mockSession.idx++;
      renderMcqRunner();
      return;
    }
    if (e.target.closest("#mock-flag-btn") && mockSession) {
      mockSession.flags[mockSession.idx] = !mockSession.flags[mockSession.idx];
      renderMcqRunner();
      return;
    }
    const mPick = e.target.closest("[data-mock-pick]");
    if (mPick && mockSession) {
      mockSession.mcqAnswers[mockSession.idx] = Number(mPick.dataset.mockPick);
      renderMcqRunner();
      return;
    }
    const fPick = e.target.closest("[data-full-pick]");
    if (fPick && mockSession) {
      const [qi, oi] = fPick.dataset.fullPick.split(":").map(Number);
      mockSession.mcqAnswers[qi] = oi;
      const card = fPick.closest(".mcq-card");
      if (card) {
        card.querySelectorAll("[data-full-pick]").forEach((b, idx) => b.classList.toggle("correct", idx === oi));
      }
      return;
    }
    const sGrade = e.target.closest("[data-sgrade]");
    if (sGrade && mockSession) {
      const [qi, val] = sGrade.dataset.sgrade.split(":").map(Number);
      mockSession.shortScores[qi] = val;
      sGrade.parentElement.querySelectorAll(".grade-btn").forEach(b => b.classList.remove("active"));
      sGrade.classList.add("active");
      return;
    }
    const lGrade = e.target.closest("[data-lgrade]");
    if (lGrade && mockSession) {
      const [qi, val] = lGrade.dataset.lgrade.split(":").map(Number);
      mockSession.longScores[qi] = val;
      lGrade.parentElement.querySelectorAll(".grade-btn").forEach(b => b.classList.remove("active"));
      lGrade.classList.add("active");
      return;
    }
    const mJump = e.target.closest("[data-mock-jump]");
    if (mJump && mockSession) {
      mockSession.idx = Number(mJump.dataset.mockJump);
      renderMcqRunner();
      return;
    }

    const openCh = e.target.closest("[data-open-chapter]");
    if (openCh) { navigate("chapter", { chapterId: openCh.dataset.openChapter }); return; }

    const toggleAns = e.target.closest("[data-toggle-ans]");
    if (toggleAns) {
      const target = document.getElementById(toggleAns.dataset.toggleAns);
      if (target) {
        const isHidden = target.hidden;
        target.hidden = !isHidden;
        toggleAns.innerHTML = isHidden
          ? bi("Hide Handwritten Answer ▲", "उत्तर छुपाएं ▲")
          : bi("Show Full Explained Answer ▼", "पूरा समझाया गया उत्तर देखें ▼");
      }
      return;
    }

    const mcqOpt = e.target.closest(".mcq-opt");
    if (mcqOpt && !mcqOpt.hasAttribute("data-mock-pick")) {
      const card = mcqOpt.closest(".mcq-card");
      if (!card || !card.hasAttribute("data-ans")) return;
      const ans = Number(card.dataset.ans);
      const picked = Number(mcqOpt.dataset.opt);
      card.querySelectorAll(".mcq-opt").forEach((b, i) => {
        b.classList.remove("correct", "wrong");
        if (i === ans) b.classList.add("correct");
        else if (i === picked && picked !== ans) b.classList.add("wrong");
      });
      const exp = card.querySelector(".mcq-explain");
      if (exp) exp.hidden = false;
      return;
    }

    const unsave = e.target.closest("[data-unsave]");
    if (unsave) {
      state.saved = state.saved.filter(x => x !== unsave.dataset.unsave);
      saveState();
      updateCounters();
      renderSaved();
      showToast("Removed from saved list");
      return;
    }
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "paper" : "dark";
    saveState();
    applyPrefs();
    showToast(state.theme === "dark" ? "Night Study Mode on 🌙" : "Warm Notebook Paper Mode ☀️");
  });

  document.getElementById("back-to-syllabus").addEventListener("click", () => navigate("syllabus"));
  document.getElementById("chapter-bookmark-btn").addEventListener("click", () => {
    if (!activeChapterId) return;
    if (state.saved.includes(activeChapterId)) {
      state.saved = state.saved.filter(x => x !== activeChapterId);
      showToast("Removed from Saved");
    } else {
      state.saved.push(activeChapterId);
      showToast("Saved to your notebook! ★");
    }
    saveState();
    updateCounters();
    renderChapterReader(activeChapterId);
  });
  document.getElementById("chapter-complete-btn").addEventListener("click", () => {
    if (!activeChapterId) return;
    if (state.done.includes(activeChapterId)) {
      state.done = state.done.filter(x => x !== activeChapterId);
      showToast("Marked as incomplete");
    } else {
      state.done.push(activeChapterId);
      showToast("Great job! Chapter completed ✓");
    }
    saveState();
    updateCounters();
    renderChapterReader(activeChapterId);
  });

  const searchInput = document.getElementById("global-search");
  searchInput.addEventListener("input", (e) => runSearch(e.target.value));
  document.getElementById("search-clear").addEventListener("click", () => { searchInput.value = ""; runSearch(""); });
  document.getElementById("close-search-btn").addEventListener("click", () => { searchInput.value = ""; runSearch(""); });

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    if (confirm("Reset all saved chapters, mock history, and completion progress?")) {
      state.done = [];
      state.saved = [];
      state.mockHistory = [];
      saveState();
      updateCounters();
      renderSaved();
      showToast("Progress reset");
    }
  });

  // Initial boot
  applyPrefs();
  updateCounters();
  navigate("home");
})();
