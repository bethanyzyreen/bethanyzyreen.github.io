const ACTIVITY_BASE_URL = 'https://bethanyzyreen.github.io/WebDev-Activities/';
const QR_API_URL = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=';

const activities = [
    {
        label: 'Midterm project',
        name: 'NARUTOVERSE',
        description: 'Character guide with search, clan filters, sorting and pagination.',
        path: 'midterm_project/index.html',
        action: 'Open activity'
    },
    {
        label: 'Activity 1',
        name: 'Bento Layout',
        description: 'Class schedule, to-do list, task chart and quote card.',
        path: 'Activity1/bento.html',
        action: 'Open activity'
    },
    {
        label: 'Activity 2',
        name: 'Pastry Menu',
        description: 'Aethera Delights menu with live search and filters.',
        path: 'Activity2/json.html',
        action: 'Open activity'
    }
];

const projects = [
    {
        label: 'Case 001',
        stack: 'PHP, MySQL, Bootstrap',
        name: 'Qydentra',
        description: 'Appointments, live queue, patient records and audit logs for a dental clinic.',
        image: 'assets/img/qydentra.jpg',
        alt: 'Qydentra sign-in screen',
        github: 'https://github.com/bethanyzyreen/Qydentra'
    },
    {
        label: 'Case 002',
        stack: 'PHP, MySQL',
        name: 'Zythera',
        description: 'Furniture store with cart, checkout and admin dashboard.',
        image: 'assets/img/zythera.jpg',
        alt: 'Zythera home page',
        github: 'https://github.com/bethanyzyreen/zythera'
    },
    {
        label: 'Case 003',
        stack: 'HTML, CSS, JavaScript',
        name: 'Sunset Pages',
        description: 'Bookstore with photo galleries and star ratings.',
        image: 'assets/img/sunsetpages.jpg',
        alt: 'Sunset Pages home screen',
        github: 'https://github.com/bethanyzyreen/Sunset_Pages'
    },
    {
        label: 'Case 004',
        stack: 'Kodular, Android',
        name: 'Zyreen Mobile Bookstore App',
        description: 'Android bookstore with peso pricing and an Add to Cart flow.',
        github: null
    },
    {
        label: 'Case 005',
        stack: 'C++, OOP',
        name: 'Measurement Conversion System',
        description: 'Console converter covering 10 categories with input validation.',
        github: 'https://github.com/bethanyzyreen/Measurement-Conversion-System',
        dark: true
    }
];

const renderChips = (items) => items.map((item) => `<li class="chip">${item}</li>`).join('');

const renderActivity = (activity) => {
    const url = ACTIVITY_BASE_URL + activity.path;
    return `
  <div class="col-md-6 col-lg-4">
    <article class="card work-card h-100 p-4 d-flex flex-column gap-3">
      <p class="label m-0">${activity.label}</p>
      <h3 class="work-title m-0">${activity.name}</h3>
      <p class="work-desc m-0">${activity.description}</p>
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mt-auto pt-2">
        <a class="btn btn-solid" href="${url}" target="_blank" rel="noopener">${activity.action}</a>
        <img class="qr-code" src="${QR_API_URL + encodeURIComponent(url)}" width="104" height="104" alt="QR code for ${activity.name}">
      </div>
    </article>
  </div>`;
};

const renderProject = (project) => `
  <div class="col-md-6 col-lg-4">
    <article class="card work-card${project.dark ? ' work-card-dark' : ''} h-100 p-4 d-flex flex-column gap-3">
      <p class="label m-0">${project.label} · ${project.stack}</p>
      ${project.image ? `<img class="work-thumb" src="${project.image}" alt="${project.alt}" loading="lazy">` : ''}
      <h3 class="work-title m-0${project.image ? '' : ' mt-auto'}">${project.name}</h3>
      <p class="work-desc m-0">${project.description}</p>
    </article>
  </div>`;

document.getElementById('activities-list').innerHTML = activities.map(renderActivity).join('');
document.getElementById('projects-list').innerHTML = projects.map(renderProject).join('');