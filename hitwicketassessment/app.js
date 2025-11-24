document.addEventListener('DOMContentLoaded', () => {

  /* ========== Smooth scroll to section on bottom nav click ========== */
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-target');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  /* ========== Scrollspy: highlight bottom nav based on visible section ========== */
  const sections = document.querySelectorAll('.right-col .section');
  const options = { root: null, rootMargin: '0px', threshold: 0.48 }; // visible when ~half
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-target') === id));
      }
    });
  }, options);
  sections.forEach(s => observer.observe(s));

  /* ========== Ability card click -> show preview panel ========== */
  const abilityCards = document.querySelectorAll('.ability-card');
  const preview = document.getElementById('abilityPreview');
  const previewName = document.getElementById('previewName');
  const previewPower = document.getElementById('previewPower');
  const previewDesc = document.getElementById('previewDesc');
  const closePreview = document.getElementById('closePreview');

  abilityCards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.getAttribute('data-name') || card.querySelector('strong').innerText;
      const desc = card.getAttribute('data-desc') || '';
      const power = card.getAttribute('data-power') || '';

      previewName.textContent = name;
      previewPower.textContent = power;
      previewDesc.textContent = desc;

      preview.classList.add('show');
      preview.setAttribute('aria-hidden', 'false');
    });

    // keyboard accessibility: Enter opens
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { card.click(); }
    });
  });

  closePreview.addEventListener('click', () => {
    preview.classList.remove('show');
    preview.setAttribute('aria-hidden', 'true');
  });

  // close preview with ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && preview.classList.contains('show')) {
      preview.classList.remove('show');
      preview.setAttribute('aria-hidden', 'true');
    }
  });

  /* ========== animate meter fills on scroll into view ========== */
  const meters = document.querySelectorAll('.meter-fill');
  const meterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const val = el.getAttribute('data-value') || el.style.width.replace('%','') || 80;
        el.style.width = val + '%';
        obs.unobserve(el);
      }
    });
  }, {threshold: 0.2});
  meters.forEach(m => meterObserver.observe(m));

  /* ========== video subtle parallax on hover ========== */
  const videoCard = document.querySelector('.video-card');
  const video = document.getElementById('playerVideo');
  if (videoCard && video) {
    videoCard.addEventListener('mousemove', (e) => {
      const rect = videoCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      video.style.transform = `translate(${x * 8}px, ${y * 6}px) scale(1.02)`;
    });
    videoCard.addEventListener('mouseleave', () => {
      video.style.transform = 'translate(0,0) scale(1)';
    });
  }

  /* ========== Download button (fallback to print) ========== */
  const dl = document.getElementById('downloadBtn');
  dl && dl.addEventListener('click', async () => {
    if (window.html2canvas) {
      const el = document.querySelector('.hw-shell');
      const canvas = await window.html2canvas(el, {scale:2, backgroundColor:null});
      const a = document.createElement('a');
      a.href = canvas.toDataURL();
      a.download = 'hardik_pandya_card.png';
      a.click();
    } else {
      window.print();
    }
  });

});
