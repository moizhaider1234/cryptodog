// ===== Mobile nav toggle =====
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open'));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // ===== Scroll reveal =====
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // ===== Copy contract address =====
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const target = document.querySelector(btn.dataset.copyTarget);
      const text = target ? target.textContent.trim() : btn.dataset.copyValue;
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); document.body.removeChild(ta);
      }
      const original = btn.textContent;
      btn.textContent = 'Copied ✓';
      btn.classList.add('copied');
      setTimeout(() => { btn.textContent = original; btn.classList.remove('copied'); }, 1800);
    });
  });

  // ===== Accordion (FAQ) =====
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const panel = item.querySelector('.accordion-panel');
      const isOpen = item.classList.contains('open');
      item.closest('.accordion').querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.accordion-panel').style.maxHeight = null;
        i.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ===== Generate falling tears in shrine (if present) =====
  const shrine = document.querySelector('.shrine');
  if (shrine) {
    const tearPositions = [ [30, 0], [58, 0.6], [45, 1.3], [70, 2.1] ];
    tearPositions.forEach(([left, delay]) => {
      const t = document.createElement('div');
      t.className = 'tear';
      t.style.left = left + '%';
      t.style.top = '38%';
      t.style.animationDelay = delay + 's';
      shrine.appendChild(t);
    });
  }

  // ===== Generate candle background bars =====
  document.querySelectorAll('.candle-bg').forEach(wrap => {
    const count = 40;
    for (let i = 0; i < count; i++) {
      const bar = document.createElement('i');
      const h = 15 + Math.random() * 85;
      bar.style.height = h + '%';
      bar.style.animationDelay = (Math.random() * 3) + 's';
      bar.style.animationDuration = (2 + Math.random() * 2) + 's';
      if (Math.random() < 0.35) bar.classList.add('red');
      wrap.appendChild(bar);
    }
  });

  // ===== Live-ish ticker values (visual only, not real market data) =====
  const priceEls = document.querySelectorAll('[data-live-price]');
  let base = 0.0000042;
  setInterval(() => {
    base = Math.max(0.0000001, base * (1 + (Math.random() - 0.47) * 0.05));
    priceEls.forEach(el => { el.textContent = '$' + base.toFixed(7); });
  }, 2200);

  // ===== Konami-style easter egg: type "dog" to summon extra tears =====
  let buffer = '';
  window.addEventListener('keydown', (e) => {
    buffer = (buffer + e.key).slice(-3).toLowerCase();
    if (buffer === 'dog') {
      document.body.classList.add('miracle');
      spawnMiracleTears();
      setTimeout(() => document.body.classList.remove('miracle'), 2500);
    }
  });
  function spawnMiracleTears(){
    for (let i=0;i<24;i++){
      const t = document.createElement('div');
      t.className = 'tear';
      t.style.position='fixed';
      t.style.left = Math.random()*100 + 'vw';
      t.style.top = '-20px';
      t.style.zIndex = 9999;
      t.style.animation = 'fallTear ' + (1.5 + Math.random()) + 's ease-in forwards';
      document.body.appendChild(t);
      setTimeout(()=>t.remove(), 3000);
    }
  }
});
