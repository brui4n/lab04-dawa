// Marcar enlace activo en el navbar
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('#mainNav .nav-link');
    const current = window.location.pathname;

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === current || (current === '/' && href === '/')) {
            link.classList.add('active');
            link.style.color = '#f1f5f9';
        }
    });
});
