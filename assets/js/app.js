(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const ICONS = {
    arrowRight: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9M9 4.5L12.5 8 9 11.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowUp: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 12.5V3.5M4.5 7L8 3.5 11.5 7" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevronRight: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" stroke-width="1.75"/><path d="M4.5 7l7.5 5.5L19.5 7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 4.5h3.2l1.4 3.7-2 1.5a11.5 11.5 0 0 0 6.2 6.2l1.5-2 3.7 1.4v3.2a1.8 1.8 0 0 1-1.9 1.8A15.2 15.2 0 0 1 3.7 6.4 1.8 1.8 0 0 1 5.5 4.5Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mouse: `<svg class="hero-mouse-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="6" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    burger: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    dribbble: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.56 3.69c4.37 5.24 6.13 9.75 7.42 16.57M20.84 10.67c-5.4-.57-10.37.82-15.48 6.46M3.48 9.35c5.72.24 10.76-.86 14.23-4.64"/></svg>`,
    behance: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.84 10.89c1.24-.52 1.88-1.45 1.88-2.76 0-2.16-1.64-3.13-4.13-3.13H2v13h4.96c2.77 0 4.44-1.31 4.44-3.79 0-1.6-.77-2.8-2.56-3.32ZM4.63 7.1h1.7c1.05 0 1.77.38 1.77 1.32 0 .97-.68 1.4-1.7 1.4H4.63V7.1Zm1.92 8.75H4.63v-3.1h1.96c1.23 0 2.04.47 2.04 1.59 0 1.15-.82 1.51-2.08 1.51ZM19.9 7.2h-4.6V5.6h4.6v1.6Zm-2.25 1.15c-2.78 0-4.65 2.05-4.65 4.92 0 3.04 1.85 4.88 4.74 4.88 2.13 0 3.74-1.01 4.3-2.96h-2.3c-.29.74-1.04 1.12-1.93 1.12-1.35 0-2.23-.77-2.36-2.34h6.78c.17-3.44-1.57-5.62-4.58-5.62Zm-2.2 3.85c.14-1.26.94-2.02 2.18-2.02 1.21 0 1.98.73 2.12 2.02h-4.3Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`,
  };

  function renderHeader(activePage) {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    mount.innerHTML = `
      <header class="site-header">
        <nav class="nav-pill" aria-label="Điều hướng chính">
          <a class="nav-brand" href="./index.html">${esc(DATA.site.brandName)}</a>
          <div class="nav-links">
            <a class="nav-link ${activePage === "home" ? "is-active" : ""}" href="./index.html">Trang chủ</a>
            <a class="nav-link ${activePage === "projects" || activePage === "project" ? "is-active" : ""}" href="./projects.html">Dự án</a>
            <a class="nav-link" href="./index.html#about">Giới thiệu</a>
            <a class="nav-cta" href="./contact.html">Liên hệ</a>
          </div>
          <button class="nav-burger" type="button" aria-label="Mở menu" aria-expanded="false">
            ${ICONS.burger}
          </button>
          <div class="nav-mobile-menu" role="menu">
            <a class="mob-link" href="./index.html">Trang chủ</a>
            <a class="mob-link" href="./projects.html">Dự án</a>
            <a class="mob-link" href="./index.html#about">Giới thiệu</a>
            <a class="nav-cta" href="./contact.html">Liên hệ</a>
          </div>
        </nav>
      </header>
    `;

    const burger = mount.querySelector(".nav-burger");
    const menu = mount.querySelector(".nav-mobile-menu");
    burger?.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.innerHTML = open ? ICONS.close : ICONS.burger;
    });
    menu?.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        burger.innerHTML = ICONS.burger;
      })
    );
  }

  function renderProfileContact() {
    const mount = document.getElementById("profile-contact-mount");
    if (!mount) return;
    const c = DATA.contact;
    mount.innerHTML = `
      <section class="profile-cta-band" id="profile-contact" data-reveal>
        <div class="container">
          <div class="profile-cta-card">
            <div class="profile-cta-content">
              <div class="profile-cta-top">
                <h2>${esc(DATA.site.brandName)}</h2>
                <p class="profile-cta-sub">${esc(c.tagline)}</p>
                <span class="profile-cta-badge">${esc(c.badge)}</span>
              </div>
              <div class="profile-cta-bottom">
                <div class="profile-cta-contacts">
                  <a class="profile-cta-link" href="mailto:${esc(c.email)}">
                    ${ICONS.mail}
                    <span>${esc(c.email)}</span>
                  </a>
                  <a class="profile-cta-link" href="${esc(c.phoneHref)}">
                    ${ICONS.phone}
                    <span>${esc(c.phoneDisplay)}</span>
                  </a>
                </div>
                <div class="profile-cta-actions">
                  <a class="profile-cta-btn" href="./contact.html">
                    <span>Trò chuyện với mình</span>
                    ${ICONS.arrowRight}
                  </a>
                  <div class="profile-cta-socials">
                    ${c.socials
                      .map(
                        (s) =>
                          `<a class="pc-social" href="${esc(s.href)}" aria-label="${esc(s.label)}" title="${esc(s.label)}">${ICONS[s.icon] || ""}</a>`
                      )
                      .join("")}
                  </div>
                </div>
              </div>
            </div>
            <div class="profile-cta-photo-wrap">
              <img class="profile-cta-photo" src="${esc(c.portraitImage)}" alt="${esc(DATA.site.brandName)}" loading="lazy">
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const c = DATA.contact;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <span class="status-pill">
                <span class="status-dot"></span>
                <span>${esc(DATA.site.statusText)}</span>
              </span>
              <div>
                <a class="footer-email" href="mailto:${esc(c.email)}">
                  <span>${esc(c.email)}</span>
                  ${ICONS.arrowUpRight}
                </a>
              </div>
              <p class="footer-blurb">${esc(c.footerBlurb)}</p>
            </div>
            <div>
              <div class="footer-col-title">Khám phá</div>
              <ul class="footer-links">
                <li><a href="./index.html#about">Lịch sử làm việc</a></li>
                <li><a href="./index.html#skills">Kỹ năng</a></li>
                <li><a href="./projects.html">Dự án</a></li>
                <li><a href="./index.html#personal-projects">Dự án cá nhân</a></li>
                <li><a href="./index.html#certificates">Chứng chỉ</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-col-title">Kết nối</div>
              <ul class="footer-links">
                <li><a href="./contact.html">Trang liên hệ</a></li>
                ${c.socials
                  .map((s) => `<li><a href="${esc(s.href)}">${esc(s.label)}</a></li>`)
                  .join("")}
              </ul>
            </div>
          </div>
          <div class="footer-wordmark" aria-hidden="true">${esc(DATA.site.wordmark)}</div>
          <div class="footer-bottom">
            <span>${esc(DATA.site.copyright)}</span>
            <button class="back-to-top" type="button" id="back-to-top-btn">
              <span>Lên đầu trang</span>
              ${ICONS.arrowUp}
            </button>
          </div>
        </div>
      </footer>
    `;

    document.getElementById("back-to-top-btn")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function projectCardHTML(p) {
    return `
      <a class="project-card" href="./project.html?slug=${encodeURIComponent(p.slug)}" data-reveal>
        <div class="project-thumb">
          <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span class="project-cat">${esc(p.category)}</span>
            <span>${esc(p.year)}</span>
          </div>
          <div class="project-title-row">
            <h3>${esc(p.title)}</h3>
            <span class="project-arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>
          </div>
          <p class="project-summary">${esc(p.summary)}</p>
          <div class="project-highlight">${esc(p.highlight)}</div>
        </div>
      </a>
    `;
  }

  function renderHome() {
    const h = DATA.hero;
    const ab = DATA.about;
    const sk = DATA.skills;
    const pp = DATA.personalProjects;
    const ct = DATA.certificates;
    const featured = DATA.projects.filter((p) => p.featured).slice(0, 4);

    const main = document.getElementById("home-main");
    if (!main) return;

    main.innerHTML = `
      <!-- HERO -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-card-left">
              <div class="hero-photo-frame">
                <img src="${esc(h.profilePhoto)}" alt="${esc(DATA.site.brandName)}">
              </div>
              <div class="hero-profile-foot">
                <div>
                  <div class="hero-profile-name">${esc(DATA.site.brandName)}</div>
                  <div class="hero-profile-role">${esc(DATA.contact.role)}</div>
                </div>
                <a class="hero-send-btn" href="./contact.html" aria-label="Liên hệ">
                  ${ICONS.send}
                </a>
              </div>
            </div>

            <div class="hero-card-right">
              <span class="status-pill">
                <span class="status-dot"></span>
                <span>${esc(DATA.site.statusText)}</span>
              </span>

              <div>
                <h1 class="hero-headline">
                  <span class="hero-headline-row">
                    <span>${esc(h.headlineLine1)}</span>
                    <span class="hero-avatar-tile"><img src="${esc(h.avatar3d)}" alt="Avatar ${esc(DATA.site.brandName)}"></span>
                  </span>
                  <span>${esc(h.headlineLine2)}</span><br>
                  <span class="hero-accent">${esc(h.headlineAccent)}</span><br>
                  <span>${esc(h.headlineLine3)}</span>
                </h1>
                <p class="hero-intro">${esc(h.intro)}</p>
              </div>

              <a class="btn-primary" href="${esc(h.ctaHref)}">
                <span>${esc(h.ctaLabel)}</span>
                <span class="btn-icon">${ICONS.arrowRight}</span>
              </a>
            </div>
          </div>

          <div class="hero-scroll-hint">
            <span>Cuộn xuống</span>
            <span class="hero-scroll-line"></span>
            ${ICONS.mouse}
            <span class="hero-scroll-line"></span>
            <span>để khám phá thêm</span>
          </div>
        </div>
      </section>

      <!-- ABOUT & WORK HISTORY -->
      <section class="about-section" id="about">
        <div class="container">
          <div class="about-top" data-reveal>
            <h2 class="section-title">${esc(ab.heading)}</h2>
            <p class="section-lead">${esc(ab.bio)}</p>
            <a class="btn-outline" href="${esc(ab.ctaHref)}">${esc(ab.ctaLabel)} ${ICONS.arrowRight}</a>
          </div>

          <div class="timeline-head" data-reveal>
            <h3>Lịch sử làm việc</h3>
            <span class="timeline-summary">${esc(ab.timelineSummary)}</span>
          </div>

          <div class="timeline-groups">
            ${ab.history
              .map(
                (group) => `
              <div class="timeline-year-group" data-reveal>
                <div class="timeline-year-label">
                  <span class="timeline-year-num">${esc(group.year)}</span>
                  <span class="timeline-year-count">${esc(group.countLabel)}</span>
                </div>
                <div class="timeline-cards">
                  ${group.items
                    .map(
                      (item) => `
                    <article class="timeline-card">
                      <h4>${esc(item.company)}</h4>
                      <div>
                        <div class="timeline-subhead">Phạm vi công việc</div>
                        <ul class="timeline-list">
                          ${item.scope.map((s) => `<li>${esc(s)}</li>`).join("")}
                        </ul>
                      </div>
                      <div class="timeline-result">
                        <div class="timeline-subhead">Kết quả</div>
                        <strong>${esc(item.resultMetric)}</strong>
                        <span class="res-label">${esc(item.resultLabel)}</span> — ${esc(item.resultDetail)}
                      </div>
                    </article>
                  `
                    )
                    .join("")}
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- SKILLS -->
      <section class="skills-section" id="skills">
        <div class="container">
          <div class="skills-head" data-reveal>
            <h2 class="section-title">${esc(sk.heading)}</h2>
            <p class="section-lead">${esc(sk.lead)}</p>
          </div>
          <div class="skills-filters" role="tablist" aria-label="Lọc kỹ năng">
            ${sk.categories
              .map(
                (cat, idx) =>
                  `<button class="skill-filter-btn ${idx === 0 ? "is-active" : ""}" type="button" data-skill-filter="${esc(cat.id)}">${esc(cat.label)}</button>`
              )
              .join("")}
          </div>
          <div class="skills-grid">
            ${sk.items
              .map(
                (item) => `
              <div class="skill-card" data-skill-cat="${esc(item.category)}" data-reveal>
                <div class="skill-logo">
                  <img src="${esc(item.logo)}" alt="${esc(item.name)}" loading="lazy">
                </div>
                <div>
                  <div class="skill-name">${esc(item.name)}</div>
                  <div class="skill-desc">${esc(item.desc)}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- FEATURED PROJECTS -->
      <section class="projects-section" id="projects">
        <div class="container">
          <div class="section-bar" data-reveal>
            <h2 class="section-title">Các dự án tiêu biểu</h2>
            <a class="btn-outline" href="./projects.html">Xem tất cả dự án ${ICONS.arrowRight}</a>
          </div>
          <div class="projects-grid">
            ${featured.map(projectCardHTML).join("")}
          </div>
        </div>
      </section>

      <!-- PERSONAL PROJECTS -->
      <section class="personal-section" id="personal-projects">
        <div class="container">
          <div class="pp-head" data-reveal>
            <h2 class="section-title">${esc(pp.heading)}</h2>
            <p>${esc(pp.lead)}</p>
          </div>
          <div class="pp-gallery" data-reveal>
            ${pp.items
              .map(
                (item, idx) => `
              <article class="pp-panel ${idx === 0 ? "is-active" : ""}" data-pp-idx="${idx}" tabindex="0" aria-expanded="${idx === 0 ? "true" : "false"}">
                <img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy">
                <div class="pp-scrim"></div>
                <div class="pp-collapsed" aria-hidden="true">
                  <span class="pp-num-pill">${esc(item.num)}</span>
                  <span class="pp-vertical-title">${esc(item.title)}</span>
                </div>
                <div class="pp-expanded">
                  <div class="pp-top-row">
                    <span class="pp-status">${esc(item.num)} · ${esc(item.status)}</span>
                    <a class="pp-open-link" href="${esc(item.href)}" aria-label="Xem ${esc(item.title)}">${ICONS.arrowUpRight}</a>
                  </div>
                  <div class="pp-bottom">
                    <h3>${esc(item.title)}</h3>
                    <p>${esc(item.desc)}</p>
                    <div class="pp-tags">
                      ${item.tags.map((t) => `<span>${esc(t)}</span>`).join("")}
                    </div>
                  </div>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- CERTIFICATES -->
      <section class="certs-section" id="certificates">
        <div class="container">
          <div class="section-bar" data-reveal>
            <h2 class="section-title">${esc(ct.heading)}</h2>
            <div class="certs-controls">
              <span class="certs-count">${String(ct.items.length).padStart(2, "0")} chứng chỉ</span>
              <button class="circle-nav-btn" type="button" id="cert-prev" aria-label="Chứng chỉ trước">${ICONS.chevronLeft}</button>
              <button class="circle-nav-btn" type="button" id="cert-next" aria-label="Chứng chỉ tiếp theo">${ICONS.chevronRight}</button>
            </div>
          </div>
          <div class="certs-track" id="certs-track">
            ${ct.items
              .map(
                (c, idx) => `
              <article class="cert-card">
                <div>
                  <div class="cert-top">
                    <div class="cert-logo"><img src="${esc(c.logo)}" alt="${esc(c.issuer)}" loading="lazy"></div>
                    <span class="cert-year">${esc(c.year)}</span>
                  </div>
                  <div style="margin-top:16px">
                    <div class="cert-issuer">Chứng nhận · ${esc(c.issuer)}</div>
                    <h3>${esc(c.title)}</h3>
                    <p>${esc(c.desc)}</p>
                  </div>
                </div>
                <div class="cert-foot">
                  <span class="cert-code">Mã: ${esc(c.code)}</span>
                  <button class="cert-view-btn" type="button" data-cert-open="${idx}">
                    <span>Xem chứng chỉ</span>
                    ${ICONS.arrowUpRight}
                  </button>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- CERTIFICATE MODAL -->
      <div class="modal-backdrop" id="cert-modal" role="dialog" aria-modal="true" aria-labelledby="cert-modal-title">
        <div class="modal-dialog">
          <div class="modal-head">
            <div style="display:flex;align-items:center;gap:14px">
              <div class="cert-logo" id="cert-modal-logo"></div>
              <div>
                <div class="cert-issuer" id="cert-modal-issuer"></div>
                <h3 id="cert-modal-title" style="font-size:21px;line-height:1.25"></h3>
              </div>
            </div>
            <button class="modal-close" type="button" id="cert-modal-close" aria-label="Đóng">${ICONS.close}</button>
          </div>
          <p id="cert-modal-desc" style="color:var(--muted);line-height:1.6"></p>
          <div class="info-list">
            <div class="info-row"><span>Người được cấp</span><span>${esc(DATA.site.brandName)}</span></div>
            <div class="info-row"><span>Năm cấp</span><span id="cert-modal-year"></span></div>
            <div class="info-row"><span>Mã chứng chỉ</span><span id="cert-modal-code"></span></div>
          </div>
          <div class="modal-skills" id="cert-modal-skills"></div>
        </div>
      </div>
    `;

    // Skills filter interaction
    main.querySelectorAll("[data-skill-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-skill-filter");
        main.querySelectorAll("[data-skill-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
        main.querySelectorAll("[data-skill-cat]").forEach((card) => {
          const match = cat === "all" || card.getAttribute("data-skill-cat") === cat;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });

    // Personal Projects expanding gallery interaction
    const panels = main.querySelectorAll(".pp-panel");
    const activatePanel = (idx) => {
      panels.forEach((p, i) => {
        const on = i === idx;
        p.classList.toggle("is-active", on);
        p.setAttribute("aria-expanded", on ? "true" : "false");
      });
    };
    panels.forEach((panel, idx) => {
      panel.addEventListener("click", (e) => {
        if (e.target.closest(".pp-open-link")) return;
        activatePanel(idx);
      });
      panel.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") activatePanel(idx);
      });
      panel.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activatePanel(idx);
        }
      });
    });

    // Certificates carousel buttons
    const track = document.getElementById("certs-track");
    document.getElementById("cert-prev")?.addEventListener("click", () => {
      track?.scrollBy({ left: -380, behavior: "smooth" });
    });
    document.getElementById("cert-next")?.addEventListener("click", () => {
      track?.scrollBy({ left: 380, behavior: "smooth" });
    });

    // Certificate modal
    const modal = document.getElementById("cert-modal");
    const closeModal = () => modal?.classList.remove("is-open");
    main.querySelectorAll("[data-cert-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = ct.items[Number(btn.getAttribute("data-cert-open"))];
        if (!item) return;
        document.getElementById("cert-modal-logo").innerHTML = `<img src="${esc(item.logo)}" alt="${esc(item.issuer)}">`;
        document.getElementById("cert-modal-issuer").textContent = `Chứng nhận · ${item.issuer}`;
        document.getElementById("cert-modal-title").textContent = item.title;
        document.getElementById("cert-modal-desc").textContent = item.desc;
        document.getElementById("cert-modal-year").textContent = item.year;
        document.getElementById("cert-modal-code").textContent = item.code;
        document.getElementById("cert-modal-skills").innerHTML = (item.skills || [])
          .map((s) => `<span>${esc(s)}</span>`)
          .join("");
        modal?.classList.add("is-open");
      });
    });
    document.getElementById("cert-modal-close")?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function renderProjectsListing() {
    const main = document.getElementById("projects-main");
    if (!main) return;
    main.innerHTML = `
      <main class="page-main">
        <div class="container">
          <a class="back-link" href="./index.html">← Quay lại trang chủ</a>
          <div class="section-bar">
            <div>
              <h1 class="case-hero-title">Các dự án tiêu biểu</h1>
              <p class="section-lead">Tổng hợp các chiến dịch Digital Marketing, SEO, Performance Ads và tăng trưởng đa kênh.</p>
            </div>
          </div>
          <div class="projects-grid">
            ${DATA.projects.map(projectCardHTML).join("")}
          </div>
        </div>
      </main>
    `;
  }

  function renderProjectDetail() {
    const main = document.getElementById("project-detail-main");
    if (!main) return;
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const project = DATA.projects.find((p) => p.slug === slug) || DATA.projects[0];
    document.title = `${project.title} — ${DATA.site.brandName}`;

    const others = DATA.projects.filter((p) => p.slug !== project.slug).slice(0, 2);

    main.innerHTML = `
      <main class="page-main">
        <div class="container">
          <a class="back-link" href="./projects.html">← Quay lại danh sách dự án</a>
          <h1 class="case-hero-title">${esc(project.title)}</h1>
          <p class="case-hero-summary">${esc(project.summary)}</p>

          <div class="case-cover">
            <img src="${esc(project.cover)}" alt="${esc(project.title)}">
          </div>

          <div class="kpi-grid">
            ${project.metrics
              .map(
                (m) => `
              <div class="kpi-card">
                <div class="kpi-val">${esc(m.value)}</div>
                <div class="kpi-label">${esc(m.label)}</div>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="case-two-col">
            <div class="case-panel">
              <div>
                <h2>Bối cảnh &amp; bài toán</h2>
                <p>${esc(project.context)}</p>
              </div>
              <div>
                <h2>Chiến lược triển khai</h2>
                <ul class="timeline-list">
                  ${project.strategy.map((s) => `<li>${esc(s)}</li>`).join("")}
                </ul>
              </div>
            </div>

            <aside class="case-panel">
              <div>
                <h2>Thông tin dự án</h2>
                <div class="info-list">
                  <div class="info-row"><span>Thương hiệu</span><span>${esc(project.client)}</span></div>
                  <div class="info-row"><span>Hạng mục</span><span>${esc(project.category)}</span></div>
                  <div class="info-row"><span>Năm</span><span>${esc(project.year)}</span></div>
                  <div class="info-row"><span>Kết quả nổi bật</span><span>${esc(project.highlight)}</span></div>
                </div>
              </div>
              <div>
                <h2>Kênh &amp; công cụ</h2>
                <div class="tool-pills">
                  ${project.tools.map((t) => `<span>${esc(t)}</span>`).join("")}
                </div>
              </div>
            </aside>
          </div>

          <section style="margin-bottom:56px">
            <h2 class="section-title" style="font-size:28px;margin-bottom:20px">Hình ảnh &amp; tư liệu chiến dịch</h2>
            <div class="case-gallery-grid">
              ${project.gallery
                .map(
                  (g) => `
                <figure class="case-figure">
                  <img src="${esc(g.image)}" alt="${esc(g.caption)}" loading="lazy">
                  <figcaption>${esc(g.caption)}</figcaption>
                </figure>
              `
                )
                .join("")}
            </div>
          </section>

          <section>
            <div class="section-bar">
              <h2 class="section-title" style="font-size:28px">Dự án khác</h2>
              <a class="btn-outline" href="./projects.html">Xem tất cả ${ICONS.arrowRight}</a>
            </div>
            <div class="projects-grid">
              ${others.map(projectCardHTML).join("")}
            </div>
          </section>
        </div>
      </main>
    `;
  }

  function renderContactPage() {
    const main = document.getElementById("contact-main");
    if (!main) return;
    const c = DATA.contact;
    main.innerHTML = `
      <main class="page-main">
        <div class="container">
          <a class="back-link" href="./index.html">← Quay lại trang chủ</a>
          <h1 class="case-hero-title">Trò chuyện cùng mình</h1>
          <p class="section-lead">Bạn có dự án Digital Marketing, chiến dịch ra mắt sản phẩm hoặc muốn trao đổi cơ hội hợp tác? Gửi tin nhắn ngay bên dưới nhé.</p>

          <div class="contact-grid">
            <form class="case-panel" id="contact-form">
              <div class="form-field">
                <label for="cf-name">Họ và tên</label>
                <input id="cf-name" name="name" type="text" placeholder="Nguyễn Minh Anh" required>
              </div>
              <div class="form-field">
                <label for="cf-email">Email liên hệ</label>
                <input id="cf-email" name="email" type="email" placeholder="ban@congty.vn" required>
              </div>
              <div class="form-field">
                <label for="cf-msg">Nội dung cần trao đổi</label>
                <textarea id="cf-msg" name="message" rows="5" placeholder="Chia sẻ ngắn gọn về sản phẩm, mục tiêu hoặc thời gian dự kiến của bạn..." required></textarea>
              </div>
              <button class="btn-primary" type="submit">
                <span>Gửi tin nhắn</span>
                <span class="btn-icon">${ICONS.arrowRight}</span>
              </button>
              <div class="form-feedback" id="cf-feedback"></div>
            </form>

            <aside class="case-panel">
              <h2>Thông tin trực tiếp</h2>
              <div class="info-list">
                <div class="info-row"><span>Email</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div>
                <div class="info-row"><span>Điện thoại</span><a href="${esc(c.phoneHref)}">${esc(c.phoneDisplay)}</a></div>
                <div class="info-row"><span>Khu vực</span><span>${esc(c.location)}</span></div>
              </div>
              <div>
                <div class="timeline-subhead">Mạng xã hội</div>
                <div class="profile-cta-socials" style="margin-top:8px">
                  ${c.socials
                    .map(
                      (s) =>
                        `<a class="pc-social" style="background:var(--bg)" href="${esc(s.href)}" aria-label="${esc(s.label)}" title="${esc(s.label)}">${ICONS[s.icon] || ""}</a>`
                    )
                    .join("")}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    `;

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("cf-feedback");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name").value.trim();
      const email = document.getElementById("cf-email").value.trim();
      const msg = document.getElementById("cf-msg").value.trim();
      const subject = encodeURIComponent(`Liên hệ hợp tác từ ${name}`);
      const body = encodeURIComponent(`Họ tên: ${name}\nEmail: ${email}\n\nNội dung:\n${msg}`);
      feedback.textContent = `Cảm ơn ${name}! Đang mở ứng dụng email gửi tới ${c.email} — bạn cũng có thể gọi trực tiếp ${c.phoneDisplay}.`;
      feedback.classList.add("is-shown");
      window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
    });
  }

  function render404Page() {
    const main = document.getElementById("notfound-main");
    if (!main) return;
    main.innerHTML = `
      <main style="min-height:calc(100vh - 96px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 24px 80px;text-align:center">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;margin-bottom:20px">
          <h1 class="section-title">404 Không tìm thấy</h1>
          <span class="hero-avatar-tile" style="width:58px;height:58px"><img src="${esc(DATA.hero.avatar3d)}" alt="${esc(DATA.site.brandName)}"></span>
          <h1 class="section-title">trang này</h1>
        </div>
        <p class="section-lead" style="margin-bottom:28px">Rất tiếc, trang bạn đang tìm có thể đã được dời đi, đổi đường dẫn hoặc hiện tạm không khả dụng.</p>
        <a class="btn-outline" href="./index.html" style="height:46px;padding:0 22px;border-radius:14px">
          <span>Về trang chủ</span>
          ${ICONS.arrowUpRight}
        </a>
      </main>
    `;
  }

  function initReveal() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // Boot
  const page = document.body.getAttribute("data-page") || "home";
  if (page === "home") {
    document.title = DATA.site.title;
  }
  renderHeader(page);
  if (page === "home") {
    renderHome();
    renderProfileContact();
    renderFooter();
  } else if (page === "projects") {
    document.title = `Dự án — ${DATA.site.brandName}`;
    renderProjectsListing();
    renderProfileContact();
    renderFooter();
  } else if (page === "project") {
    renderProjectDetail();
    renderProfileContact();
    renderFooter();
  } else if (page === "contact") {
    document.title = `Liên hệ — ${DATA.site.brandName}`;
    renderContactPage();
    renderFooter();
  } else if (page === "404") {
    document.title = `404 — Không tìm thấy trang · ${DATA.site.brandName}`;
    render404Page();
  }
  initReveal();
})();
