const LABEL_STYLE = 'font-family:var(--mono);font-size:13px;color:var(--accent)';
const CARD_STYLE = 'background:#fffaf6;border-color:var(--line);border-radius:20px';
const BTN_CLASS = 'btn rounded-pill px-4 py-2 fw-semibold';
const BTN_SOLID_STYLE = 'background:var(--ink);border-color:var(--ink);color:var(--paper)';
const CHIP_STYLE = 'font-family:var(--mono);font-size:13px;border:1px solid #c97b63;border-radius:99px;padding:5px 12px';

const renderChips = (items) => items.map((item) => `<li style="${CHIP_STYLE}">${item}</li>`).join('');

const shared = {
  header: `
    <header class="sticky-top py-4" style="background:var(--paper);border-bottom:1px solid var(--line);font-family:var(--mono);font-size:14px;z-index:10">
      <nav class="navbar navbar-expand-md navbar-light container-fluid px-4 py-0" aria-label="Main navigation">
        <span class="navbar-brand fw-bold py-3 m-0" style="font-size:14px">Bethany Zyreen / PORTFOLIO</span>
        <button class="navbar-toggler" type="button" style="border-color:var(--ink)" data-bs-toggle="collapse" data-bs-target="#main-menu"
          aria-controls="main-menu" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-md-end" id="main-menu">
          <ul class="navbar-nav">
            <li class="nav-item ms-md-4"><a class="nav-link px-0" href="index.html">About</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link px-0" href="experience.html">Experience</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link px-0" href="work.html">Work</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link px-0" href="contact.html">Contact</a></li>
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

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('header .nav-link').forEach((link) => {
  if (link.getAttribute('href') === currentPage) link.style.borderBottom = '2px solid var(--ink)';
});
