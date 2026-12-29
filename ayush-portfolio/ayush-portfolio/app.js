// ==========================================================================
// AYUSH SRIVASTAVA — PORTFOLIO RENDERER & 12-AGENT LIVE-BUILD ENGINE
// ==========================================================================

(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  // Store session-previewed certificate images (for testing before placing in assets/certificates/)
  const certPreviews = {};

  // ------------------------------------------------------------------------
  // 1. LIVE HTML/SVG UI MOCKUPS (for repos without committed screenshots)
  // ------------------------------------------------------------------------
  function renderProjectVisual(p) {
    if (p.image) {
      return `<img src="${p.image}" alt="${p.title} preview" loading="lazy" />`;
    }
    if (p.visualType === "novacredit") {
      return `
        <div class="mockup-stage">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>novacredit-ai.onrender.com/analytics</span>
            <span style="color:#10b981;">● LIVE v2.1</span>
          </div>
          <div class="mk-grid-2">
            <div class="mk-card">
              <div>
                <div style="font-family:var(--font-mono);font-size:8px;color:#9a9aa5;letter-spacing:.1em;margin-bottom:4px;">RANDOM FOREST VERDICT</div>
                <div class="mk-verdict">✓ LOW RISK · 16.8% PD</div>
              </div>
              <svg viewBox="0 0 220 76" style="width:100%;height:70px;margin-top:8px;">
                <line x1="8" y1="68" x2="212" y2="8" stroke="rgba(255,255,255,0.12)" stroke-dasharray="3 3"/>
                <path d="M8,68 Q28,12 108,10 T212,8" fill="none" stroke="#ff4d1c" stroke-width="2.6"/>
                <path d="M8,68 Q28,12 108,10 T212,8 L212,68 Z" fill="rgba(255,77,28,0.12)"/>
                <circle cx="58" cy="18" r="4" fill="#fff" stroke="#ff4d1c" stroke-width="2"/>
                <text x="12" y="20" fill="#ff925c" font-family="monospace" font-size="8.5" font-weight="700">ROC-AUC 0.882</text>
              </svg>
            </div>
            <div class="mk-card">
              <div class="mk-kpi-row" style="grid-template-columns:1fr 1fr;margin-bottom:8px;">
                <div class="mk-kpi"><b>83.2%</b><small>ACCURACY</small></div>
                <div class="mk-kpi"><b>84.2%</b><small>PRECISION</small></div>
              </div>
              <div class="mk-bars">
                <div class="mk-bar-item"><span>Credit</span><div class="mk-bar-track"><div class="mk-bar-fill" style="width:88%"></div></div></div>
                <div class="mk-bar-item"><span>Income</span><div class="mk-bar-track"><div class="mk-bar-fill" style="width:74%"></div></div></div>
                <div class="mk-bar-item"><span>DTI</span><div class="mk-bar-track"><div class="mk-bar-fill" style="width:62%"></div></div></div>
                <div class="mk-bar-item"><span>Loan Amt</span><div class="mk-bar-track"><div class="mk-bar-fill" style="width:48%"></div></div></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    if (p.visualType === "blinkit") {
      return `
        <div class="mockup-stage" style="background:radial-gradient(circle at 18% 20%,rgba(245,158,11,.18),transparent 52%),radial-gradient(circle at 82% 85%,rgba(255,77,28,.16),transparent 52%),linear-gradient(145deg,#0d0d11,#070709);">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>retailiq.blinkit-dashboard.vercel.app</span>
            <span style="color:#f59e0b;">● 5 MODULES</span>
          </div>
          <div class="mk-kpi-row">
            <div class="mk-kpi"><b>5,000</b><small>ORDERS</small></div>
            <div class="mk-kpi"><b>2,500</b><small>CUSTOMERS</small></div>
            <div class="mk-kpi"><b style="color:#ff4d1c;">ROAS ↑</b><small>MARKETING</small></div>
          </div>
          <div class="mk-card" style="flex:1;">
            <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:8px;color:#9a9aa5;margin-bottom:4px;">
              <span>REVENUE & DELIVERY VELOCITY</span>
              <span style="color:#6ee7b7;">SLA TRACKED</span>
            </div>
            <svg viewBox="0 0 320 68" style="width:100%;height:62px;">
              <rect x="12" y="42" width="18" height="22" rx="2" fill="rgba(255,255,255,0.12)"/>
              <rect x="44" y="34" width="18" height="30" rx="2" fill="rgba(255,255,255,0.16)"/>
              <rect x="76" y="26" width="18" height="38" rx="2" fill="rgba(245,158,11,0.55)"/>
              <rect x="108" y="30" width="18" height="34" rx="2" fill="rgba(255,255,255,0.18)"/>
              <rect x="140" y="18" width="18" height="46" rx="2" fill="rgba(255,77,28,0.75)"/>
              <rect x="172" y="22" width="18" height="42" rx="2" fill="rgba(245,158,11,0.65)"/>
              <rect x="204" y="12" width="18" height="52" rx="2" fill="#ff4d1c"/>
              <rect x="236" y="16" width="18" height="48" rx="2" fill="rgba(255,77,28,0.65)"/>
              <rect x="268" y="8" width="18" height="56" rx="2" fill="#ff4d1c"/>
              <path d="M21,40 L53,31 L85,24 L117,28 L149,16 L181,20 L213,10 L245,14 L277,7" fill="none" stroke="#fff" stroke-width="1.8" opacity="0.85"/>
            </svg>
          </div>
        </div>
      `;
    }
    return `
      <div class="mockup-stage" style="background:radial-gradient(circle at 50% 10%,rgba(255,77,28,.22),transparent 58%),linear-gradient(145deg,#0d0d11,#070709);">
        <div class="mockup-chrome">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span>flask · cosine-similarity recommender</span>
          <span style="color:#a855f7;">IMDb INDIA</span>
        </div>
        <div class="mk-search">
          <span>⌕ &nbsp; Search movie title (fuzzy match)...</span>
          <span style="color:#ff4d1c;font-weight:700;">TOP 5 →</span>
        </div>
        <div class="mk-posters">
          <div class="mk-poster"><span style="opacity:.6;">0.98</span><b>MATCH 01</b></div>
          <div class="mk-poster"><span style="opacity:.6;">0.94</span><b>MATCH 02</b></div>
          <div class="mk-poster"><span style="opacity:.6;">0.91</span><b>MATCH 03</b></div>
          <div class="mk-poster"><span style="opacity:.6;">0.87</span><b>MATCH 04</b></div>
          <div class="mk-poster"><span style="opacity:.6;">0.84</span><b>MATCH 05</b></div>
        </div>
      </div>
    `;
  }

  // ------------------------------------------------------------------------
  // 2. RENDER CONTENT FROM data.js
  // ------------------------------------------------------------------------
  document.getElementById("navLogo").textContent = D.profile.navBrand;
  document.getElementById("heroGreeting").textContent = D.profile.greeting;
  document.getElementById("heroName").innerHTML =
    `${D.profile.firstName}<br>${D.profile.lastName}`;
  document.getElementById("heroRole").textContent = D.profile.role;
  document.getElementById("heroBio").textContent = D.profile.shortBio;
  document.getElementById("heroMeta").textContent = D.profile.location;

  const portraitEl = document.getElementById("heroPortrait");
  portraitEl.src = D.profile.portrait;
  portraitEl.alt = D.profile.portraitAlt;

  // Work Stats
  document.getElementById("workStats").innerHTML = D.workStats
    .map(
      (s) => `
      <div>
        <div class="work-stat-val">${s.value}</div>
        <div class="work-stat-label">${s.label}</div>
      </div>`
    )
    .join("");

  // Filters
  const allCats = ["ALL", "ML & AI", "BI / POWER BI", "WEB APPS", "EDA"];
  let activeCat = "ALL";
  const filterBar = document.getElementById("projectFilters");

  function renderFilters() {
    filterBar.innerHTML = allCats
      .map(
        (c) =>
          `<button type="button" class="filter-btn ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`
      )
      .join("");
    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderFilters();
        renderProjects(true);
      });
    });
  }

  function renderProjects(skipBuildPending) {
    const fGrid = document.getElementById("featuredProjectsGrid");
    const mGrid = document.getElementById("moreProjectsGrid");

    const fItems =
      activeCat === "ALL"
        ? D.featuredProjects
        : D.featuredProjects.filter((p) => p.category === activeCat);
    const mItems =
      activeCat === "ALL"
        ? D.moreProjects
        : D.moreProjects.filter((p) => p.category === activeCat);

    const buildCls = skipBuildPending ? "is-built" : "";
    const agentColors = ["#FF4D1C", "#3B82F6", "#10B981", "#A855F7"];

    fGrid.innerHTML = fItems.length
      ? fItems
          .map(
            (p, idx) => `
          <article class="project-card ${buildCls}" data-build data-node="PROJECT_${p.index}.TSX" style="--agent-color:${agentColors[idx % agentColors.length]}">
            <div class="proj-visual" data-open-project="${p.id}">
              <span class="proj-badge-overlay">${p.category}</span>
              ${p.liveUrl ? `<span class="proj-live-pill"><span class="live-dot" style="width:6px;height:6px;"></span>LIVE</span>` : ""}
              ${renderProjectVisual(p)}
            </div>
            <div class="proj-body">
              <div class="proj-top">
                <span class="proj-num">${p.index}</span>
                <span class="proj-meta">${p.meta}</span>
              </div>
              <h3 class="proj-title">${p.title}</h3>
              <p class="proj-tagline">${p.tagline}</p>
              <div class="proj-metrics-row">
                ${p.metrics
                  .map(
                    (m) => `<div><div class="pm-val">${m.value}</div><div class="pm-label">${m.label}</div></div>`
                  )
                  .join("")}
              </div>
              <ul class="proj-bullets">
                ${p.highlights.slice(0, 3).map((h) => `<li>${h}</li>`).join("")}
              </ul>
              <div class="proj-tags">
                ${p.stack.map((t) => `<span class="chip">${t}</span>`).join("")}
              </div>
              <div class="proj-links">
                <div class="proj-link-group">
                  <button type="button" class="text-link accent" data-open-project="${p.id}">CASE BRIEF →</button>
                  <a href="${p.githubUrl}" target="_blank" rel="noopener" class="text-link">CODE</a>
                </div>
                ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" class="text-link">LIVE ↗</a>` : ""}
              </div>
            </div>
          </article>`
          )
          .join("")
      : `<div style="grid-column:1/-1;color:var(--muted);font-family:var(--font-mono);font-size:12px;">No flagship projects in "${activeCat}" — check More From GitHub below.</div>`;

    mGrid.innerHTML = mItems
      .map(
        (p) => `
        <article class="mini-proj ${buildCls}" data-build data-node="REPO_${p.index}" data-open-project="${p.id}" style="--agent-color:#06B6D4">
          <div class="mini-thumb">
            <img src="${p.image}" alt="${p.title} screenshot" loading="lazy" />
          </div>
          <div class="mini-body">
            <div class="mini-num">${p.index} · ${p.category}</div>
            <div class="mini-title">${p.title}</div>
            <div class="mini-desc">${p.tagline}</div>
            <div class="mini-footer">VIEW DETAILS →</div>
          </div>
        </article>`
      )
      .join("");

    // Bind project modals
    document.querySelectorAll("[data-open-project]").forEach((el) => {
      el.addEventListener("click", () => openProjectModal(el.dataset.openProject));
    });

    if (skipBuildPending) {
      fGrid.querySelectorAll("[data-build]").forEach((n) => n.classList.add("is-built"));
      mGrid.querySelectorAll("[data-build]").forEach((n) => n.classList.add("is-built"));
    }
  }

  // Marquee
  const mTrack = document.getElementById("marqueeTrack");
  const marqueeItems = [...D.marquee, ...D.marquee];
  mTrack.innerHTML = marqueeItems
    .map((m) => `<span class="marquee-item">${m}</span>`)
    .join("");

  // Track Record
  document.getElementById("trackHeroNum").textContent = D.trackRecordHero.value;
  document.getElementById("trackHeroUnit").textContent = D.trackRecordHero.unit;
  document.getElementById("trackHeroCap").textContent = D.trackRecordHero.caption;
  const miniStatsEl = document.getElementById("trackMiniStats");
  if (miniStatsEl && D.trackRecordHero.miniStats) {
    miniStatsEl.innerHTML = D.trackRecordHero.miniStats
      .map(
        (m) => `<div><div class="tms-val">${m.value}</div><div class="tms-label">${m.label}</div></div>`
      )
      .join("");
  }

  document.getElementById("timelineList").innerHTML = D.timeline
    .map(
      (t, i) => `
      <div class="timeline-item ${t.highlight ? "is-highlight" : ""}" data-build data-node="EXP_0${i + 1}" style="--agent-color:${t.highlight ? "#FF4D1C" : "#6366F1"}">
        <div>
          <div class="tl-role">${t.role}</div>
          <div class="tl-org">${t.org}</div>
          <div class="tl-detail">${t.detail}</div>
        </div>
        <div class="tl-badge">${t.badge}</div>
      </div>`
    )
    .join("");

  // Certifications Grid (shows clean PNG poster or uploaded scan without duplicate overlay text)
  function renderCerts() {
    const grid = document.getElementById("certGrid");
    grid.innerHTML = D.certifications
      .map((c, idx) => {
        const imgSrc = certPreviews[c.id] || c.image;
        return `
          <article class="cert-card" data-build data-node="CERT_${String(idx + 1).padStart(2, "0")}" data-open-cert="${c.id}" style="--cert-accent:${c.accent};--agent-color:${c.accent}">
            <div class="cert-frame" style="${imgSrc ? "padding:0;" : ""}">
              ${
                imgSrc
                  ? `<img src="${imgSrc}" alt="${c.title} certificate" style="position:relative;object-fit:cover;" />`
                  : `<div class="cert-frame-top">
                       <span class="cert-tag">${c.tag}</span>
                       <span class="cert-date-pill">${c.issued}</span>
                     </div>
                     <div class="cert-frame-mid">
                       <div class="cert-issuer-watermark">${c.issuer}</div>
                       <div class="cert-seal-title">${c.title}</div>
                     </div>
                     <div class="cert-frame-bottom">
                       <span>VERIFIED CREDENTIAL</span>
                       <span>CLICK TO PREVIEW</span>
                     </div>`
              }
            </div>
            <div class="cert-body">
              <div class="cert-title">${c.title}</div>
              <div class="cert-org">${c.issuer} · ${c.issued}</div>
              <div class="cert-actions">
                <span class="cert-id">ID: ${c.credentialId}</span>
                ${
                  c.verifyUrl
                    ? `<a href="${c.verifyUrl}" target="_blank" rel="noopener" class="text-link accent" onclick="event.stopPropagation()">VERIFY ↗</a>`
                    : `<span class="text-link">OPEN →</span>`
                }
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-cert]").forEach((el) => {
      el.addEventListener("click", () => openCertModal(el.dataset.openCert));
    });
  }

  // About
  document.getElementById("aboutHeadline").innerHTML =
    `${D.about.headlineWhite}<span class="accent">${D.about.headlineOrange}</span>`;
  document.getElementById("aboutBioGrid").innerHTML = D.about.paragraphs
    .map((p) => `<p>${p}</p>`)
    .join("");
  document.getElementById("eduList").innerHTML = D.about.education
    .map(
      (e) => `
      <div class="edu-item">
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-school">${e.school}</div>
        <div class="edu-meta">${e.meta}</div>
      </div>`
    )
    .join("");
  document.getElementById("skillsList").innerHTML = D.about.skills
    .map(
      (s) => `
      <div class="skill-row">
        <div class="skill-row-cat">${s.category}</div>
        <div class="skill-row-items">${s.items}</div>
      </div>`
    )
    .join("");
  document.getElementById("principlesList").innerHTML = D.about.principles
    .map(
      (pr) => `
      <div class="principle-item">
        <div class="principle-num">${pr.num}</div>
        <div>
          <div class="principle-title">${pr.title}</div>
          <div class="principle-desc">${pr.desc}</div>
        </div>
      </div>`
    )
    .join("");
  document.getElementById("quoteText").textContent = D.about.quote.text;
  document.getElementById("quoteAuthor").textContent = D.about.quote.author;

  // Contact
  document.getElementById("contactHeadline").innerHTML =
    `${D.contact.headlineWhite}<span class="accent">${D.contact.headlineOrange}</span>`;
  document.getElementById("contactSub").textContent = D.contact.subtitle;
  document.getElementById("contactEmailBtn").href = `mailto:${D.profile.email}`;
  document.getElementById("socialList").innerHTML = D.contact.socials
    .map(
      (s) => `
      <div class="social-row">
        <span class="social-label">${s.label}</span>
        <a class="social-value" href="${s.href}" ${s.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${s.value}</a>
      </div>`
    )
    .join("");
  document.getElementById("shipTag").innerHTML =
    `${D.contact.rightTop}<span class="accent">${D.contact.rightBottom}</span>`;

  renderFilters();
  renderProjects(false);
  renderCerts();

  // ------------------------------------------------------------------------
  // 3. PROJECT & CERTIFICATE MODALS
  // ------------------------------------------------------------------------
  const pModal = document.getElementById("projectModal");
  const cModal = document.getElementById("certModal");

  function openProjectModal(id) {
    const p = [...D.featuredProjects, ...D.moreProjects].find((x) => x.id === id);
    if (!p) return;
    const mediaEl = document.getElementById("pmMedia");
    mediaEl.innerHTML = p.image
      ? `<img class="modal-hero-img" src="${p.image}" alt="${p.title}" />`
      : `<div style="height:280px;position:relative;overflow:hidden;">${renderProjectVisual(p)}</div>`;

    document.getElementById("pmBody").innerHTML = `
      <div class="eyebrow">${p.index} · ${p.meta}</div>
      <h3 class="display-lg" id="pmTitle" style="font-size:clamp(2.2rem,5vw,3.4rem);margin-bottom:14px;">${p.title}</h3>
      <p style="color:#d0d0d8;font-size:15px;line-height:1.65;margin-bottom:20px;">${p.tagline}</p>
      ${
        p.metrics
          ? `<div class="proj-metrics-row" style="margin-bottom:20px;">
              ${p.metrics.map((m) => `<div><div class="pm-val">${m.value}</div><div class="pm-label">${m.label}</div></div>`).join("")}
            </div>`
          : ""
      }
      <div class="panel-heading">KEY HIGHLIGHTS</div>
      <ul class="proj-bullets" style="margin-bottom:22px;">
        ${p.highlights.map((h) => `<li style="font-size:14px;">${h}</li>`).join("")}
      </ul>
      ${
        p.secondaryImage
          ? `<div class="panel-heading">ADDITIONAL REPO VISUAL</div>
             <img src="${p.secondaryImage}" alt="${p.title} extra visual" style="width:100%;border-radius:8px;border:1px solid var(--line);margin-bottom:22px;" />`
          : ""
      }
      <div class="proj-tags" style="margin-bottom:24px;">
        ${p.stack.map((t) => `<span class="chip">${t}</span>`).join("")}
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn btn-orange">OPEN LIVE APP ↗</a>` : ""}
        <a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn btn-ghost">VIEW GITHUB REPO →</a>
      </div>
    `;
    pModal.classList.add("open");
  }

  function openCertModal(id) {
    const c = D.certifications.find((x) => x.id === id);
    if (!c) return;
    const imgSrc = certPreviews[c.id] || c.image;
    document.getElementById("cmMedia").innerHTML = imgSrc
      ? `<img class="modal-hero-img" src="${imgSrc}" alt="${c.title}" style="object-fit:contain;background:#08080a;" />`
      : `<div class="cert-frame" style="--cert-accent:${c.accent};aspect-ratio:16/8;padding:32px;border-bottom:1px solid var(--line);">
           <div class="cert-frame-top"><span class="cert-tag">${c.tag}</span><span class="cert-date-pill">${c.issued}</span></div>
           <div class="cert-frame-mid">
             <div class="cert-issuer-watermark" style="font-size:12px;">${c.issuer}</div>
             <div class="cert-seal-title" style="font-size:1.75rem;">${c.title}</div>
           </div>
           <div class="cert-frame-bottom"><span>CREDENTIAL ID: ${c.credentialId}</span><span>NO IMAGE ATTACHED YET</span></div>
         </div>`;

    document.getElementById("cmBody").innerHTML = `
      <div class="eyebrow">${c.tag} · ${c.issued}</div>
      <h3 id="cmTitle" style="font-family:var(--font-display);font-size:2rem;line-height:1.02;margin-bottom:8px;">${c.title}</h3>
      <p style="font-family:var(--font-mono);font-size:12px;color:var(--orange);margin-bottom:16px;">${c.issuer} · Credential ID: ${c.credentialId}</p>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.6;margin-bottom:20px;">
        To display the official certificate screenshot permanently, save the image inside <code>assets/certificates/</code> and set its path in <code>data.js</code>. You can also preview it right here in this session:
      </p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
        <label class="cert-upload-label">
          ↑ ATTACH IMAGE PREVIEW
          <input type="file" accept="image/*" id="certImgInput" hidden />
        </label>
        ${c.verifyUrl ? `<a href="${c.verifyUrl}" target="_blank" rel="noopener" class="btn btn-orange">VERIFY CREDENTIAL ↗</a>` : ""}
      </div>
    `;

    const input = document.getElementById("certImgInput");
    input.addEventListener("change", (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        certPreviews[c.id] = reader.result;
        renderCerts();
        document.querySelectorAll("#certGrid [data-build]").forEach((n) => n.classList.add("is-built"));
        openCertModal(c.id);
      };
      reader.readAsDataURL(file);
    });

    cModal.classList.add("open");
  }

  document.getElementById("pmClose").onclick = () => pModal.classList.remove("open");
  document.getElementById("cmClose").onclick = () => cModal.classList.remove("open");
  [pModal, cModal].forEach((m) =>
    m.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("open");
    })
  );
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      pModal.classList.remove("open");
      cModal.classList.remove("open");
    }
  });

  // ------------------------------------------------------------------------
  // 4. SIGNATURE 12-AI-AGENT LIVE BUILD SWARM ENGINE
  // ------------------------------------------------------------------------
  const agentsLayer = document.getElementById("agentsLayer");
  let agentsEnabled = true;

  const cursorSvg = (color) => `
    <svg viewBox="0 0 24 24" fill="${color}" stroke="#08080a" stroke-width="1.6">
      <path d="M4 3l16 8.2-6.8 1.9L10.8 20z"/>
    </svg>`;

  const agentEls = D.agents.map((a) => {
    const el = document.createElement("div");
    el.className = "agent-cursor";
    el.innerHTML = `${cursorSvg(a.color)}<span class="agent-pill" style="background:${a.color}">${a.name}</span>`;
    agentsLayer.appendChild(el);
    return { ...a, el, busy: false };
  });

  function moveAgent(agent, x, y, show = true) {
    if (!agentsEnabled) return;
    agent.el.style.opacity = show ? "1" : "0";
    agent.el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
  }

  function parkAgents() {
    agentEls.forEach((a, i) => {
      const edgeX = i % 2 === 0 ? -120 : window.innerWidth + 120;
      const edgeY = (i / agentEls.length) * window.innerHeight;
      moveAgent(a, edgeX, edgeY, false);
    });
  }

  // Send a subset of agents to swarm around a newly revealed element
  function buildElementWithAgents(node, delay = 0) {
    if (node.dataset.builtDone === "1") return;
    node.dataset.builtDone = "1";

    if (!agentsEnabled) {
      node.classList.remove("is-pending", "is-sketching");
      node.classList.add("is-built");
      return;
    }

    setTimeout(() => {
      const rect = node.getBoundingClientRect();
      // Only fly visible-range cursors if element is near viewport
      const inView = rect.bottom > -80 && rect.top < window.innerHeight + 120;
      node.classList.remove("is-pending");
      node.classList.add("is-sketching");

      if (inView) {
        const free = agentEls.filter((a) => !a.busy);
        const picked = free.slice(0, Math.min(2, free.length));
        picked.forEach((ag, k) => {
          ag.busy = true;
          const tx = Math.max(24, Math.min(window.innerWidth - 110, rect.left + rect.width * (k === 0 ? 0.16 : 0.78)));
          const ty = Math.max(40, Math.min(window.innerHeight - 90, rect.top + Math.min(rect.height * 0.45, 90)));
          moveAgent(ag, tx, ty, true);
          setTimeout(() => {
            ag.busy = false;
            // Gently drift away once finished
            if (!document.body.classList.contains("agents-paused")) {
              moveAgent(ag, tx + (k === 0 ? -50 : 60), ty + 36, false);
            }
          }, 950 + k * 140);
        });
      }

      setTimeout(() => {
        node.classList.remove("is-sketching");
        node.classList.add("is-built");
      }, 620);
    }, delay);
  }

  // Intro build choreography (swarms hero + giant PORTFOLIO headline like the video!)
  function runBuildSequence() {
    const allNodes = Array.from(document.querySelectorAll("[data-build]"));
    allNodes.forEach((n) => {
      n.dataset.builtDone = "0";
      n.classList.remove("is-built", "is-sketching");
      n.classList.add("is-pending");
    });

    // Scatter agents from center-out across screen first
    if (agentsEnabled) {
      agentEls.forEach((a, i) => {
        const angle = (i / agentEls.length) * Math.PI * 2;
        const rx = window.innerWidth * 0.5 + Math.cos(angle) * Math.min(window.innerWidth * 0.36, 360);
        const ry = window.innerHeight * 0.46 + Math.sin(angle) * Math.min(window.innerHeight * 0.3, 220);
        moveAgent(a, rx, ry, true);
      });
    }

    // Stagger build hero nodes right away
    const heroNodes = Array.from(document.querySelectorAll("#home [data-build]"));
    heroNodes.forEach((n, idx) => buildElementWithAgents(n, 220 + idx * 140));

    // Attach intersection observer for remaining sections
    observeScrollNodes();
  }

  let io = null;
  function observeScrollNodes() {
    if (io) io.disconnect();
    io = new IntersectionObserver(
      (entries) => {
        let localDelay = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            buildElementWithAgents(entry.target, localDelay);
            localDelay = Math.min(localDelay + 90, 520);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll("main section:not(#home) [data-build]").forEach((n) => {
      if (n.dataset.builtDone !== "1") io.observe(n);
    });
  }

  // Gather all 12 agents cleanly in the Contact "SHIP IT FOR REAL." zone when scrolling to bottom
  const clusterZone = document.getElementById("agentClusterZone");
  let clustered = false;
  function checkCluster() {
    if (!agentsEnabled) return;
    const r = clusterZone.getBoundingClientRect();
    const visible = r.top < window.innerHeight - 40 && r.bottom > 40;
    if (visible && !clustered) {
      clustered = true;
      agentEls.forEach((a, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const tx = r.left + 20 + col * ((r.width - 65) / 3);
        const ty = r.top + 16 + row * 28;
        moveAgent(a, tx, ty, true);
      });
    } else if (!visible && clustered) {
      clustered = false;
      parkAgents();
    }
  }

  // Subtle creative mouse parallax on Hero (portrait, giant PORTFOLIO text, floating chips)
  const heroSec = document.getElementById("home");
  const heroMegaEl = document.getElementById("heroMega");
  const portraitWrap = document.querySelector(".hero-portrait-wrap");
  if (heroSec && heroMegaEl && portraitWrap) {
    heroSec.addEventListener(
      "mousemove",
      (e) => {
        if (window.innerWidth < 820) return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        heroMegaEl.style.transform = `translateX(calc(-50% + ${(-nx * 18).toFixed(1)}px)) translateY(${(-ny * 10).toFixed(1)}px)`;
        portraitWrap.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 6).toFixed(1)}px, 0)`;
      },
      { passive: true }
    );
  }

  // Toggle AGENTS ON / OFF (safe if floating dock is hidden)
  const toggleBtn = document.getElementById("toggleAgentsBtn");
  const countLabel = document.getElementById("agentCountLabel");
  if (toggleBtn && countLabel) {
    toggleBtn.addEventListener("click", () => {
      agentsEnabled = !agentsEnabled;
      document.body.classList.toggle("agents-paused", !agentsEnabled);
      document.body.classList.toggle("agents-on", agentsEnabled);
      toggleBtn.textContent = agentsEnabled ? "AGENTS ON" : "AGENTS OFF";
      countLabel.textContent = agentsEnabled ? "12 AGENTS LIVE" : "AGENTS PAUSED";
      if (!agentsEnabled) {
        parkAgents();
        document.querySelectorAll("[data-build]").forEach((n) => {
          n.classList.remove("is-pending", "is-sketching");
          n.classList.add("is-built");
        });
      }
    });
  }

  // Replay build (safe if floating dock is hidden)
  const replayBtn = document.getElementById("replayBuildBtn");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      if (!agentsEnabled && toggleBtn) toggleBtn.click();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(runBuildSequence, 320);
    });
  }

  // Scroll progress bar + active nav link spy
  const progBar = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;

      let currentId = "home";
      sections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 220) currentId = sec.id;
      });
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`)
      );

      checkCluster();
    },
    { passive: true }
  );

  // Kick off!
  runBuildSequence();
})();
