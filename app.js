/*
- Qué hace el archivo: Interacciones de la landing general de Avaspace: menú móvil, encabezado al hacer scroll,
  animaciones de entrada y aviso en los links de las landings que aún no están publicadas.
- Fecha de última modificación: 28 de diciembre de 2026
- Nombre del autor: Claude (Anthropic) para Avaspace
*/

document.documentElement.classList.remove('no-js');

(function () {
    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const toggle = document.getElementById('menuToggle');
    const toast = document.getElementById('toast');

    // Encabezado con fondo al hacer scroll
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Sección actual: marca el enlace y desliza la línea roja debajo de él
    const links = [...document.querySelectorAll('#navLinks a')];
    const line = document.getElementById('navLine');
    const sections = [...document.querySelectorAll('main > section')];
    let current;
    const markSection = () => {
        const limit = window.innerHeight * 0.4;
        const section = sections.filter((s) => s.getBoundingClientRect().top <= limit).pop();
        const active = links.find((a) => section && a.hash === '#' + section.id);
        if (active === current) return;
        current = active;
        links.forEach((a) => {
            a.classList.toggle('active', a === active);
            if (a === active) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
        placeLine();
    };
    const placeLine = () => {
        line.style.opacity = current ? '1' : '0';
        if (!current) return;
        line.style.width = (current.offsetWidth - 32) + 'px';
        line.style.transform = 'translateX(' + (current.offsetLeft + 16) + 'px)';
    };
    markSection();
    window.addEventListener('scroll', markSection, { passive: true });
    window.addEventListener('resize', () => { markSection(); placeLine(); });
    if (document.fonts) document.fonts.ready.then(placeLine);

    // Menú móvil
    const setMenu = (open) => {
        nav.classList.toggle('open', open);
        header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', (e) => { if (!header.contains(e.target)) setMenu(false); });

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
