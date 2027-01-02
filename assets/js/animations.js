document.addEventListener('DOMContentLoaded', () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const $$ = (selector) => [...document.querySelectorAll(selector)];

    const FX = {
        up: { opacity: 0, translate: '0 30px' },
        side: { opacity: 0, translate: '60px 0' },
        pop: { opacity: 0, scale: '.6' },
        stamp: { opacity: 0, scale: '2.2', rotate: '-12deg' },
    };
    const play = (el, fx, delay = 0) => {
        el.style.opacity = '';
        el.animate([FX[fx], { opacity: 1, translate: '0', scale: '1', rotate: '0deg' }],
            { duration: 450, delay, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' });
    };
    const hide = (el) => {
        el.getAnimations().forEach((a) => a.cancel());
        el.style.opacity = 0;
    };
    const intro = (selector, fx, start = 0, gap = 150) =>
        $$(selector).forEach((el, i) => play(el, fx, start + i * gap));

    intro('#home > div:first-child > *', 'up');
    intro('#home > section, section[aria-label="Send a message"]', 'side', 300);
    intro('main > header > *, section[aria-labelledby="contact-title"] > p, #contact-title', 'up');
    $$('#home > div:first-child > p:first-child, main > header > p:first-child, section[aria-labelledby="contact-title"] > p:first-child')
        .forEach((label) => {
            label.style.width = 'fit-content';
            play(label, 'stamp', 400);
        });

    const slideName = document.getElementById('slide-name');
    if (slideName) {
        let last = slideName.textContent;
        new MutationObserver(() => {
            if (slideName.textContent === last) return;
            last = slideName.textContent;
            [...slideName.parentElement.children].forEach((el) => play(el, 'side'));
        }).observe(slideName, { childList: true });
    }

    let watched = [];
    const onScroll = (trigger, show, reset) => watched.push({ trigger, show, reset });

    $$('#skills-list > div, #activities-list > div, #projects-list > div, #project-list > div, #education-list, #certificate-list')
        .forEach((card) => {
            hide(card);
            onScroll(card, (delay) => {
                play(card, 'up', delay);
                if (card.closest('#skills-list'))
                    card.querySelectorAll('li').forEach((chip, i) => play(chip, 'pop', delay + 300 + i * 90));
            });
        });

    $$('main section > h2.mb-4, #activities > h1')
        .forEach((title) => {
            title.innerHTML = `<span class="fx-title">${title.innerHTML}<span class="fx-cover" aria-hidden="true"></span></span>`;
            const cover = title.querySelector('.fx-cover');
            onScroll(title,
                () => { cover.style.transform = 'scaleX(0)'; },
                () => { cover.style.transform = 'scaleX(1)'; });
        });

    const about = document.getElementById('about');
    if (about) {
        const parts = [
            ['#about > div', 'up', 0],
            ['#about h3', 'side', 400],
            ['#about dl > div', 'up', 550],
            ['#about .text-center > div', 'up', 500],
        ].flatMap(([selector, fx, start]) => $$(selector).map((el, i) => ({ el, fx, delay: start + i * 120 })));
        parts.forEach((p) => hide(p.el));
        onScroll(about.querySelector('h2'), () => parts.forEach((p) => play(p.el, p.fx, p.delay)));
    }

    const checkScroll = () => {
        const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
        let delay = 0;
        watched = watched.filter((item) => {
            const visible = atBottom || item.trigger.getBoundingClientRect().top < innerHeight * 0.85;
            if (visible !== !!item.shown) {
                item.shown = visible;
                if (visible) item.show(delay += 100);
                else item.reset?.();
            }
            return item.reset || !item.shown;
        });
    };
    addEventListener('scroll', checkScroll, { passive: true });
    addEventListener('resize', checkScroll);

    document.head.insertAdjacentHTML('beforeend', `<style>
    .fx-title { position: relative; display: inline-block; }
    .fx-cover { position: absolute; inset: 4px -6px; background: var(--ink); transform-origin: right; transition: transform .8s ease .2s; }
    .fx-lift { transition: translate .25s ease, box-shadow .25s ease; }
    .fx-lift:hover { translate: 0 -8px; box-shadow: 0 16px 30px rgba(61,34,25,.16); }
    .fx-straight { transition: transform .3s ease; }
    .fx-straight:hover { transform: none !important; }
  </style>`);
    $$('#skills-list article, #activities-list article, #projects-list article, #project-list article, section[aria-labelledby="contact-title"] .row a, #home .btn')
        .forEach((el) => el.classList.add('fx-lift'));
    $$('#home article, #about .text-center > div').forEach((el) => el.classList.add('fx-straight'));

    requestAnimationFrame(() => requestAnimationFrame(checkScroll));
});