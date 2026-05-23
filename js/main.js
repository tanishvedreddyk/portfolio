/* ═══════════════════════════════════════════════════════════
   TANISHVED REDDY KADUMURI — main.js  v2
   ═══════════════════════════════════════════════════════════ */

/* ── 1. LOADER ──────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('gone'), 2400);
});

/* ── 2. CURSOR GLOW ─────────────────────────────────────── */
const glow = document.getElementById('cursorGlow');
if (glow && window.matchMedia('(pointer:fine)').matches) {
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
  document.querySelectorAll('a,button,.glass,.ach-card,.proj-card').forEach(el => {
    el.addEventListener('mouseenter', () => glow.classList.add('big'));
    el.addEventListener('mouseleave', () => glow.classList.remove('big'));
  });
}

/* ── 3. NAVBAR ──────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── 4. MOBILE MENU ─────────────────────────────────────── */
document.getElementById('burger').addEventListener('click', () => {
  document.getElementById('mobMenu').classList.toggle('open');
});
window.closeMob = () => document.getElementById('mobMenu').classList.remove('open');

/* ── 5. REVEAL ON SCROLL ────────────────────────────────── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('vis'); revObs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* ── 6. COUNTERS ────────────────────────────────────────── */
function runCounter(el) {
  const target = +el.dataset.target, dur = 1800, step = target / (dur / 16);
  let cur = 0;
  const tick = () => { cur = Math.min(cur + step, target); el.textContent = Math.floor(cur); if (cur < target) requestAnimationFrame(tick); };
  tick();
}
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.querySelectorAll('.hs-n[data-target]').forEach(runCounter); cntObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) cntObs.observe(heroStats);

/* ── 7. SKILL BARS ──────────────────────────────────────── */
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sb-fill').forEach(b => b.style.width = b.dataset.w + '%');
      barObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
const skillBars = document.querySelector('.skill-bars');
if (skillBars) barObs.observe(skillBars);

/* ── 8. PARTICLE CANVAS ─────────────────────────────────── */
(function () {
  const canvas = document.getElementById('net-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];
  const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize, { passive: true });
  const COLS = ['#00f5ff','#b46fff','#ff4fd8','#ffd166','#4fffb0'];
  class Dot {
    constructor() { this.init(); }
    init() {
      this.x = Math.random()*W; this.y = Math.random()*H;
      this.vx = (Math.random()-.5)*.32; this.vy = (Math.random()-.5)*.32;
      this.r = Math.random()*1.3+.4;
      this.col = COLS[Math.floor(Math.random()*COLS.length)];
      this.a = Math.random()*.45+.1;
    }
    update() { this.x+=this.vx; this.y+=this.vy; if(this.x<0||this.x>W||this.y<0||this.y>H) this.init(); }
    draw() { ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2); ctx.fillStyle=this.col; ctx.globalAlpha=this.a; ctx.fill(); ctx.globalAlpha=1; }
  }
  for(let i=0;i<110;i++) pts.push(new Dot());
  const loop = () => {
    ctx.clearRect(0,0,W,H);
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++) {
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<95){ ctx.beginPath(); ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.strokeStyle=`rgba(180,111,255,${(1-d/95)*.1})`; ctx.lineWidth=.5; ctx.stroke(); }
    }
    pts.forEach(p=>{p.update();p.draw();});
    requestAnimationFrame(loop);
  };
  loop();
})();

/* ── 9. SMOOTH ANCHOR SCROLL ────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── 10. ACTIVE NAV HIGHLIGHT ───────────────────────────── */
const nlLinks = document.querySelectorAll('.nl');
new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      nlLinks.forEach(l => l.classList.remove('active'));
      const a = document.querySelector(`.nl[href="#${e.target.id}"]`);
      if (a) a.classList.add('active');
    }
  });
}, { threshold: 0.4 }).observe && document.querySelectorAll('section[id]').forEach(s =>
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        nlLinks.forEach(l => l.classList.remove('active'));
        const a = document.querySelector(`.nl[href="#${e.target.id}"]`);
        if (a) a.classList.add('active');
      }
    });
  }, { threshold: 0.4 }).observe(s)
);

/* ── 11. 3D TILT ON CARDS ───────────────────────────────── */
if (window.matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.ach-card, .proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - .5;
      const y = (e.clientY - r.top)  / r.height - .5;
      card.style.transform = `perspective(600px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ══════════════════════════════════════════════════════════
   12. CONTACT FORM — Web3Forms
       Free API → https://web3forms.com
       1. Go to web3forms.com
       2. Enter tanishvedreddyk@outlook.com
       3. Copy your Access Key
       4. Paste it into index.html where it says YOUR_WEB3FORMS_KEY_HERE
   ══════════════════════════════════════════════════════════ */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formError   = document.getElementById('formError');
const submitBtn   = document.getElementById('submitBtn');

window.resetForm = function () {
  formSuccess.classList.remove('show');
  contactForm.classList.remove('hidden');
  contactForm.reset();
  formError.textContent = '';
};

if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    formError.textContent = '';

    // Client-side validation
    const name    = contactForm.querySelector('[name="name"]').value.trim();
    const email   = contactForm.querySelector('[name="email"]').value.trim();
    const message = contactForm.querySelector('[name="message"]').value.trim();
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name)                { formError.textContent = 'Please enter your name.'; return; }
    if (!emailRx.test(email)) { formError.textContent = 'Please enter a valid email.'; return; }
    if (!message)             { formError.textContent = 'Please write a message.'; return; }

    const key = document.getElementById('w3f-key').value;
    if (!key || key === 'YOUR_WEB3FORMS_KEY_HERE') {
      formError.textContent = 'Form not configured yet — email tanishvedreddyk@outlook.com directly.';
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').style.display    = 'none';
    submitBtn.querySelector('.btn-loading').style.display = 'inline';

    try {
      const formData = new FormData();
      formData.append('access_key', key);
      formData.append('name',       name);
      formData.append('email',      email);
      formData.append('subject',    contactForm.querySelector('[name="subject"]').value.trim() || 'New message from portfolio');
      formData.append('message',    message);
      formData.append('from_name',  'Tanishved Portfolio');

      const res  = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body:   formData
      });
      const json = await res.json();

      if (json.success) {
        contactForm.classList.add('hidden');
        formSuccess.classList.add('show');
      } else {
        throw new Error(json.message || 'Submission failed');
      }
    } catch (err) {
      formError.textContent = 'Something went wrong — email tanishvedreddyk@outlook.com directly.';
      console.error('Form error:', err);
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').style.display    = 'inline';
      submitBtn.querySelector('.btn-loading').style.display = 'none';
    }
  });
}
