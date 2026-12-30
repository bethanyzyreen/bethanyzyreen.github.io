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
const MENU_LINK_STYLE = 'display:flex;align-items:center;justify-content:space-between;padding:12px;border-radius:10px;font-family:var(--display);font-size:16px;font-weight:500;line-height:1.2;color:var(--ink);background:transparent';
const MENU_NUM_STYLE = 'font-family:var(--mono);font-size:12px;font-weight:400;color:var(--accent)';
const TAB_STYLE = 'position:relative;display:flex;align-items:center;gap:10px;height:45px;padding:0 22px;border-radius:15px 15px 0 0;background:#fbede6;color:#3d2219;font-family:var(--mono);font-size:14px;text-decoration:none;white-space:nowrap;transition:height .18s ease';
const TAB_ACTIVE_STYLE = ';height:56px;padding:0 30px;border-radius:18px 18px 0 0;background:#f0dacf;font-family:Playfair Display,serif;font-size:18px;font-weight:700';
const TAB_NUM_STYLE = 'font-family:var(--mono);font-size:12px;font-weight:400;color:#a85a43';
const FLARE_STYLE = 'position:absolute;bottom:0;width:14px;height:14px;pointer-events:none';
const LAST_TAB_STYLE = ';padding-right:25px;border-radius:18px 24px 47px 0 / 18px 24px 39px 0';

const renderFlares = (isLast) => `<span aria-hidden="true" style="${FLARE_STYLE};right:100%;background:radial-gradient(circle at 0 0,transparent 13.5px,#f0dacf 14px)"></span>${isLast ? '' : `<span aria-hidden="true" style="${FLARE_STYLE};left:100%;background:radial-gradient(circle at 100% 0,transparent 13.5px,#f0dacf 14px)"></span>`}`;

const renderDesktopLinks = () => NAV.map(([label, href], i) => {
  const on = href === currentPage;
  const isLast = i === NAV.length - 1;
  const hover = on ? '' : ` onmouseenter="this.style.height='56px'" onmouseleave="this.style.height='50px'"`;
  return `<li><a${on ? ' aria-current="page"' : ''} href="${href}" style="${TAB_STYLE}${on ? TAB_ACTIVE_STYLE : ''}${isLast ? LAST_TAB_STYLE : ''}"${hover}><span style="${TAB_NUM_STYLE}">0${i + 1}</span>${label}${on ? renderFlares(isLast) : ''}</a></li>`;
}).join('');

const renderMenuLinks = () => NAV.map(([label, href], i) => {
  const on = href === currentPage;
  return `<li style="margin-bottom:2px"><a class="dropdown-item"${on ? ' aria-current="page"' : ''} href="${href}" style="${MENU_LINK_STYLE}${on ? ';background:#f6e3d9;font-weight:700' : ''}">${label}<span style="${MENU_NUM_STYLE}">${on ? '\u25CF ' : ''}0${i + 1}</span></a></li>`;
}).join('');

const shared = {
  header: `
    <header class="sticky-top" style="z-index:10;padding:clamp(10px,1.6vw,16px) clamp(12px,1.6vw,16px)">
      <nav class="d-flex align-items-center justify-content-between" aria-label="Main navigation"
        style="max-width:1000px;margin:0 auto;height:clamp(68px,7vw,85px);padding:0 0 0 clamp(24px,4vw,40px); 0 clamp(24px,4vw,40px);background:#fffaf6;border:1px solid #e8bfae;border-bottom:clamp(6px,.9vw,9px) solid #f0dacf;border-radius:99px;box-shadow:0 14px 34px rgba(61,34,25,.10)">
        <a href="index.html" style="font-family:Playfair Display,serif;font-size:clamp(20px,2.4vw,24px);font-weight:700;color:#3d2219;text-decoration:none;white-space:nowrap">Bethany Zyreen</a>

        <ul class="d-none d-lg-flex align-self-end align-items-end list-unstyled m-0" style="gap:8px">${renderDesktopLinks()}</ul>

        <div class="dropdown d-lg-none" style="margin-right:clamp(14px,2.4vw,24px)">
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
    <footer style="margin-top: 30px; padding: 20px 0 12px; border-top: 1px dashed var(--dash); text-align: center; font-size: 14px;">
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