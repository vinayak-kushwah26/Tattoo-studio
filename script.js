

// Initialize Lenis for smooth scrolling
const lenis = new Lenis();

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// GSAP Hero Animation
window.addEventListener('load', () => {
  const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } });

  tl.from(".hero-bg", { opacity: 0, scale: 1.1, duration: 2 })
    .from(".hero", { paddingTop: "80px", duration: 1.8 }, "-=2")  
    .from(".hero-eyebrow", { opacity: 0, y: 30, duration: 1 }, "-=1.5")
    .from(".hero-title", { opacity: 0, y: 100, rotateX: -20, stagger: 0.2 }, "-=1.2")
    .from(".hero-desc", { opacity: 0, x: -50 }, "-=1")
    .from(".hero-scroll", { opacity: 0, y: -20 }, "-=1")
    .from("nav", { y: -100, opacity: 0 }, "-=1.2");
});

 const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(el => {
        if (el.isIntersecting) el.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    reveals.forEach(r => observer.observe(r));

    // Mobile tap toggle for service cards
    document.querySelectorAll('.service-card').forEach(card => {
      card.addEventListener('touchstart', (e) => {
        const isActive = card.classList.contains('tapped');
        document.querySelectorAll('.service-card').forEach(c => c.classList.remove('tapped'));
        if (!isActive) card.classList.add('tapped');
      }, { passive: true });
    });

    // Nav shrink on scroll
    window.addEventListener('scroll', () => {
      const nav = document.querySelector('nav');
      if (window.scrollY > 60) {
        nav.style.paddingTop = '1rem';
        nav.style.paddingBottom = '1rem';
      } else {
        nav.style.paddingTop = '1.5rem';
        nav.style.paddingBottom = '1.5rem';
      }
    });