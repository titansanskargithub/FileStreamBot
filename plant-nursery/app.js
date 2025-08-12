// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav
const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('primary-menu');
if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Scroll reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Parallax blobs and hero plant (desktop only)
const hero = document.querySelector('.hero');
const plant = document.querySelector('.plant-card');
const blobs = document.querySelectorAll('.blob');
if (hero && plant && blobs.length) {
  let lastX = 0, lastY = 0;
  window.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    lastX = relX; lastY = relY;
  });

  let parallaxActive = false;
  const mq = window.matchMedia('(min-width: 1000px)');

  function startParallax() {
    if (parallaxActive) return;
    parallaxActive = true;
    const base = 'translate(-30%, -40%)';
    function animate() {
      if (!parallaxActive) return;
      const tx = lastX * 10;
      const ty = lastY * 8;
      plant.style.transform = `${base} translate(${tx}px, ${ty}px)`;
      blobs.forEach((b, i) => {
        const k = (i + 1) * 2;
        b.style.transform = `translate(${tx / k}px, ${ty / k}px)`;
      });
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  function stopParallax() {
    parallaxActive = false;
    plant.style.transform = '';
    blobs.forEach((b) => { b.style.transform = ''; });
  }

  if (mq.matches) startParallax();
  mq.addEventListener('change', (e) => {
    if (e.matches) startParallax();
    else stopParallax();
  });
}

// Fake add to cart
const toast = (() => {
  let div;
  return (msg) => {
    if (!div) {
      div = document.createElement('div');
      div.style.position = 'fixed';
      div.style.bottom = '16px';
      div.style.right = '16px';
      div.style.padding = '12px 14px';
      div.style.background = 'rgba(17,24,20,0.9)';
      div.style.border = '1px solid rgba(255,255,255,0.12)';
      div.style.borderRadius = '12px';
      div.style.boxShadow = '0 10px 30px rgba(0,0,0,0.35)';
      div.style.color = 'white';
      div.style.font = '500 14px/1.2 Inter, system-ui';
      document.body.appendChild(div);
    }
    div.textContent = msg;
    div.style.opacity = '1';
    div.style.transform = 'translateY(0)';
    clearTimeout(div._t);
    div._t = setTimeout(() => { div.style.opacity = '0'; div.style.transform = 'translateY(8px)'; }, 1600);
  };
})();

document.querySelectorAll('.card .btn').forEach((btn) => {
  btn.addEventListener('click', () => toast('Added to cart ✓'));
});

// Newsletter
const form = document.querySelector('.newsletter');
if (form) {
  form.addEventListener('submit', () => toast('Thanks for subscribing! 🌿'));
}