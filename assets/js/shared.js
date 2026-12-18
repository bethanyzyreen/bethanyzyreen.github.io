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
            <li class="nav-item ms-md-4"><a class="nav-link px-0" href="work.html">Work</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link px-0" href="experience.html">Experience</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link px-0" href="contact.html">Contact</a></li>
          </ul>
        </div>
      </nav>
    </header>`,

  footer: `
    <footer class="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-4 mt-5" style="border-top:1px dashed var(--dash);font-family:var(--mono);font-size:13px">
      <span>© 2026 Bethany Zyreen</span>
      <span>Tanauan, Batangas</span>
      <a class="py-3 my-n3" href="mailto:bethany.zyreenamosco4@email.com">bethany.zyreenamosco4@email.com</a>
    </footer>`
};

document.querySelectorAll('[data-shared]').forEach((el) => {
  el.outerHTML = shared[el.dataset.shared];
});

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('header .nav-link').forEach((link) => {
  if (link.getAttribute('href') === currentPage) link.style.borderBottom = '2px solid var(--ink)';
});
