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
    arrowUpRight: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowUpRight20: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5.5 14.5L14.5 5.5M14.5 5.5H7.25M14.5 5.5V12.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowUp: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 12.5V3.5M4.5 7L8 3.5 11.5 7" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevronRight: `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" stroke-width="1.75"/><path d="M4.5 7l7.5 5.5L19.5 7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.5 4.5h3.2l1.4 3.7-2 1.5a11.5 11.5 0 0 0 6.2 6.2l1.5-2 3.7 1.4v3.2a1.8 1.8 0 0 1-1.9 1.8A15.2 15.2 0 0 1 3.7 6.4 1.8 1.8 0 0 1 5.5 4.5Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    mouse: `<svg class="hero-mouse-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="6" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    burger: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    badgeMark: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 4h12v5.5h-6L6 4zm0 5.5h6l6 5.5H6V9.5zm0 5.5h6V20l-6-5z" fill="currentColor"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.94 8.5V18M6.94 5.5v.01M11.2 18v-5.2c0-1.65 1.1-2.8 2.65-2.8 1.5 0 2.45 1.05 2.45 2.8V18M11.2 10.2V18" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 4.5l15 15M19.5 4.5l-15 15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    dribbble: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.75"/><path d="M8.5 4.8c3.6 4.4 5.4 8.4 6.6 14.3M4.4 10.4c4.8.2 9.2-.7 12.6-4.1M5.6 16.9c3.4-3.7 7.6-5.2 14-4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    behance: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.84 10.89c1.24-.52 1.88-1.45 1.88-2.76 0-2.16-1.64-3.13-4.13-3.13H2v13h4.96c2.77 0 4.44-1.31 4.44-3.79 0-1.6-.77-2.8-2.56-3.32ZM4.63 7.1h1.7c1.05 0 1.77.38 1.77 1.32 0 .97-.68 1.4-1.7 1.4H4.63V7.1Zm1.92 8.75H4.63v-3.1h1.96c1.23 0 2.04.47 2.04 1.59 0 1.15-.82 1.51-2.08 1.51ZM19.9 7.2h-4.6V5.6h4.6v1.6Zm-2.25 1.15c-2.78 0-4.65 2.05-4.65 4.92 0 3.04 1.85 4.88 4.74 4.88 2.13 0 3.74-1.01 4.3-2.96h-2.3c-.29.74-1.04 1.12-1.93 1.12-1.35 0-2.23-.77-2.36-2.34h6.78c.17-3.44-1.57-5.62-4.58-5.62Zm-2.2 3.85c.14-1.26.94-2.02 2.18-2.02 1.21 0 1.98.73 2.12 2.02h-4.3Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`,
  };

  const WH_LOGOS = [
    { cls: "wh-logo--stonks", svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 16.5L9.5 12L12.75 15.25L18.5 8.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5 8.5H18.5V12.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` },
    { cls: "wh-logo--flowerzzz", svg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="7.5" r="2.6" stroke="currentColor" stroke-width="1.75"/><circle cx="12" cy="16.5" r="2.6" stroke="currentColor" stroke-width="1.75"/><circle cx="7.5" cy="12" r="2.6" stroke="currentColor" stroke-width="1.75"/><circle cx="16.5" cy="12" r="2.6" stroke="currentColor" stroke-width="1.75"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>` },
    { cls: "wh-logo--lumina", svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 4.5L14.2 9.8L19.5 12L14.2 14.2L12 19.5L9.8 14.2L4.5 12L9.8 9.8L12 4.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>` },
    { cls: "wh-logo--kora", svg: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="13" y="5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="5" y="13" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.8"/><circle cx="16" cy="16" r="3" stroke="currentColor" stroke-width="1.8"/></svg>` },
  ];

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
            <a class="nav-link" href="./index.html#services">Giới thiệu</a>
            <a class="nav-cta" href="./contact.html">Liên hệ</a>
          </div>
          <button class="nav-burger" type="button" aria-label="Mở menu" aria-expanded="false">
            ${ICONS.burger}
          </button>
          <div class="nav-mobile-menu" role="menu">
            <a class="mob-link" href="./index.html">Trang chủ</a>
            <a class="mob-link" href="./projects.html">Dự án</a>
            <a class="mob-link" href="./index.html#services">Giới thiệu</a>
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

  function mpCardHTML(p) {
    return `
      <a class="mp-card" href="./project.html?slug=${encodeURIComponent(p.slug)}">
        <div class="mp-thumb">
          <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">
          ${p.metricBadge ? `<span class="mp-metric">${esc(p.metricBadge)}</span>` : ""}
        </div>
        <div class="mp-body">
          <div class="mp-meta">
            <span class="mp-brand">${esc(p.client)} · ${esc(p.category)}</span>
            <span class="mp-year">${esc(p.year)}</span>
          </div>
          <h3 class="mp-title">${esc(p.title)}</h3>
          <p class="mp-desc">${esc(p.summary)}</p>
          <span class="mp-cta"><span>Xem case study</span>${ICONS.arrowUpRight}</span>
        </div>
      </a>
    `;
  }

  function renderProfileContact() {
    const mount = document.getElementById("profile-contact-mount");
    if (!mount) return;
    const c = DATA.contact;
    mount.innerHTML = `
      <section class="profile-cta-band" id="profile-contact">
        <div class="profile-cta-wrap">
          <div class="profile-cta-card">
            <div class="profile-cta-content">
              <div class="profile-cta-top">
                <h2>${esc(DATA.site.brandName)}</h2>
                <p class="profile-cta-sub">${esc(c.tagline)}</p>
                <span class="profile-cta-badge">${ICONS.badgeMark}${esc(c.badge)}</span>
              </div>
              <div class="profile-cta-bottom">
                <div class="profile-cta-contacts">
                  <a class="profile-cta-email" href="mailto:${esc(c.email)}">
                    ${ICONS.mail}
                    <span>${esc(c.email)}</span>
                  </a>
                  <a class="profile-cta-email" href="${esc(c.phoneHref)}">
                    ${ICONS.phone}
                    <span>${esc(c.phoneDisplay)}</span>
                  </a>
                </div>
                <div class="profile-cta-actions">
                  <a class="profile-cta-btn" href="./contact.html">
                    <span>Trò chuyện với mình</span>
                    ${ICONS.arrowRight}
                  </a>
                  <div class="profile-cta-socials" aria-label="Mạng xã hội">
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
        <div class="site-footer-inner">
          <div class="site-footer-open">
            <div class="site-footer-grid">
              <div class="site-footer-cta">
                <span class="site-footer-pill">${esc(DATA.site.statusText)}</span>
                <a class="site-footer-mail" href="mailto:${esc(c.email)}">
                  <span>${esc(c.email)}</span>
                  ${ICONS.arrowUpRight20}
                </a>
                <p class="site-footer-note">${esc(c.footerBlurb)}</p>
              </div>
              <div class="site-footer-cols">
                <div class="site-footer-col">
                  <h4>Khám phá</h4>
                  <ul>
                    <li><a href="./index.html#services">Lịch sử làm việc</a></li>
                    <li><a href="./index.html#skills">Kỹ năng</a></li>
                    <li><a href="./projects.html">Dự án</a></li>
                    <li><a href="./index.html#how-its-works-1">Dự án cá nhân</a></li>
                    <li><a href="./index.html#certificates">Chứng chỉ</a></li>
                  </ul>
                </div>
                <div class="site-footer-col">
                  <h4>Kết nối</h4>
                  <ul>
                    <li><a href="./contact.html">Trang liên hệ</a></li>
                    ${c.socials
                      .map((s) => `<li><a href="${esc(s.href)}">${esc(s.label)}</a></li>`)
                      .join("")}
                  </ul>
                </div>
              </div>
            </div>
            <div class="site-footer-wordmark" aria-hidden="true">${esc(DATA.site.wordmark)}</div>
            <div class="site-footer-bar">
              <span>${esc(DATA.site.copyright)}</span>
              <a class="site-footer-up" href="#top" id="back-to-top-btn">
                <span>Lên đầu trang</span>
                ${ICONS.arrowUp}
              </a>
            </div>
          </div>
        </div>
      </footer>
    `;

    document.getElementById("back-to-top-btn")?.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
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

    let whIdx = 0;

    main.innerHTML = `
      <!-- HERO -->
      <section class="hero-section" id="top">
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

      <!-- ABOUT & WORK HISTORY (EXACT 2-COL STICKY + .work-history) -->
      <section class="about-band" id="services">
        <div class="container">
          <div class="about-split">
            <div class="about-sticky">
              <span class="about-tag">Giới thiệu</span>
              <h2>${esc(ab.heading)}</h2>
              <p>${esc(ab.bio)}</p>
              <a class="btn-primary" href="${esc(ab.ctaHref)}">
                <span>${esc(ab.ctaLabel)}</span>
                <span class="btn-icon">${ICONS.arrowRight}</span>
              </a>
            </div>

            <section class="work-history">
              <div class="wh-top">
                <h3>Lịch sử làm việc</h3>
                <span class="wh-span">${esc(ab.timelineSummary)}</span>
              </div>
              ${ab.history
                .map(
                  (group) => `
                <div class="wh-group">
                  <div class="wh-year">
                    <time datetime="${esc(group.year)}">${esc(group.year)}</time>
                    <span>${esc(group.countLabel)}</span>
                  </div>
                  <ol>
                    ${group.items
                      .map((item) => {
                        const logo = WH_LOGOS[whIdx++ % WH_LOGOS.length];
                        return `
                        <li>
                          <article>
                            <header>
                              <div class="wh-brand">
                                <span class="wh-logo ${logo.cls}" aria-hidden="true">${logo.svg}</span>
                                <div class="wh-title"><h4>${esc(item.company)}</h4></div>
                              </div>
                            </header>
                            <div class="wh-scope">
                              <h5 class="wh-label">Phạm vi công việc</h5>
                              <ul>
                                ${item.scope.map((s) => `<li>${esc(s)}</li>`).join("")}
                              </ul>
                            </div>
                            <div class="wh-result">
                              <h5 class="wh-label">Kết quả</h5>
                              <p><mark class="wh-hl">${esc(item.resultMetric)}</mark> <b>${esc(item.resultLabel)}</b> — ${esc(item.resultDetail)}</p>
                            </div>
                          </article>
                        </li>`;
                      })
                      .join("")}
                  </ol>
                </div>
              `
                )
                .join("")}
            </section>
          </div>
        </div>
      </section>

      <!-- SKILLS (EXACT .skills-band / .ski-grid) -->
      <section class="skills-band" id="skills">
        <div class="skills-section">
          <div class="ski-head">
            <h2>${esc(sk.heading)}</h2>
            <p class="ski-lead">${esc(sk.lead)}</p>
          </div>
          <div class="ski-filters" role="group" aria-label="Lọc kỹ năng">
            ${sk.categories
              .map(
                (cat, idx) =>
                  `<button type="button" class="ski-filter ${idx === 0 ? "is-active" : ""}" aria-pressed="${idx === 0 ? "true" : "false"}" data-ski-filter="${esc(cat.id)}">${esc(cat.label)}</button>`
              )
              .join("")}
          </div>
          <div class="ski-grid">
            ${sk.items
              .map(
                (item, idx) => `
              <article class="ski-tile is-in" data-ski-cat="${esc(item.category)}" style="--d:${idx * 45}ms;--glow:${esc(item.glow || "rgba(47,143,155,.16)")}">
                <div class="ski-icon" style="background:${esc(item.iconBg || "#f5f5f3")};" aria-hidden="true">
                  <img src="${esc(item.logo)}" alt="${esc(item.name)}" loading="lazy">
                </div>
                <h3 class="ski-name">${esc(item.name)}</h3>
                <p class="ski-sub">${esc(item.desc)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- FEATURED PROJECTS (EXACT .my-projects-wrap) -->
      <section class="band-center" id="projects">
        <div class="my-projects-wrap">
          <div class="mp-header">
            <div class="mp-head-left">
              <h2>Các dự án tiêu biểu</h2>
            </div>
            <a class="mp-all-btn" href="./projects.html">
              <span>Xem tất cả dự án</span>
              ${ICONS.arrowUpRight}
            </a>
          </div>
          <div class="mp-grid">
            ${featured.map(mpCardHTML).join("")}
          </div>
        </div>
      </section>

      <!-- PERSONAL PROJECTS (EXACT .personal-projects) -->
      <section class="band-center" id="how-its-works-1">
        <div class="personal-projects">
          <div class="pp5-head">
            <div class="pp5-head-left">
              <h2>${esc(pp.heading)}</h2>
            </div>
            <p class="pp5-lead">${esc(pp.lead)}</p>
          </div>
          <div class="pp5-gallery">
            ${pp.items
              .map(
                (item, idx) => `
              <article class="pp5-panel ${idx === 0 ? "is-active" : ""}" data-pp5-idx="${idx}" aria-expanded="${idx === 0 ? "true" : "false"}" tabindex="0">
                <img class="pp5-img" src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy">
                <div class="pp5-scrim" aria-hidden="true"></div>
                <div class="pp5-collapsed" aria-hidden="true">
                  <span class="pp5-c-num">${esc(item.num)}</span>
                  <span class="pp5-c-title">${esc(item.title)}</span>
                </div>
                <div class="pp5-inner">
                  <div class="pp5-top">
                    <span class="pp5-pill">${esc(item.num)} · ${esc(item.status)}</span>
                    <a class="pp5-open-link" href="${esc(item.href)}" aria-label="Xem dự án ${esc(item.title)}">${ICONS.arrowUpRight}</a>
                  </div>
                  <div class="pp5-bottom">
                    <h3>${esc(item.title)}</h3>
                    <p>${esc(item.desc)}</p>
                    <div class="pp5-tags">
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

      <!-- CERTIFICATES (EXACT .certificates-section) -->
      <section class="band-center" id="certificates">
        <section class="certificates-section">
          <div class="ct3-header">
            <div class="ct3-head-left">
              <h2>${esc(ct.heading)}</h2>
            </div>
            <div class="ct3-controls">
              <span class="ct3-count">${String(ct.items.length).padStart(2, "0")} chứng chỉ</span>
              <button type="button" class="ct3-nav-btn" data-ct3-dir="prev" aria-label="Cuộn sang trái">${ICONS.chevronLeft}</button>
              <button type="button" class="ct3-nav-btn" data-ct3-dir="next" aria-label="Cuộn sang phải">${ICONS.chevronRight}</button>
            </div>
          </div>
          <div class="ct3-track">
            ${ct.items
              .map(
                (c, idx) => `
              <article class="ct3-diploma">
                <span class="ct3-bar" style="background:${esc(c.bar || "linear-gradient(90deg,#2f8f9b,#b9e4e8)")}" aria-hidden="true"></span>
                <div class="ct3-frame">
                  <div class="ct3-top">
                    <span class="ct3-logo" style="background:#ffffff;color:#181817" aria-hidden="true">
                      <img src="${esc(c.logo)}" alt="${esc(c.issuer)}" style="width:24px;height:24px;object-fit:contain">
                    </span>
                    <span class="ct3-seal">${esc(c.year)}</span>
                  </div>
                  <div class="ct3-body">
                    <p class="ct3-kicker">Chứng nhận · ${esc(c.issuer)}</p>
                    <h3 class="ct3-title">${esc(c.title)}</h3>
                    <p class="ct3-desc">${esc(c.desc)}</p>
                  </div>
                  <div class="ct3-foot">
                    <span class="ct3-code">Mã: ${esc(c.code)}</span>
                    <button type="button" class="cert-view-btn ct3-btn" data-cert-idx="${idx}">
                      <span>Xem chứng chỉ</span>
                      ${ICONS.arrowUpRight}
                    </button>
                  </div>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </section>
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
    main.querySelectorAll("[data-ski-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-ski-filter");
        main.querySelectorAll("[data-ski-filter]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        main.querySelectorAll("[data-ski-cat]").forEach((tile) => {
          const match = cat === "all" || tile.getAttribute("data-ski-cat") === cat;
          tile.classList.toggle("is-dim", !match);
          tile.style.display = match ? "" : "none";
        });
      });
    });

    // Personal Projects expanding gallery interaction
    const panels = main.querySelectorAll(".pp5-panel");
    const activatePanel = (idx) => {
      panels.forEach((p, i) => {
        const on = i === idx;
        p.classList.toggle("is-active", on);
        p.setAttribute("aria-expanded", on ? "true" : "false");
      });
    };
    panels.forEach((panel, idx) => {
      panel.addEventListener("click", (e) => {
        if (e.target.closest(".pp5-open-link")) return;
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
    const track = main.querySelector(".ct3-track");
    main.querySelector('[data-ct3-dir="prev"]')?.addEventListener("click", () => {
      track?.scrollBy({ left: -380, behavior: "smooth" });
    });
    main.querySelector('[data-ct3-dir="next"]')?.addEventListener("click", () => {
      track?.scrollBy({ left: 380, behavior: "smooth" });
    });

    // Certificate modal
    const modal = document.getElementById("cert-modal");
    const closeModal = () => modal?.classList.remove("is-open");
    main.querySelectorAll("[data-cert-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = ct.items[Number(btn.getAttribute("data-cert-idx"))];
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
        <div class="band-center" style="padding-top:12px">
          <div class="my-projects-wrap">
            <a class="back-link" href="./index.html">← Quay lại trang chủ</a>
            <div class="mp-header">
              <div class="mp-head-left">
                <h2>Các dự án tiêu biểu</h2>
              </div>
            </div>
            <div class="mp-grid">
              ${DATA.projects.map(mpCardHTML).join("")}
            </div>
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

          <div class="my-projects-wrap" style="padding:0">
            <div class="mp-header">
              <div class="mp-head-left">
                <h2 style="font-size:28px">Dự án khác</h2>
              </div>
              <a class="mp-all-btn" href="./projects.html">
                <span>Xem tất cả</span>
                ${ICONS.arrowUpRight}
              </a>
            </div>
            <div class="mp-grid">
              ${others.map(mpCardHTML).join("")}
            </div>
          </div>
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
})();
