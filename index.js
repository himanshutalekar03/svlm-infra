const WA_NUMBER = '919370598803'; // WhatsApp number used by forms

document.addEventListener('DOMContentLoaded', () => {
    // Scroll animations (falls back to plain visible content if AOS fails to load)
    if (window.AOS) {
        AOS.init({ duration: 800, once: true, offset: 80,
            disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches });
    } else {
        document.querySelectorAll('[data-aos]').forEach(el => el.removeAttribute('data-aos'));
    }
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();
});

// Mobile menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const setMenu = open => {
    navLinks.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { if (innerWidth > 900) setMenu(false); });

// Navbar shrink on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    const s = window.scrollY > 50;
    navbar.style.background = s ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)';
    navbar.style.padding = s ? '10px 0' : '15px 0';
}, { passive: true });

// Quote modal
const modal = document.getElementById('quoteModal');
function openQuoteModal() {
    modal.style.display = 'block';
    const f = modal.querySelector('input'); if (f) f.focus();
}
function closeQuoteModal() { modal.style.display = 'none'; }
modal.addEventListener('click', e => { if (e.target === modal) closeQuoteModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeQuoteModal(); setMenu(false); } });

// Forms: open WhatsApp with the entered details (no backend needed)
document.querySelectorAll('form[data-wa]').forEach(form => {
    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const lines = ['Hello SVLM Infra, I would like to enquire.'];
        new FormData(form).forEach((v, k) => { if (String(v).trim()) lines.push(k + ': ' + String(v).trim()); });
        window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
        form.reset();
        closeQuoteModal();
    });
});

// Cities slider: duplicate the list so it scrolls in a seamless loop
(() => {
    const track = document.querySelector('.city-track');
    if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    [...track.children].forEach(li => {
        const c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        track.appendChild(c);
    });
    track.classList.add('run');
})();
