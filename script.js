// ── E4G Growth — Global Script ──

// Mobile menu
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
}

// Navbar scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-delay').forEach(el => revealObserver.observe(el));

// Counter animation
function animateCounter(el) {
  const target = parseInt(el.dataset.counter);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 1800;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, duration / steps);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.done) {
      e.target.dataset.done = '1';
      animateCounter(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

// Progress bars
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.progress-fill[data-width]').forEach(fill => {
        setTimeout(() => fill.style.width = fill.dataset.width, 200);
      });
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.progress-track').forEach(el => progressObserver.observe(el));

// Chart bars animate
const chartObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.chart-bar[data-height]').forEach((bar, i) => {
        setTimeout(() => bar.style.height = bar.dataset.height, i * 80);
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.chart-container').forEach(el => chartObserver.observe(el));

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('[data-tabs]');
    if (!group) return;
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    group.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const target = group.querySelector(`.tab-content[data-tab="${btn.dataset.target}"]`);
    if (target) target.classList.add('active');
  });
});

// SEO Audit form
const auditForm = document.getElementById('audit-form');
if (auditForm) {
  auditForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = auditForm.querySelector('button[type="submit"]');
    const result = document.getElementById('audit-result');
    btn.innerHTML = '<svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg> Analyzing...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = 'Analyze My Website';
      btn.disabled = false;
      if (result) {
        result.classList.remove('hidden');
        result.querySelectorAll('.progress-fill[data-width]').forEach(fill => {
          setTimeout(() => fill.style.width = fill.dataset.width, 300);
        });
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 2200);
  });
}

// ROI Calculator
function updateROI() {
  const traffic = parseFloat(document.getElementById('roi-traffic')?.value) || 10000;
  const conv = parseFloat(document.getElementById('roi-conv')?.value) || 2;
  const value = parseFloat(document.getElementById('roi-value')?.value) || 500;
  const growth = parseFloat(document.getElementById('roi-growth')?.value) || 50;
  const newTraffic = traffic * (1 + growth / 100);
  const leads = newTraffic * (conv / 100);
  const revenue = leads * value;
  const el = document.getElementById('roi-result');
  if (el) el.textContent = '$' + Math.round(revenue).toLocaleString();
  const leadsEl = document.getElementById('roi-leads');
  if (leadsEl) leadsEl.textContent = Math.round(leads).toLocaleString();
}
document.querySelectorAll('.roi-input').forEach(el => el.addEventListener('input', updateROI));
updateROI();

// Keyword tool
const kwForm = document.getElementById('kw-form');
if (kwForm) {
  kwForm.addEventListener('submit', e => {
    e.preventDefault();
    const kw = document.getElementById('kw-input')?.value?.trim() || 'seo';
    const results = document.getElementById('kw-results');
    if (!results) return;
    const data = [
      [kw, '22,200', 48, '$4.20'],
      [kw + ' services', '8,100', 42, '$3.80'],
      ['best ' + kw + ' agency', '5,400', 61, '$5.10'],
      [kw + ' tools free', '12,100', 33, '$2.40'],
      ['how to improve ' + kw, '6,600', 38, '$1.90'],
      [kw + ' checklist 2025', '3,600', 27, '$1.50'],
      ['local ' + kw + ' tips', '2,900', 35, '$2.80'],
    ];
    results.innerHTML = `
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead><tr class="text-left text-xs text-gray-500 border-b border-white/5">
            <th class="pb-3 font-medium">Keyword</th>
            <th class="pb-3 font-medium">Volume</th>
            <th class="pb-3 font-medium">Difficulty</th>
            <th class="pb-3 font-medium">CPC</th>
          </tr></thead>
          <tbody>${data.map(([k,v,d,c]) => `
            <tr class="border-b border-white/5 hover:bg-white/3 transition-colors">
              <td class="py-3 font-medium">${k}</td>
              <td class="py-3 text-cyan-400">${v}</td>
              <td class="py-3"><span class="badge ${d<40?'badge-green':d<60?'badge-yellow':'badge-pink'}">${d}</span></td>
              <td class="py-3 text-gray-400">${c}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
    results.classList.remove('hidden');
  });
}

// Meta tag generator
function genMeta() {
  const title = document.getElementById('meta-title')?.value || '';
  const desc = document.getElementById('meta-desc')?.value || '';
  const url = document.getElementById('meta-url')?.value || 'https://yoursite.com';
  const out = document.getElementById('meta-output');
  if (!out) return;
  out.textContent = `<!-- Primary Meta Tags -->
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">

<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">`;
  out.closest('.output-box')?.classList.remove('hidden');
}
document.querySelectorAll('.meta-trigger').forEach(el => el.addEventListener('input', genMeta));

// Schema generator
function genSchema() {
  const type = document.getElementById('schema-type')?.value || 'LocalBusiness';
  const name = document.getElementById('schema-name')?.value || 'My Business';
  const desc = document.getElementById('schema-desc')?.value || '';
  const url = document.getElementById('schema-url')?.value || 'https://yoursite.com';
  const out = document.getElementById('schema-output');
  if (!out) return;
  const schema = { "@context": "https://schema.org", "@type": type, "name": name, "description": desc, "url": url };
  out.textContent = JSON.stringify(schema, null, 2);
  out.closest('.output-box')?.classList.remove('hidden');
}
document.querySelectorAll('.schema-trigger').forEach(el => el.addEventListener('input', genSchema));

// Copy button
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.dataset.copy);
    if (!target) return;
    navigator.clipboard.writeText(target.textContent).then(() => {
      const orig = btn.textContent;
      btn.textContent = '✓ Copied!';
      setTimeout(() => btn.textContent = orig, 2000);
    });
  });
});

// Contact form
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
      contactForm.reset();
      setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; btn.disabled = false; }, 3000);
    }, 1600);
  });
}

// Competitor form
const compForm = document.getElementById('comp-form');
if (compForm) {
  compForm.addEventListener('submit', e => {
    e.preventDefault();
    const result = document.getElementById('comp-result');
    const btn = compForm.querySelector('button[type="submit"]');
    btn.textContent = 'Analyzing...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Compare';
      btn.disabled = false;
      if (result) {
        result.classList.remove('hidden');
        result.querySelectorAll('.progress-fill[data-width]').forEach(fill => {
          setTimeout(() => fill.style.width = fill.dataset.width, 200);
        });
      }
    }, 1800);
  });
}

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
