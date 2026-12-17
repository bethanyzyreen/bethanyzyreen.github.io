// Shared header and footer, written once and injected on every page.
// Usage on any page: <div data-shared="header"></div> ... <div data-shared="footer"></div>
// No fetch() is used, so it also works when a page is opened straight from the file system.

const sharedComponents = {
  header: `
    <header class="site-header sticky-top">
      <nav class="navbar navbar-expand-md p-0" aria-label="Main navigation">
        <a class="navbar-brand site-brand" href="index.html">BZ / PORTFOLIO</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main-menu"
          aria-controls="main-menu" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-md-end" id="main-menu">
          <ul class="navbar-nav">
            <li class="nav-item ms-md-4"><a class="nav-link" href="index.html#about">About</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link" href="index.html#work">Work</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link" href="resume.html">Experience</a></li>
            <li class="nav-item ms-md-4"><a class="nav-link" href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>
    </header>`,

  footer: `
    <footer id="contact" class="site-footer">
      <span>© 2026 Bethany Zyreen</span>
      <span>Tanauan, Batangas</span>
      <a href="mailto:bethany.zyreenamosco4@email.com">bethany.zyreenamosco4@email.com</a>
    </footer>`
};

document.querySelectorAll('[data-shared]').forEach((placeholder) => {
  const markup = sharedComponents[placeholder.dataset.shared];
  if (!markup) {
    console.error(`Unknown shared component: ${placeholder.dataset.shared}`);
    return;
  }
  placeholder.outerHTML = markup;
});

// Highlight the link of the page being viewed.
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.site-header .nav-link').forEach((link) => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});
