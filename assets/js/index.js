// Content for the home page. Each row, chip and slide is written once and rendered by the functions below.

const slides = [
  { label: 'MIDTERM PROJECT', name: 'NARUTOVERSE', subtitle: 'Character Guide Website', description: 'Character guide with search, clan filters, sorting and pagination.', tags: ['HTML, CSS', 'Bootstrap 5'] },
  { label: 'ACTIVITY 1', name: 'Bento Layout', subtitle: 'Layout activity', description: 'Class schedule, to-do list, task chart and quote card.', tags: ['Activity', 'Bento grid'] },
  { label: 'ACTIVITY 2', name: 'Pastry Menu', subtitle: 'Aethera Delights', description: 'Pastry menu with live search and filters.', tags: ['Activity', 'Live search'] },
  { label: 'CASE 001', name: 'Qydentra', subtitle: 'Dental Clinic Management System', description: 'Appointments, live queue, patient records and audit logs.', tags: ['PHP', 'MySQL'] },
  { label: 'CASE 002', name: 'Zythera', subtitle: 'Furniture e-commerce', description: 'Catalog, cart, checkout and an admin dashboard.', tags: ['PHP', 'MySQL'] },
  { label: 'CASE 003', name: 'Sunset Pages', subtitle: 'Online bookstore', description: 'Photo galleries, star ratings and genre discovery.', tags: ['HTML, CSS', 'JavaScript'] },
  { label: 'CASE 004', name: 'Zyreen Bookstore App', subtitle: 'Android app', description: 'Bookstore with peso pricing and an Add to Cart flow.', tags: ['Kodular', 'Android'] },
  { label: 'CASE 005', name: 'Measurement Converter', subtitle: 'Console app', description: 'Converter covering 10 categories with input validation.', tags: ['C++', 'OOP'] }
];

const aboutFacts = [
  ['Education', 'BSIT · PUP Sto. Tomas'],
  ['Location', 'Tanauan, Batangas'],
  ['Focus', 'Digital forensics & database administration'],
  ['Strengths', 'Adaptability, teamwork']
];

const skillGroups = {
  'Languages': ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'C++'],
  'Frameworks & platforms': ['Bootstrap', 'MySQL', 'Kodular', 'Pygame'],
  'Tools & soft skills': ['Figma', 'Git & GitHub', 'UI/UX design', 'Attention to detail', 'Problem solving']
};

const SLIDE_INTERVAL_MS = 4000;
let currentSlideIndex = 0;
let isPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const renderChips = (items) => items.map((item) => `<li class="chip">${item}</li>`).join('');

const renderAboutFact = ([term, detail]) => `
  <div class="d-flex justify-content-between gap-3 py-3" style="border-bottom: 1px solid var(--line);">
    <dt class="fw-normal" style="font-family: var(--font-mono);">${term}</dt>
    <dd class="m-0 text-end">${detail}</dd>
  </div>`;

const renderSkillGroup = ([groupName, skills]) => `
  <div class="col-md-6 col-lg-4">
    <article class="card h-100 p-4">
      <h3 class="h5 mb-3">${groupName}</h3>
      <ul class="d-flex flex-wrap gap-2 list-unstyled m-0 p-0">${renderChips(skills)}</ul>
    </article>
  </div>`;

const fillElement = (id, items, renderItem) => {
  document.getElementById(id).innerHTML = items.map(renderItem).join('');
};

const setText = (id, text) => {
  document.getElementById(id).textContent = text;
};

function showSlide() {
  const slide = slides[currentSlideIndex];
  setText('slide-label', slide.label);
  setText('slide-exhibit', `EXHIBIT ${String.fromCharCode(65 + currentSlideIndex)}`);
  setText('slide-name', slide.name);
  setText('slide-subtitle', slide.subtitle);
  setText('slide-description', slide.description);
  document.getElementById('slide-tags').innerHTML = renderChips(slide.tags);
  setText('slide-count', `${currentSlideIndex + 1} / ${slides.length}`);
  setText('slide-toggle', isPaused ? 'Play' : 'Pause');
}

function moveSlide(step) {
  currentSlideIndex = (currentSlideIndex + step + slides.length) % slides.length;
  showSlide();
}

document.getElementById('slide-previous').addEventListener('click', () => moveSlide(-1));
document.getElementById('slide-next').addEventListener('click', () => moveSlide(1));
document.getElementById('slide-toggle').addEventListener('click', () => {
  isPaused = !isPaused;
  showSlide();
});
setInterval(() => {
  if (!isPaused) moveSlide(1);
}, SLIDE_INTERVAL_MS);

fillElement('about-facts', aboutFacts, renderAboutFact);
fillElement('skills-list', Object.entries(skillGroups), renderSkillGroup);
showSlide();
