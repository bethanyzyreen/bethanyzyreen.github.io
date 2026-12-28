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
    <footer style="margin-top: 35px; padding: 24px 0 12px; border-top: 1px dashed var(--dash); text-align: center; font-size: 14px;">
      © 2024 Bethany Zyreen
    </footer>`
};

document.querySelectorAll('[data-shared]').forEach((el) => {
  el.outerHTML = shared[el.dataset.shared];
});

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