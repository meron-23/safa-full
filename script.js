// Nav scroll — hero page fades in on scroll, inner pages stay light
const nav = document.getElementById('nav');
if (nav) {
  if (nav.classList.contains('nav-hero')) {
    window.addEventListener('scroll', () => {
      if (scrollY > 60) {
        nav.classList.remove('nav-hero');
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
        nav.classList.add('nav-hero');
      }
    }, {passive:true});
  }
}

// Mobile menu
function toggleMob(){document.getElementById('mobMenu').classList.toggle('open')}
function closeMob(){document.getElementById('mobMenu').classList.remove('open')}
window.addEventListener('scroll', () => { if(scrollY > 100) closeMob(); }, {passive:true});

// Scroll reveal
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }});
}, {threshold:0.1, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Pricing tabs
function switchTab(btn, id) {
  document.querySelectorAll('.ptab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.ptab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  const el = document.getElementById(id);
  if(el) el.classList.add('active');
}

// Language toggle
function setLang(lang) {
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.querySelector(`.lang-btn[onclick="setLang('${lang}')"]`);
  if(activeBtn) activeBtn.classList.add('active');
  document.querySelectorAll('[data-en]').forEach(el => {
    const val = lang === 'ar' ? el.dataset.ar : el.dataset.en;
    if(!val) return;
    if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
    else el.innerHTML = val;
  });
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang);
}
