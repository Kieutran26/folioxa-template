(() => {
  if (window.__folioxaCertModalInit) return;
  window.__folioxaCertModalInit = true;

  const CERTS = [
    {
      issuer: 'Google Skillshop',
      title: 'Google Ads Search & Display Certified',
      year: '2026',
      issued: 'Tháng 01, 2026',
      code: 'GADS-2026-0842',
      holder: 'Nguyễn Văn A',
      desc: 'Hoạch định từ khóa, tối ưu chiến dịch tìm kiếm & hiển thị, đấu thầu thông minh và đo lường chuyển đổi.',
      skills: ['Search Ads', 'Display & Remarketing', 'Conversion Tracking'],
      accent: '#2563eb',
      bg: '#ffffff',
      fg: '#181817',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M19.5 12.2c0-.6-.05-1.15-.15-1.7H12v3.2h4.2c-.2 1-.75 1.85-1.6 2.4v2h2.6c1.5-1.4 2.3-3.45 2.3-5.9z" fill="#4285F4"/><path d="M12 19.8c2.1 0 3.85-.7 5.15-1.9l-2.6-2c-.7.45-1.6.75-2.55.75-1.95 0-3.6-1.3-4.2-3.1H5.1v2.05A7.8 7.8 0 0 0 12 19.8z" fill="#34A853"/><path d="M7.8 13.55a4.7 4.7 0 0 1 0-3.1V8.4H5.1a7.8 7.8 0 0 0 0 7.2l2.7-2.05z" fill="#FBBC05"/><path d="M12 7.35c1.15 0 2.15.4 2.95 1.15l2.2-2.2A7.5 7.5 0 0 0 12 4.2 7.8 7.8 0 0 0 5.1 8.4l2.7 2.05c.6-1.8 2.25-3.1 4.2-3.1z" fill="#EA4335"/></svg>'
    },
    {
      issuer: 'Google Analytics Academy',
      title: 'Google Analytics 4 (GA4) Certification',
      year: '2025',
      issued: 'Tháng 09, 2025',
      code: 'GA4-89241',
      holder: 'Nguyễn Văn A',
      desc: 'Thiết lập sự kiện đo lường hành trình khách hàng, đọc phễu chuyển đổi và phân tích hiệu quả đa kênh.',
      skills: ['GA4 Events', 'Attribution Modeling', 'Looker Studio'],
      accent: '#ea580c',
      bg: '#fff7ed',
      fg: '#ea580c',
      svg: '<svg viewBox="0 0 24 24" fill="none"><rect x="4.5" y="13.5" width="3.5" height="6" rx="1.5" fill="currentColor"/><rect x="10.25" y="9" width="3.5" height="10.5" rx="1.5" fill="currentColor"/><rect x="16" y="4.5" width="3.5" height="15" rx="1.5" fill="currentColor"/></svg>'
    },
    {
      issuer: 'Meta Blueprint',
      title: 'Meta Certified Digital Marketing Associate',
      year: '2025',
      issued: 'Tháng 04, 2025',
      code: 'META-41902',
      holder: 'Nguyễn Văn A',
      desc: 'Xây dựng chiến dịch Facebook & Instagram Ads, thử nghiệm A/B nội dung và tối ưu chi phí tiếp cận.',
      skills: ['Meta Ads Manager', 'Audience Targeting', 'Creative A/B Testing'],
      accent: '#0284c7',
      bg: '#f0f9ff',
      fg: '#0284c7',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 14.2c0-2.7 1.7-5.7 3.8-5.7 1.6 0 2.7 1.4 3.7 3.2 1-1.8 2.1-3.2 3.7-3.2 2.1 0 3.8 3 3.8 5.7 0 2-1.2 3.3-2.9 3.3-1.6 0-2.8-1.2-4.6-4.1-1.8 2.9-3 4.1-4.6 4.1-1.7 0-2.9-1.3-2.9-3.3z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>'
    },
    {
      issuer: 'HubSpot Academy',
      title: 'Inbound & Content Marketing Certified',
      year: '2024',
      issued: 'Tháng 11, 2024',
      code: 'HUB-2024-773',
      holder: 'Nguyễn Văn A',
      desc: 'Kể chuyện thương hiệu gần gũi, xây dựng phễu nội dung thu hút khách hàng tự nhiên và nuôi dưỡng qua email.',
      skills: ['Content Strategy', 'Email Automation', 'Lead Nurturing'],
      accent: '#ea580c',
      bg: '#fff5f0',
      fg: '#ea580c',
      svg: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.2" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="6.5" r="2" stroke="currentColor" stroke-width="1.6"/><circle cx="6.5" cy="17.5" r="2" stroke="currentColor" stroke-width="1.6"/><path d="M14.3 9.7L16 8M8 16l1.7-1.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
    },
    {
      issuer: 'Semrush Academy',
      title: 'SEO & Keyword Strategy Specialist',
      year: '2024',
      issued: 'Tháng 06, 2024',
      code: 'SEMR-11820',
      holder: 'Nguyễn Văn A',
      desc: 'Nghiên cứu từ khóa theo ý định tìm kiếm, tối ưu On-page SEO và kiểm tra sức khỏe kỹ thuật website.',
      skills: ['Keyword Research', 'On-page SEO', 'Technical Audit'],
      accent: '#047857',
      bg: '#ecfdf5',
      fg: '#047857',
      svg: '<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6" stroke="currentColor" stroke-width="1.85"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    },
    {
      issuer: 'TikTok Academy',
      title: 'TikTok Performance & Creative Marketing',
      year: '2023',
      issued: 'Tháng 10, 2023',
      code: 'TTK-30519',
      holder: 'Nguyễn Văn A',
      desc: 'Lên ý tưởng video ngắn tự nhiên, tối ưu 3 giây đầu và chạy quảng cáo chuyển đổi trên TikTok Ads.',
      skills: ['Short-form Video', 'TikTok Ads', 'Hook & Retention'],
      accent: '#181817',
      bg: '#181817',
      fg: '#ffffff',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M14 5v9.2a3.3 3.3 0 1 1-2.5-3.2M14 5c.9 1.8 2.4 3 4.5 3.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    }
  ];

  const STYLE_ID = 'folioxa-cert-modal-style';
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .cert-modal-backdrop{
        position:fixed;
        inset:0;
        z-index:2147483000;
        background:rgba(18,18,17,.58);
        backdrop-filter:blur(8px);
        -webkit-backdrop-filter:blur(8px);
        display:flex;
        align-items:center;
        justify-content:center;
        padding:20px;
        opacity:0;
        pointer-events:none;
        transition:opacity .22s ease;
      }
      .cert-modal-backdrop[data-open="true"]{
        opacity:1;
        pointer-events:auto;
      }
      .cert-modal-dialog{
        width:100%;
        max-width:680px;
        max-height:92vh;
        overflow-y:auto;
        background:#ffffff;
        border:1px solid rgba(24,24,23,.1);
        border-radius:24px;
        padding:22px;
        box-shadow:0 28px 70px -20px rgba(0,0,0,.35);
        transform:translateY(12px) scale(.98);
        transition:transform .26s cubic-bezier(.22,1,.36,1);
        color:#181817;
      }
      .cert-modal-backdrop[data-open="true"] .cert-modal-dialog{
        transform:translateY(0) scale(1);
      }
      .cert-modal-topbar{
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:12px;
        margin-bottom:16px;
      }
      .cert-modal-counter{
        font-size:12px;
        font-weight:600;
        color:#8e8d87;
        font-variant-numeric:tabular-nums;
      }
      .cert-modal-close{
        width:34px;
        height:34px;
        border-radius:50%;
        border:1px solid #e4e3de;
        background:#ffffff;
        color:#181817;
        display:grid;
        place-items:center;
        cursor:pointer;
        transition:background .18s ease,color .18s ease,border-color .18s ease;
      }
      .cert-modal-close:hover{
        background:#181817;
        border-color:#181817;
        color:#ffffff;
      }
      .cert-paper{
        position:relative;
        background:linear-gradient(160deg,#ffffff 0%,#fafaf7 100%);
        border:1px solid #e4e3de;
        border-radius:18px;
        padding:28px 26px;
        overflow:hidden;
      }
      .cert-paper::before{
        content:"";
        position:absolute;
        inset:10px;
        border:1px solid rgba(24,24,23,.07);
        border-radius:12px;
        pointer-events:none;
      }
      .cert-paper-head{
        position:relative;
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:14px;
        margin-bottom:22px;
      }
      .cert-paper-issuer{
        display:flex;
        align-items:center;
        gap:12px;
      }
      .cert-paper-logo{
        width:44px;
        height:44px;
        border-radius:12px;
        display:grid;
        place-items:center;
        border:1px solid rgba(24,24,23,.1);
        flex:none;
      }
      .cert-paper-logo svg{width:22px;height:22px}
      .cert-paper-eyebrow{
        font-size:10.5px;
        font-weight:650;
        letter-spacing:.1em;
        text-transform:uppercase;
        color:#8e8d87;
      }
      .cert-paper-org{
        font-size:15px;
        font-weight:650;
        color:#181817;
        margin-top:2px;
      }
      .cert-paper-seal{
        width:48px;
        height:48px;
        border-radius:50%;
        border:1.5px dashed rgba(24,24,23,.18);
        display:grid;
        place-items:center;
        font-size:11px;
        font-weight:700;
        color:#181817;
        font-variant-numeric:tabular-nums;
        flex:none;
      }
      .cert-paper-body{
        position:relative;
        padding:6px 0 22px;
        border-bottom:1px solid #ecebe5;
      }
      .cert-paper-kicker{
        font-size:11px;
        font-weight:600;
        letter-spacing:.08em;
        text-transform:uppercase;
        color:#8e8d87;
        margin:0 0 8px;
      }
      .cert-paper-title{
        margin:0;
        font-size:clamp(22px,3.2vw,28px);
        font-weight:700;
        line-height:1.18;
        letter-spacing:-.035em;
        color:#181817;
      }
      .cert-paper-holder{
        margin:12px 0 0;
        font-size:14px;
        color:#5c5b57;
      }
      .cert-paper-holder strong{
        color:#181817;
        font-weight:650;
      }
      .cert-paper-desc{
        margin:12px 0 0;
        font-size:14px;
        line-height:1.6;
        color:#5c5b57;
      }
      .cert-paper-skills{
        display:flex;
        flex-wrap:wrap;
        gap:8px;
        margin-top:16px;
      }
      .cert-paper-skill{
        padding:4px 10px;
        border-radius:999px;
        background:#f3f3ef;
        border:1px solid #e7e6e0;
        font-size:12px;
        font-weight:500;
        color:#464541;
      }
      .cert-paper-meta{
        position:relative;
        display:grid;
        grid-template-columns:repeat(2,minmax(0,1fr));
        gap:12px;
        margin-top:18px;
      }
      .cert-paper-meta-item span{
        display:block;
        font-size:11px;
        font-weight:600;
        letter-spacing:.06em;
        text-transform:uppercase;
        color:#8e8d87;
      }
      .cert-paper-meta-item strong{
        display:block;
        margin-top:3px;
        font-size:13.5px;
        font-weight:650;
        color:#181817;
        font-variant-numeric:tabular-nums;
      }
      .cert-modal-actions{
        display:flex;
        align-items:center;
        justify-content:space-between;
        gap:10px;
        margin-top:18px;
      }
      .cert-modal-nav{
        display:inline-flex;
        gap:8px;
      }
      .cert-modal-btn{
        display:inline-flex;
        align-items:center;
        justify-content:center;
        gap:6px;
        height:38px;
        padding:0 14px;
        border-radius:999px;
        border:1px solid #e4e3de;
        background:#ffffff;
        color:#181817;
        font-size:13px;
        font-weight:600;
        cursor:pointer;
        transition:background .18s ease,color .18s ease,border-color .18s ease;
      }
      .cert-modal-btn:hover{
        background:#f5f5f2;
        border-color:#cfcec8;
      }
      .cert-modal-btn--primary{
        background:#181817;
        border-color:#181817;
        color:#ffffff;
      }
      .cert-modal-btn--primary:hover{
        background:#2e2e2c;
        border-color:#2e2e2c;
        color:#ffffff;
      }
    `;
    document.head.appendChild(style);
  }

  let backdrop = null;
  let currentIdx = 0;

  function ensureModal() {
    if (backdrop && document.body.contains(backdrop)) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'cert-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'cert-modal-title');
    backdrop.innerHTML = `
      <div class="cert-modal-dialog">
        <div class="cert-modal-topbar">
          <span class="cert-modal-counter" data-role="counter"></span>
          <button type="button" class="cert-modal-close" data-action="close" aria-label="Đóng">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          </button>
        </div>
        <div class="cert-paper" data-role="paper"></div>
        <div class="cert-modal-actions">
          <div class="cert-modal-nav">
            <button type="button" class="cert-modal-btn" data-action="prev">← Trước</button>
            <button type="button" class="cert-modal-btn" data-action="next">Tiếp →</button>
          </div>
          <button type="button" class="cert-modal-btn cert-modal-btn--primary" data-action="close">Đóng</button>
        </div>
      </div>
    `;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal();
        return;
      }
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const act = btn.getAttribute('data-action');
      if (act === 'close') closeModal();
      else if (act === 'prev') renderCert((currentIdx - 1 + CERTS.length) % CERTS.length);
      else if (act === 'next') renderCert((currentIdx + 1) % CERTS.length);
    });
    document.body.appendChild(backdrop);
    return backdrop;
  }

  function renderCert(idx) {
    currentIdx = idx;
    const c = CERTS[idx];
    const el = ensureModal();
    el.querySelector('[data-role="counter"]').textContent = `Chứng chỉ 0${idx + 1} / 0${CERTS.length}`;
    el.querySelector('[data-role="paper"]').innerHTML = `
      <div class="cert-paper-head">
        <div class="cert-paper-issuer">
          <span class="cert-paper-logo" style="background:${c.bg};color:${c.fg}">${c.svg}</span>
          <div>
            <div class="cert-paper-eyebrow">Chứng chỉ chuyên môn</div>
            <div class="cert-paper-org">${c.issuer}</div>
          </div>
        </div>
        <div class="cert-paper-seal">${c.year}</div>
      </div>
      <div class="cert-paper-body">
        <p class="cert-paper-kicker">Chứng nhận hoàn thành</p>
        <h3 id="cert-modal-title" class="cert-paper-title">${c.title}</h3>
        <p class="cert-paper-holder">Cấp cho <strong>${c.holder}</strong></p>
        <p class="cert-paper-desc">${c.desc}</p>
        <div class="cert-paper-skills">
          ${c.skills.map((s) => `<span class="cert-paper-skill">${s}</span>`).join('')}
        </div>
      </div>
      <div class="cert-paper-meta">
        <div class="cert-paper-meta-item">
          <span>Mã chứng chỉ</span>
          <strong>${c.code}</strong>
        </div>
        <div class="cert-paper-meta-item">
          <span>Thời gian cấp</span>
          <strong>${c.issued}</strong>
        </div>
      </div>
    `;
  }

  function openModal(idx) {
    const el = ensureModal();
    renderCert(idx);
    el.setAttribute('data-open', 'true');
    document.documentElement.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.removeAttribute('data-open');
    document.documentElement.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('.ct3-nav-btn');
    if (navBtn) {
      const track = navBtn.closest('.certificates-section')?.querySelector('.ct3-track');
      if (track) {
        const dir = navBtn.getAttribute('data-ct3-dir') === 'prev' ? -1 : 1;
        track.scrollBy({ left: dir * 370, behavior: 'smooth' });
      }
      return;
    }
    const btn = e.target.closest('.cert-view-btn');
    if (!btn) return;
    e.preventDefault();
    const idx = Number(btn.getAttribute('data-cert-idx'));
    if (!Number.isNaN(idx) && CERTS[idx]) openModal(idx);
  });

  document.addEventListener('keydown', (e) => {
    if (!backdrop || backdrop.getAttribute('data-open') !== 'true') return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft') renderCert((currentIdx - 1 + CERTS.length) % CERTS.length);
    else if (e.key === 'ArrowRight') renderCert((currentIdx + 1) % CERTS.length);
  });
})();
