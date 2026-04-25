/* ============================================================
   DHANDEWAD AVINASH - Portfolio Script
   ============================================================ */

// ── Loader ──────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
    animateHero();
  }, 2200);
});
document.body.style.overflow = 'hidden';

// ── Custom Cursor ───────────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
});

function followCursor() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.transform = `translate(${fx - 18}px, ${fy - 18}px)`;
  requestAnimationFrame(followCursor);
}
followCursor();

document.querySelectorAll('a, button, .glass-card, .skill-card, .project-card, .achieve-card, .contact-link').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ── Navbar scroll ───────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

// ── Hamburger Menu ──────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// ── Typing Effect ───────────────────────────────────────────
const phrases = [
  'Designing the Future with Tech',
  'Student at NIAT | Builder',
  'AI Enthusiast | Problem Solver',
  'Building Innovative Solutions'
];
let pi = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');

function type() {
  const phrase = phrases[pi];
  typedEl.textContent = deleting ? phrase.slice(0, ci--) : phrase.slice(0, ci++);
  typedEl.style.borderRight = '2px solid #4f8ef7';

  if (!deleting && ci > phrase.length) {
    deleting = true; setTimeout(type, 1800); return;
  }
  if (deleting && ci < 0) {
    deleting = false; pi = (pi + 1) % phrases.length; ci = 0;
    setTimeout(type, 400); return;
  }
  setTimeout(type, deleting ? 40 : 75);
}
setTimeout(type, 2500);

// ── Particle Canvas ─────────────────────────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '79,142,247' : '168,85,247';
  }
  update() {
    this.x += this.speedX; this.y += this.speedY;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

// Connect nearby particles
function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(79,142,247,${0.08 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── Scroll Reveal ───────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('revealed'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ── Skill Bars ──────────────────────────────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-grid').forEach(g => barObserver.observe(g));

// ── Counter Animation ───────────────────────────────────────
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(el => {
        const target = +el.dataset.count;
        let count = 0;
        const step = Math.ceil(target / 30);
        const timer = setInterval(() => {
          count = Math.min(count + step, target);
          el.textContent = count;
          if (count >= target) clearInterval(timer);
        }, 40);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.about-stats').forEach(el => counterObserver.observe(el));

// ── Hero animate ────────────────────────────────────────────
function animateHero() {
  document.querySelectorAll('#hero .reveal-up').forEach((el, i) => {
    setTimeout(() => el.classList.add('revealed'), i * 120);
  });
}

// ── Contact Form ────────────────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
    document.getElementById('formSuccess').style.display = 'block';
    this.reset();
    setTimeout(() => {
      document.getElementById('formSuccess').style.display = 'none';
    }, 5000);
  }, 1600);
});

// ── Smooth anchor scroll ────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Active nav link style ───────────────────────────────────
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--blue) !important; background: rgba(79,142,247,0.08); }`;
document.head.appendChild(style);

// ══════════════════════════════════════════════════════════════
// ── GLOBAL WAVE BACKGROUND ANIMATION ─────────────────────────
// ══════════════════════════════════════════════════════════════
const bgCanvas = document.getElementById('bgCanvas');
const bgCtx    = bgCanvas.getContext('2d');

function resizeBg() {
  bgCanvas.width  = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
resizeBg();
window.addEventListener('resize', resizeBg);

/* ── Wave lines ── */
const NUM_WAVES = 30;
const bgWaves = Array.from({ length: NUM_WAVES }, (_, i) => ({
  yFrac  : (i / (NUM_WAVES - 1)),
  amp    : 25 + Math.random() * 110,
  freq   : 0.0015 + Math.random() * 0.007,
  speed  : (0.2 + Math.random() * 0.7) * (Math.random() > 0.5 ? 1 : -1),
  phase  : Math.random() * Math.PI * 2,
  opacity: 0.18 + Math.random() * 0.32,
  width  : 0.6 + Math.random() * 1.8,
  cyan   : Math.random() > 0.35
}));

/* ── Glowing dots ── */
const NUM_DOTS = 120;
let bgDots = [];
function initDots() {
  bgDots = Array.from({ length: NUM_DOTS }, () => ({
    x     : Math.random() * bgCanvas.width,
    y     : Math.random() * bgCanvas.height,
    r     : 1.2 + Math.random() * 4,
    alpha : 0.5 + Math.random() * 0.5,
    rate  : 0.008 + Math.random() * 0.025,
    phase : Math.random() * Math.PI * 2,
    vx    : (Math.random() - 0.5) * 0.22,
    vy    : (Math.random() - 0.5) * 0.22,
    cyan  : Math.random() > 0.4
  }));
}
initDots();
window.addEventListener('resize', initDots);

/* ── Radial focal glows (like the bright spots in the image) ── */
const focalGlows = [
  { xF: 0.22, yF: 0.38, r: 380, c: '79,142,247',  a: 0.18 },
  { xF: 0.78, yF: 0.62, r: 300, c: '6,182,212',   a: 0.15 },
  { xF: 0.50, yF: 0.15, r: 240, c: '168,85,247',  a: 0.12 },
  { xF: 0.10, yF: 0.80, r: 200, c: '6,182,212',   a: 0.10 },
];

/* ── Ripple rings (concentric circles like the image) ── */
const ripples = Array.from({ length: 7 }, (_, i) => ({
  xF    : 0.22,
  yF    : 0.55,
  r     : 20 + i * 60,
  phase : (i / 7) * Math.PI * 2
}));

let bgTick = 0;

function drawBg() {
  bgTick++;
  const W = bgCanvas.width, H = bgCanvas.height;

  /* 0 ── Deep blue base (gives the dark neural-net background look) */
  bgCtx.fillStyle = 'rgba(3, 6, 20, 0.18)';
  bgCtx.fillRect(0, 0, W, H);

  /* 1 ── Radial focal glows */
  focalGlows.forEach(g => {
    const gx = g.xF * W, gy = g.yF * H;
    const grad = bgCtx.createRadialGradient(gx, gy, 0, gx, gy, g.r);
    grad.addColorStop(0,   `rgba(${g.c},${g.a})`);
    grad.addColorStop(0.45, `rgba(${g.c},${g.a * 0.5})`);
    grad.addColorStop(1,   'rgba(0,0,0,0)');
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, W, H);
  });

  /* 2 ── Concentric ripple rings */
  ripples.forEach((rp) => {
    rp.phase += 0.008;
    const alpha = 0.08 + 0.08 * Math.sin(rp.phase);
    bgCtx.beginPath();
    bgCtx.arc(rp.xF * W, rp.yF * H, rp.r, 0, Math.PI * 2);
    bgCtx.strokeStyle = `rgba(79,200,255,${alpha})`;
    bgCtx.lineWidth = 1;
    bgCtx.stroke();
  });

  /* 3 ── Flowing wave lines */
  bgWaves.forEach(w => {
    w.phase += w.speed * 0.007;
    const yBase = w.yFrac * H;
    bgCtx.beginPath();
    for (let x = 0; x <= W; x += 3) {
      const y = yBase + Math.sin(x * w.freq + w.phase) * w.amp;
      x === 0 ? bgCtx.moveTo(x, y) : bgCtx.lineTo(x, y);
    }
    const col = w.cyan ? '0,210,255' : '79,142,247';
    bgCtx.strokeStyle = `rgba(${col},${w.opacity})`;
    bgCtx.lineWidth   = w.width;
    bgCtx.stroke();
  });

  /* 4 ── Glowing drifting particles */
  bgDots.forEach(d => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < -10) d.x = W + 10;
    if (d.x > W + 10) d.x = -10;
    if (d.y < -10) d.y = H + 10;
    if (d.y > H + 10) d.y = -10;
    d.phase += d.rate;
    const a   = d.alpha * (0.4 + 0.6 * Math.sin(d.phase));
    const col = d.cyan ? '0,220,255' : '100,160,255';
    /* outer halo */
    const grad = bgCtx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 5);
    grad.addColorStop(0,   `rgba(${col},${a})`);
    grad.addColorStop(0.4, `rgba(${col},${a * 0.3})`);
    grad.addColorStop(1,   'rgba(0,0,0,0)');
    bgCtx.beginPath();
    bgCtx.arc(d.x, d.y, d.r * 5, 0, Math.PI * 2);
    bgCtx.fillStyle = grad;
    bgCtx.fill();
    /* bright core */
    bgCtx.beginPath();
    bgCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(${col},${Math.min(a * 2, 1)})`;
    bgCtx.fill();
  });

  requestAnimationFrame(drawBg);
}
drawBg();

/* ── Show bg canvas only when scrolled past hero ── */
const heroSection = document.getElementById('hero');
function handleBgVisibility() {
  const heroBottom = heroSection.offsetTop + heroSection.offsetHeight * 0.75;
  bgCanvas.classList.toggle('bg-visible', window.scrollY > heroBottom);
}
window.addEventListener('scroll', handleBgVisibility, { passive: true });
handleBgVisibility();

