const LABEL_STYLE = 'font-family:var(--mono);font-size:13px;color:var(--accent)';
const CARD_STYLE = 'background:#fffaf6;border-color:var(--line);border-radius:20px';
const BTN_CLASS = 'btn rounded-pill px-4 py-2 fw-semibold';
const BTN_SOLID_STYLE = 'background:var(--ink);border-color:var(--ink);color:var(--paper)';
const CHIP_STYLE = 'font-family:var(--mono);font-size:13px;border:1px solid #c97b63;border-radius:99px;padding:5px 12px';

const renderChips = (items) => items.map((item) => `<li style="${CHIP_STYLE}">${item}</li>`).join('');

const NAV = [
  ['About', 'index.html'],
  ['Experience', 'experience.html'],
  ['Work', 'work.html'],
  ['Contact', 'contact.html'],
];
const currentPage = location.pathname.split('/').pop() || 'index.html';

const MENU_CARD_STYLE = 'width:236px;min-width:0;padding:10px;margin-top:15px;background:#fffaf6;border:1px solid var(--line);border-radius:16px;box-shadow:0 14px 32px rgba(61,34,25,.18)';
const MENU_CARET_STYLE = 'position:absolute;top:-7px;right:14px;width:12px;height:12px;background:#fffaf6;border-top:1px solid var(--line);border-left:1px solid var(--line);transform:rotate(45deg)';
const MENU_LINK_STYLE = 'display:flex;align-items:center;justify-content:space-between;padding:12px;border-radius:10px;font-family:var(--display);font-size:21px;font-weight:500;line-height:1.2;color:var(--ink);background:transparent';
const MENU_NUM_STYLE = 'font-family:var(--mono);font-size:12px;font-weight:400;color:var(--accent)';

const renderDesktopLinks = () => NAV.map(([label, href]) => `<li class="nav-item ms-4"><a class="nav-link px-0" href="${href}" style="${href === currentPage ? 'border-bottom:2px solid var(--ink)' : ''}">${label}</a></li>`).join('');

const renderMenuLinks = () => NAV.map(([label, href], i) => {
  const on = href === currentPage;
  return `<li style="margin-bottom:2px"><a class="dropdown-item"${on ? ' aria-current="page"' : ''} href="${href}" style="${MENU_LINK_STYLE}${on ? ';background:#f6e3d9;font-weight:700' : ''}">${label}<span style="${MENU_NUM_STYLE}">${on ? '\u25CF ' : ''}0${i + 1}</span></a></li>`;
}).join('');

const shared = {
  header: `
        <header class="sticky-top py-2 py-md-4" style="background:var(--paper);border-bottom:1px solid var(--line);font-family:var(--mono);font-size:14px;z-index:10">
      <nav class="navbar navbar-light container-fluid px-4 py-0" aria-label="Main navigation">
        <span class="navbar-brand fw-bold py-2 py-md-3 m-0" style="font-size:14px">Bethany Zyreen / PORTFOLIO</span>

        <ul class="navbar-nav flex-row d-none d-md-flex">${renderDesktopLinks()}</ul>

        <div class="dropdown d-md-none">
          <button type="button" class="d-flex align-items-center justify-content-center p-0"
            style="width:40px;height:36px;border:1px solid var(--ink);border-radius:8px;background:transparent;color:var(--ink)"
            data-bs-toggle="dropdown" aria-expanded="false" aria-label="Toggle navigation">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
          <ul class="dropdown-menu dropdown-menu-end" style="${MENU_CARD_STYLE}">
            <li role="presentation" aria-hidden="true" style="${MENU_CARET_STYLE}"></li>
            ${renderMenuLinks()}
          </ul>
        </div>
      </nav>
    </header>`,

  footer: `
    <footer style="margin-top: 64px; background: #fff6f0; border-top: 3px solid #c97b63; color: #3d2219;">
  <div style="max-width: 1128px; margin: 0 auto; padding: 44px 24px 24px;">

    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 40px;">

      <div style="max-width: 320px;">
        <div style="display: flex; align-items: center; gap: 16px;">
          <img src="assets/img/Group20.svg" alt="Bethany Zyreen logo"
               style="width: 64px; height: 64px; border-radius: 50%; border: 1px solid #f0cfc2; background: #fff;">
          <div>
            <div style="font-family: 'Playfair Display', serif; font-size: 26px; line-height: 1.1;">Bethany Zyreen</div>
            <div style="font-family: var(--font-mono); font-size: 12px; letter-spacing: .14em; color: #a85a43; margin-top: 6px;">PORTFOLIO</div>
          </div>
        </div>
        <p style="margin: 18px 0 0; font-size: 15px; line-height: 1.7;">IT student building PHP and MySQL systems.</p>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 24px 72px; font-size: 15px;">
        <nav aria-label="Footer" style="display: flex; flex-direction: column; gap: 4px;">
          <span style="font-family: var(--font-mono); font-size: 12px; color: #a85a43; margin-bottom: 6px;">Navigate</span>
          <a href="index.html#about" style="padding: 6px 0; color: #3d2219; text-decoration: none;">About</a>
          <a href="work.html" style="padding: 6px 0; color: #3d2219; text-decoration: none;">Work</a>
          <a href="experience.html" style="padding: 6px 0; color: #3d2219; text-decoration: none;">Experience</a>
          <a href="contact.html" style="padding: 6px 0; color: #3d2219; text-decoration: none;">Contact</a>
        </nav>
        <div style="display: flex; flex-direction: column; gap: 4px;">
          <span style="font-family: var(--font-mono); font-size: 12px; color: #a85a43; margin-bottom: 6px;">Reach me</span>
          <a href="mailto:bethany.zyreenamosco4@email.com" style="padding: 6px 0; color: #3d2219; text-decoration: underline;">bethany.zyreenamosco4@email.com</a>
          <span style="padding: 6px 0;">Tanauan, Batangas</span>
        </div>
      </div>

    </div>

    <div style="margin-top: 36px; padding-top: 16px; border-top: 1px dashed var(--dash); font-family: var(--font-mono); font-size: 13px;">
      © 2026 Bethany Zyreen
    </div>

  </div>
</footer>`
};

document.querySelectorAll('[data-shared]').forEach((el) => {
  el.outerHTML = shared[el.dataset.shared];
});

const footerEl = document.querySelector('footer[style*="margin-top: 64px"]');
if (footerEl) {
  const wrapper = footerEl.closest('.container');
  if (wrapper) wrapper.style.paddingBottom = '0';
  document.body.style.marginBottom = '0';
}

const mobileMenu = document.querySelector('header .dropdown');
if (mobileMenu) {
  const btn = mobileMenu.querySelector('button');
  const icon = btn.querySelector('path');
  mobileMenu.addEventListener('show.bs.dropdown', () => {
    btn.style.background = 'var(--ink)';
    btn.style.color = 'var(--paper)';
    icon.setAttribute('d', 'M5 5l14 14M19 5L5 19');
  });
  mobileMenu.addEventListener('hide.bs.dropdown', () => {
    btn.style.background = 'transparent';
    btn.style.color = 'var(--ink)';
    icon.setAttribute('d', 'M4 7h16M4 12h16M4 17h16');
  });
}