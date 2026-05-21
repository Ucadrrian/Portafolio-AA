// TICKER
const items = ['IT Support','Help Desk','Service Desk','WordPress Dev','SEO On-Page','Marketing Digital','Active Directory','VPN','HTML & CSS','Google Analytics','Inventario TI','Soporte Técnico','Servidores','Posicionamiento Web','Content Marketing','Troubleshooting'];
const t = document.getElementById('tick1');
const h = items.map(i => `<span class="t-item">${i}</span>`).join('');
t.innerHTML = h + h;

// REVEAL ON SCROLL
const io = new IntersectionObserver(en => {
  en.forEach(e => { if (e.isIntersecting) e.target.classList.add('vs'); });
}, { threshold: 0.08 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// SKILL BARS (sección skills)
const sio = new IntersectionObserver(en => {
  en.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sk-bar').forEach(b => b.style.width = b.dataset.w + '%');
      sio.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.skills-grid').forEach(el => sio.observe(el));

// SPEC BARS (hero especialidades) — se animan al cargar la página
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.spec-bar-fill').forEach(b => {
      b.style.width = b.dataset.w + '%';
    });
  }, 400);
});

// COUNTERS (banda de números oscura)
const cio = new IntersectionObserver(en => {
  en.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target, tgt = +el.dataset.target, start = Date.now(), dur = 1200;
      (function run() {
        const p = Math.min((Date.now() - start) / dur, 1);
        el.childNodes[0].textContent = Math.floor(p * tgt);
        if (p < 1) requestAnimationFrame(run); else el.childNodes[0].textContent = tgt;
      })();
      cio.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => cio.observe(el));

// LINKEDIN STATS COUNTER — se anima cuando la tarjeta entra en pantalla
const liCard = document.querySelector('.li-new-card');
if (liCard) {
  const liio = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        // Anima: stat1 = 5, stat2 = 3, stat3 = 6
        [['liStat1', 5], ['liStat2', 3], ['liStat3', 6]].forEach(([id, tgt], idx) => {
          const el = document.getElementById(id);
          const sup = el.querySelector('sup'); // guarda el sup si existe
          setTimeout(() => {
            const start = Date.now(), dur = 1000;
            (function run() {
              const p = Math.min((Date.now() - start) / dur, 1);
              el.textContent = Math.floor(p * tgt);
              if (sup) el.appendChild(sup); // vuelve a poner el sup
              if (p < 1) requestAnimationFrame(run); else {
                el.textContent = tgt;
                if (sup) el.appendChild(sup);
              }
            })();
          }, idx * 150);
        });
        liio.unobserve(liCard);
      }
    });
  }, { threshold: 0.3 });
  liio.observe(liCard);
}

// EXPERIENCE TABS
document.querySelectorAll('.etab').forEach((tab, i) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.etab').forEach(t => t.classList.remove('on'));
    document.querySelectorAll('.epanel').forEach(p => p.classList.remove('on'));
    tab.classList.add('on');
    document.querySelectorAll('.epanel')[i].classList.add('on');
  });
});