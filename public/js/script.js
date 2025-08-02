document.addEventListener('mousemove', function (e) {
    const cursor = document.getElementById('glowCursor');
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
});

const fadeElements = document.querySelectorAll('.fade-in, .slide-in-left');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
fadeElements.forEach(el => observer.observe(el));

const heroLogo = document.getElementById('heroLogo');
window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    const rect = hero.getBoundingClientRect();
    if (rect.bottom <= 0) {
        heroLogo.classList.add('sticky');
    } else {
        heroLogo.classList.remove('sticky');
    }
});
