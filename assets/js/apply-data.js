/**
 * apply-data.js
 * Đồng bộ dữ liệu từ data.js (window.PORTFOLIO_DATA) vào giao diện gốc
 * và xử lý menu mobile + cuộn mượt (không cần React/Framer runtime).
 */
(() => {
  const DATA = window.PORTFOLIO_DATA;

  // 1. Đảm bảo cuộn mượt toàn trang & kích hoạt hiển thị các khối có animation Framer
  document.documentElement.style.scrollBehavior = "smooth";

  function restoreStaticFramerElements() {
    // Khôi phục icon máy bay giấy trong nút tròn Liên hệ (Hero) nếu Phosphor chưa render
    document.querySelectorAll(".framer-1decttq-container").forEach((el) => {
      if (!el.querySelector("svg")) {
        el.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" style="width:20px;height:20px;display:block" aria-hidden="true"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      }
    });

    // Khôi phục icon chuột cuộn xuống nếu Phosphor chưa render
    document.querySelectorAll(".framer-d3pyfu-container").forEach((el) => {
      if (!el.querySelector("svg")) {
        el.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" style="width:20px;height:20px;display:block;color:#989897" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="6" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
      }
    });

    // Hiển thị các khối Framer scroll-trigger vốn có opacity:0 chờ JS (vd: dòng Cuộn xuống, cột trái "Một chút về tôi" trong #services)
    const hiddenNodes = document.querySelectorAll('#main [style*="opacity:0"], #main [style*="opacity: 0"], [data-framer-appear-id]');
    hiddenNodes.forEach((node) => {
      node.style.transition = "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
      node.style.opacity = "1";
      node.style.transform = "none";
    });
  }

  // 2. Xử lý nút Menu Mobile trên thanh điều hướng gốc
  function initMobileMenu() {
    const burgerBtns = document.querySelectorAll('[data-framer-name="Mobile"] [data-framer-name="Menu"], [data-framer-name="Mobile"] [data-highlight="true"]');
    if (!burgerBtns.length) return;

    const dropdown = document.createElement("div");
    dropdown.id = "folioxa-mobile-dropdown";
    dropdown.style.cssText =
      "position:fixed;top:86px;right:20px;width:220px;padding:18px 20px;border-radius:22px;background:#fff;border:1px solid #edeff3;box-shadow:0 18px 40px -16px rgba(23,24,28,.22);display:none;flex-direction:column;z-index:9999;font-family:'Afacad Flux',sans-serif;";
    dropdown.innerHTML = `
      <a href="./index.html" style="padding:11px 0;font-size:16px;font-weight:500;color:#212121;text-decoration:none;border-bottom:1px solid #edeff3;">Trang chủ</a>
      <a href="./projects.html" style="padding:11px 0;font-size:16px;font-weight:500;color:#212121;text-decoration:none;border-bottom:1px solid #edeff3;">Dự án</a>
      <a href="#services" style="padding:11px 0;font-size:16px;font-weight:500;color:#212121;text-decoration:none;">Giới thiệu</a>
      <a href="./contact.html" style="margin-top:12px;height:44px;border-radius:12px;border:1px solid #edeff3;background:#fff;color:#212121;font-size:15px;font-weight:600;text-decoration:none;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px -6px rgba(23,24,28,.16);">Liên hệ</a>
    `;
    document.body.appendChild(dropdown);

    let open = false;
    const toggle = (force) => {
      open = typeof force === "boolean" ? force : !open;
      dropdown.style.display = open ? "flex" : "none";
    };

    burgerBtns.forEach((btn) => {
      btn.style.cursor = "pointer";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
    });

    dropdown.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    document.addEventListener("click", (e) => {
      if (open && !dropdown.contains(e.target)) toggle(false);
    });
    document.addEventListener("keydown", (e) => {
      if (open && e.key === "Escape") toggle(false);
    });
  }

  // 3. Đồng bộ dữ liệu từ data.js vào giao diện gốc khi khách chỉnh sửa data.js
  function applyPortfolioData() {
    if (!DATA) return;

    if (DATA.site?.title) document.title = DATA.site.title;

    // Ảnh đại diện Hero & Avatar 3D
    if (DATA.hero?.profilePhoto) {
      document.querySelectorAll('img[src*="avatar-profile"]').forEach((img) => {
        img.src = DATA.hero.profilePhoto;
        img.srcset = DATA.hero.profilePhoto;
        if (DATA.site?.brandName) img.alt = DATA.site.brandName;
      });
    }
    if (DATA.hero?.avatar3d) {
      document.querySelectorAll('img[src*="avatar-3d"]').forEach((img) => {
        img.src = DATA.hero.avatar3d;
        img.srcset = DATA.hero.avatar3d;
      });
    }

    // Thẻ liên hệ #profile-contact
    const pc = document.getElementById("profile-contact");
    if (pc && DATA.contact) {
      const h2 = pc.querySelector("h2");
      if (h2 && DATA.site?.brandName) h2.textContent = DATA.site.brandName;
      const sub = pc.querySelector(".profile-cta-sub");
      if (sub && DATA.contact.tagline) sub.textContent = DATA.contact.tagline;
      const photo = pc.querySelector(".profile-cta-photo");
      if (photo && DATA.contact.portraitImage) {
        photo.src = DATA.contact.portraitImage;
        if (DATA.site?.brandName) photo.alt = DATA.site.brandName;
      }
      const mailLink = pc.querySelector('a[href^="mailto:"]');
      if (mailLink && DATA.contact.email) {
        mailLink.href = `mailto:${DATA.contact.email}`;
        const sp = mailLink.querySelector("span");
        if (sp) sp.textContent = DATA.contact.email;
      }
      const telLink = pc.querySelector('a[href^="tel:"]');
      if (telLink && DATA.contact.phoneDisplay) {
        telLink.href = DATA.contact.phoneHref || `tel:${DATA.contact.phoneDisplay.replace(/\s+/g, "")}`;
        const sp = telLink.querySelector("span");
        if (sp) sp.textContent = DATA.contact.phoneDisplay;
      }
    }

    // Footer
    const footer = document.querySelector(".site-footer");
    if (footer && DATA.site && DATA.contact) {
      const pill = footer.querySelector(".site-footer-pill");
      if (pill && DATA.site.statusText) pill.textContent = DATA.site.statusText;
      const mail = footer.querySelector(".site-footer-mail");
      if (mail && DATA.contact.email) {
        mail.href = `mailto:${DATA.contact.email}`;
        const sp = mail.querySelector("span");
        if (sp) sp.textContent = DATA.contact.email;
      }
      const note = footer.querySelector(".site-footer-note");
      if (note && DATA.contact.footerBlurb) note.textContent = DATA.contact.footerBlurb;
      const wm = footer.querySelector(".site-footer-wordmark");
      if (wm && DATA.site.wordmark) wm.textContent = DATA.site.wordmark;
      const copy = footer.querySelector(".site-footer-bar > span");
      if (copy && DATA.site.copyright) copy.textContent = DATA.site.copyright;
    }

    // Cập nhật nút điều hướng carousel chứng chỉ (trường hợp cert-modal.js chưa bind)
    const ctTrack = document.querySelector(".ct3-track");
    if (ctTrack) {
      document.querySelectorAll(".ct3-nav-btn").forEach((btn) => {
        if (btn.dataset.bound) return;
        btn.dataset.bound = "1";
        btn.addEventListener("click", () => {
          const dir = btn.getAttribute("data-ct3-dir") === "prev" ? -1 : 1;
          ctTrack.scrollBy({ left: dir * 380, behavior: "smooth" });
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      restoreStaticFramerElements();
      initMobileMenu();
      applyPortfolioData();
    });
  } else {
    restoreStaticFramerElements();
    initMobileMenu();
    applyPortfolioData();
  }
})();
