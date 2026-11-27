document.addEventListener('DOMContentLoaded', () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => document.body.classList.add('page-loaded'));
    const nav = document.querySelector('.main-nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const pageName = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-page]').forEach((link) => {
        const active = link.getAttribute('href') === pageName;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'page');
    });
    if (nav && navToggle && navLinks) {
        navToggle.addEventListener('click', () => { const isOpen = nav.classList.toggle('nav-open'); navToggle.setAttribute('aria-expanded', String(isOpen)); navToggle.textContent = isOpen ? 'Close' : 'Menu'; });
        navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('nav-open'); navToggle.setAttribute('aria-expanded', 'false'); navToggle.textContent = 'Menu'; }));
    }
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => { if (!nav) return; const currentY = window.scrollY; nav.classList.toggle('nav-hidden', currentY > 100 && currentY > lastScrollY); nav.classList.toggle('nav-scrolled', currentY > 50); lastScrollY = currentY; }, { passive: true });
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) { window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > window.innerHeight), { passive: true }); backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })); }
    const reveals = document.querySelectorAll('.flow-reveal');
    if (reducedMotion || !('IntersectionObserver' in window)) reveals.forEach((el) => el.classList.add('visible'));
    else { const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.1, rootMargin: '0px 0px -45px 0px' }); reveals.forEach((el, index) => { el.style.setProperty('--flow-delay', `${(index % 4) * 70}ms`); observer.observe(el); }); }
    const heroP = document.querySelector('[data-typewriter]');
    if (heroP && !reducedMotion) { const fullText = heroP.textContent.trim(); heroP.textContent = ''; const cursor = document.createElement('span'); cursor.className = 'typed-cursor'; heroP.appendChild(cursor); let index = 0; setTimeout(function typeChar() { if (index < fullText.length) { heroP.insertBefore(document.createTextNode(fullText[index++]), cursor); setTimeout(typeChar, 24); } else setTimeout(() => cursor.remove(), 1200); }, 650); }
    const canvas = document.getElementById('particle-canvas');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d'); const particles = []; const distance = 120;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = canvas.parentElement.offsetHeight; };
    class Particle { constructor() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.size = Math.random() * 2 + 1; this.speedX = Math.random() * 0.5 - 0.25; this.speedY = Math.random() * 0.5 - 0.25; this.opacity = Math.random() * 0.5 + 0.1; } update() { this.x = (this.x + this.speedX + canvas.width) % canvas.width; this.y = (this.y + this.speedY + canvas.height) % canvas.height; } draw() { ctx.fillStyle = `rgba(242, 201, 76, ${this.opacity})`; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); } }
    resize(); window.addEventListener('resize', resize); for (let i = 0; i < 42; i += 1) particles.push(new Particle());
    const animate = () => { ctx.clearRect(0, 0, canvas.width, canvas.height); particles.forEach((particle, i) => { particle.update(); particle.draw(); for (let j = i + 1; j < particles.length; j += 1) { const other = particles[j]; const d = Math.hypot(particle.x - other.x, particle.y - other.y); if (d < distance) { ctx.strokeStyle = `rgba(242, 201, 76, ${(1 - d / distance) * 0.14})`; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(particle.x, particle.y); ctx.lineTo(other.x, other.y); ctx.stroke(); } } }); requestAnimationFrame(animate); };
    animate();
});
