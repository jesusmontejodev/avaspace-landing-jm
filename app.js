/*
- Qué hace el archivo: Interacciones de la landing general de Avaspace: menú a pantalla completa, secciones que se enciman al bajar,
  animaciones de entrada y aviso en los links de las landings que aún no están publicadas.
- Fecha de última modificación: 30 de diciembre de 2026
- Nombre del autor: Claude (Anthropic) para Avaspace
*/

document.documentElement.classList.remove('no-js');

(function () {
    const root = document.documentElement;
    const header = document.getElementById('header');
    const menu = document.getElementById('menu');
    const toggle = document.getElementById('menuToggle');
    const toast = document.getElementById('toast');

    // Las rayitas no llevan fondo: toman el color según la sección que tienen debajo (data-tone)
    const checkTone = () => {
        if (root.classList.contains('menu-open')) return;
        const box = toggle.getBoundingClientRect();
        const under = document
            .elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2)
            .map((el) => el.closest('[data-tone]'))
            .find(Boolean);
        if (under) header.classList.toggle('on-light', under.dataset.tone === 'light');
    };
    checkTone();
    window.addEventListener('scroll', checkTone, { passive: true });
    window.addEventListener('resize', checkTone);

    // Menú a pantalla completa: mientras está abierto, la página de atrás no se desplaza ni recibe el foco
    const setMenu = (open) => {
        // La barra de desplazamiento desaparece: se compensa para que el botón no brinque
        root.style.setProperty('--scrollbar', open ? (window.innerWidth - root.clientWidth) + 'px' : '0px');
        root.classList.toggle('menu-open', open);
        header.classList.toggle('is-open', open);
        document.querySelectorAll('main, footer').forEach((el) => { el.inert = open; });
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !header.classList.contains('is-open')) return;
        setMenu(false);
        toggle.focus();
    });

    // Secciones que se enciman al bajar (.stack se detiene y la siguiente le sube encima).
    // Los enlaces apuntan a .stack-anchor, que va antes de cada sección: una sección ya detenida
    // no sirve para saber a dónde bajar.
    const art = document.querySelector('.hero-art');
    const lines = [...document.querySelectorAll('.hero-copy > *')];

    // --h: con su alto, una sección más alta que la pantalla espera a que se vea completa
    const ro = new ResizeObserver((entries) =>
        entries.forEach(({ target }) => target.style.setProperty('--h', target.offsetHeight + 'px')),
    );
    document.querySelectorAll('.stack').forEach((el) => ro.observe(el));

    // En celular el logo pasa sobre el texto: cada renglón se desvanece (--ver) cuando le llega
    const fade = () => {
        const box = art?.getBoundingClientRect();
        if (!box || box.bottom < 0) return;
        const seen = lines.map((el) => (box.top - el.getBoundingClientRect().bottom + 40) / 60);
        lines.forEach((el, i) => el.style.setProperty('--ver', Math.min(1, Math.max(0, seen[i])).toFixed(2)));
    };
    fade();

    // Con el teclado se puede llegar a un enlace tapado por otra sección: se regresa hasta él
    const onFocus = (e) => {
        const el = e.target;
        const section = el.closest('.stack');
        const anchor = section?.previousElementSibling;
        if (!section || !anchor || !el.matches(':focus-visible')) return;
        const r = el.getBoundingClientRect();
        const over = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (over && section.contains(over)) return;
        const inside = r.top - section.getBoundingClientRect().top;
        window.scrollTo({ top: window.scrollY + anchor.getBoundingClientRect().top + inside - window.innerHeight / 3 });
    };

    window.addEventListener('scroll', fade, { passive: true });
    window.addEventListener('resize', fade);
    document.addEventListener('focusin', onFocus);

    // Animaciones de entrada
    const items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        items.forEach((el) => io.observe(el));
    } else {
        items.forEach((el) => el.classList.add('visible'));
    }

    // Links de landings aún no publicadas (href="#" con data-pending)
    let toastTimer;
    document.querySelectorAll('[data-pending]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href') !== '#') return;
            e.preventDefault();
            const name = link.dataset.name || (link.querySelector('b') ? link.querySelector('b').textContent : 'Esta landing');
            toast.textContent = name + ': muy pronto.';
            toast.classList.add('show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
        });
    });

    // Año del footer
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
