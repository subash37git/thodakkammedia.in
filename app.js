/* ══════════════════════════════════════════════════════════════════════
   THOODAKKAM MEDIA — Interactive UX, Sample Work, Lite Mode & Booking
   Consistent brand spelling: Thoodakkam Media (email: thodakkammedia@gmail.com)
   Edit STUDIO_CONFIG below to plug in your name, phone, WhatsApp, socials & city.
   ══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Quick Owner Configuration (edit here anytime) ────────────────── */
  const STUDIO_CONFIG = {
    brandName: 'Thoodakkam Media',
    email: 'thodakkammedia@gmail.com',
    founderName: 'Founder & Creative Director', // Replace with your name
    phoneDisplay: '',   // e.g. '+91 98XXX XXXXX'
    whatsappNumber: '', // digits with country code, e.g. '9198XXXXXXXX'
    instagramUrl: '',   // e.g. 'https://instagram.com/yourhandle'
    facebookUrl: '',    // e.g. 'https://facebook.com/yourpage'
    serviceArea: 'On-location & studio shoots', // e.g. 'Chennai & across Tamil Nadu'
    workingHours: 'Mon – Sat · 9:30 AM – 7:00 PM IST'
  };

  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${STUDIO_CONFIG.email}`;

  /* ── Exact Requested Service Details (01–05) ──────────────────────── */
  const SERVICES = [
    {
      id: 'cinema',
      num: '01',
      label: 'Cinema Shoots',
      kicker: 'Cinema-quality',
      title: 'shoots',
      fullName: 'Cinema-quality shoots',
      description: 'Brand films and ads with a cinematic look and feel, from concept to final frame.',
      includesSummary: 'Concept, scripting, shoot day, colour grading, edit, final delivery',
      turnaround: 'Discussed after the brief',
      style: 'Cinematic lighting, smooth camera movement, a filmic colour look',
      image: 'assets/work-01-cinema.webp',
      imageAlt: 'Cinema camera rig on a dolly track with warm golden backlight inside a moody soundstage',
      includes: [
        'Concept',
        'Scripting',
        'Shoot day',
        'Colour grading',
        'Edit',
        'Final delivery'
      ],
      idealFor: ['Brand films', 'Ads', 'Product teasers', 'Launch videos'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/><circle cx="6.5" cy="3.5" r="1.5"/><circle cx="11.5" cy="3.5" r="1.5"/></svg>`
    },
    {
      id: 'documentary',
      num: '02',
      label: 'Documentaries',
      kicker: 'Documentary',
      title: 'films',
      fullName: 'Documentary films',
      description: 'Real stories told well: research, shoot, edit and release, handled end to end.',
      includesSummary: 'Research, interviews, shoot, edit, sound, release version',
      turnaround: 'Depends on length; agreed in the quote',
      style: 'Real, human and story-led',
      image: 'assets/work-02-documentary.webp',
      imageAlt: 'South Indian brass lamp artisan working in golden window light inside a heritage workshop',
      includes: [
        'Research',
        'Interviews',
        'Shoot',
        'Edit',
        'Sound',
        'Release version'
      ],
      idealFor: ['Brand stories', 'Institutions', 'Community and personal stories'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4l2 5M14 4l2 5"/><polygon points="10,12 15,14.5 10,17" fill="currentColor" stroke="none"/></svg>`
    },
    {
      id: 'product',
      num: '03',
      label: 'Photography',
      kicker: 'Product',
      title: 'photography',
      fullName: 'Product photography',
      description: 'Crisp, clean images that make your products stand out and sell.',
      includesSummary: 'Styling, lighting, shoot, retouching, web and social sizes',
      turnaround: 'Typical delivery is 5–7 working days after the shoot',
      style: 'Clean, crisp, true-to-colour',
      image: 'assets/work-03-product.webp',
      imageAlt: 'Matte black and amber glass fragrance bottle on dark basalt stone with warm golden rim light',
      includes: [
        'Styling',
        'Lighting',
        'Shoot',
        'Retouching',
        'Web and social sizes'
      ],
      idealFor: ['Online stores', 'Catalogues', 'Packaging', 'Social posts'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`
    },
    {
      id: 'events',
      num: '04',
      label: 'Grand Events',
      kicker: 'Grand',
      title: 'events',
      fullName: 'Grand events',
      description: 'Photo and video coverage that captures every moment of your big day.',
      includesSummary: 'Photo and video coverage, highlight reel, edited gallery',
      turnaround: 'Highlight reel first, full gallery after',
      style: 'Candid, energetic, storytelling moments',
      image: 'assets/work-04-events.webp',
      imageAlt: 'Grand South Indian wedding reception courtyard illuminated by warm golden chandeliers and fairy lights',
      includes: [
        'Photo and video coverage',
        'Highlight reel',
        'Edited gallery'
      ],
      idealFor: ['Weddings', 'Launches', 'Corporate events', 'Celebrations'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    },
    {
      id: 'marketing',
      num: '05',
      label: 'Digital Marketing',
      kicker: 'Targeted digital',
      title: 'marketing',
      fullName: 'Targeted digital marketing',
      description: 'Campaigns that put your story in front of the right audience.',
      includesSummary: 'Strategy, content calendar, creatives, ad setup, reports',
      turnaround: 'Campaign plan first, then ongoing monthly',
      style: 'Story-led content built for the platform',
      image: 'assets/work-05-marketing.webp',
      imageAlt: 'Creative studio desk with colour-grading monitor showing warm amber film frames and brass editing dial',
      includes: [
        'Strategy',
        'Content calendar',
        'Creatives',
        'Ad setup',
        'Reports'
      ],
      idealFor: ['Startups', 'Local shops', 'Service businesses'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V9M17 16v-6"/><path d="m7 11 5-4 5 2 3-4"/></svg>`
    }
  ];

  /* ── 6 Sample Work Frames (clearly labelled as sample work) ──────── */
  const SAMPLE_WORK = [
    {
      src: 'assets/work-01-cinema.webp',
      category: 'cinema',
      catLabel: 'Cinema Shoot',
      title: 'Soundstage Brand Film Look',
      desc: 'Dolly camera rig, tungsten backlight and haze setup for commercial launches.',
      alt: 'Sample cinema shoot frame showing a camera rig on a dolly track with warm golden backlight inside a moody soundstage'
    },
    {
      src: 'assets/work-02-documentary.webp',
      category: 'documentary',
      catLabel: 'Documentary Film',
      title: 'Heritage Craft Story',
      desc: 'Intimate natural-light framing celebrating artisans and real human craft.',
      alt: 'Sample documentary still of a South Indian brass lamp artisan working in golden window light inside a heritage workshop'
    },
    {
      src: 'assets/work-03-product.webp',
      category: 'product',
      catLabel: 'Product Photography',
      title: 'Fragrance Studio Frame',
      desc: 'Clean, true-to-colour bottle lighting on dark basalt stone for e-commerce.',
      alt: 'Sample product photography of a matte black and amber glass bottle resting on dark stone with warm rim lighting'
    },
    {
      src: 'assets/work-04-events.webp',
      category: 'events',
      catLabel: 'Grand Event',
      title: 'Evening Courtyard Gala',
      desc: 'Warm candid atmosphere capturing chandeliers, guests and celebration energy.',
      alt: 'Sample event photograph of a grand South Indian wedding courtyard illuminated by golden chandeliers and fairy lights at night'
    },
    {
      src: 'assets/work-05-marketing.webp',
      category: 'marketing',
      catLabel: 'Digital Marketing',
      title: 'Colour Suite & Campaign Desk',
      desc: 'Story-led creative review and social reel grading built for platform growth.',
      alt: 'Sample creative studio desk showing a colour-grading monitor with warm amber frames, brass dial and notebook'
    },
    {
      src: 'assets/work-06-teaser.webp',
      category: 'cinema',
      catLabel: 'Launch Teaser',
      title: 'Anamorphic Optics & Slate',
      desc: 'High-contrast macro visual tone for product teasers and title reveals.',
      alt: 'Sample macro still of a brass-ringed cinema lens and director clapperboard catching a warm golden light beam'
    }
  ];

  const BRAND_DECK = [
    { src: 'assets/deck-01.webp', title: '01 · Cover — Every story has a beginning', sub: 'Thoodakkam Media Official Identity', alt: 'Thoodakkam Media carousel card 1 cover: Every story has a beginning' },
    { src: 'assets/deck-02.webp', title: '02 · Service 01 — Cinema-quality shoots', sub: 'Brand films & ads, concept to final frame', alt: 'Thoodakkam Media carousel card 2: Cinema-quality shoots' },
    { src: 'assets/deck-03.webp', title: '03 · Service 02 — Documentary films', sub: 'Real stories handled end to end', alt: 'Thoodakkam Media carousel card 3: Documentary films' },
    { src: 'assets/deck-04.webp', title: '04 · Service 03 — Product photography', sub: 'Crisp images that stand out and sell', alt: 'Thoodakkam Media carousel card 4: Product photography' },
    { src: 'assets/deck-05.webp', title: '05 · Service 04 — Grand events', sub: 'Photo & video for every big moment', alt: 'Thoodakkam Media carousel card 5: Grand events' },
    { src: 'assets/deck-06.webp', title: '06 · Service 05 — Targeted digital marketing', sub: 'Putting your story in front of the right audience', alt: 'Thoodakkam Media carousel card 6: Targeted digital marketing' },
    { src: 'assets/deck-07.webp', title: '07 · Vanakkam! — Ready to tell your story?', sub: 'Begin with us · Book a Shoot', alt: 'Thoodakkam Media carousel card 7: Vanakkam, ready to tell your story?' }
  ];

  const SCALE_INFO = {
    focused: {
      label: 'Focused Production',
      turnaround: 'Turnaround agreed in your brief (typically compact)',
      bonus: 'Streamlined crew & core hero deliverables'
    },
    standard: {
      label: 'Signature Production',
      turnaround: 'Turnaround agreed in your quote based on scope',
      bonus: 'Multi-day shoot, social cutdowns & filmic colour grade'
    },
    grand: {
      label: 'Grand Full-Hub Campaign',
      turnaround: 'Highlight reel / teaser first, full release after',
      bonus: 'Dedicated director, multi-cam crew & campaign launch support'
    }
  };

  /* ── Toast & Clipboard Helpers ────────────────────────────────────── */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }
  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_) {
      showToast('Copy not supported in this browser — please select the text.');
    }
    ta.remove();
  }

  /* ── Populate Owner Config Fields Safely ──────────────────────────── */
  const founderNameEl = document.getElementById('founderName');
  if (founderNameEl && STUDIO_CONFIG.founderName) founderNameEl.textContent = STUDIO_CONFIG.founderName;

  const phoneDisplayEl = document.getElementById('studioPhoneDisplay');
  if (phoneDisplayEl) {
    if (STUDIO_CONFIG.phoneDisplay) {
      phoneDisplayEl.innerHTML = STUDIO_CONFIG.whatsappNumber
        ? `<a href="https://wa.me/${STUDIO_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer">${escapeHTML(STUDIO_CONFIG.phoneDisplay)}</a>`
        : escapeHTML(STUDIO_CONFIG.phoneDisplay);
    } else {
      phoneDisplayEl.textContent = 'Via inquiry form or email';
    }
  }
  const areaDisplayEl = document.getElementById('studioAreaDisplay');
  if (areaDisplayEl && STUDIO_CONFIG.serviceArea) areaDisplayEl.textContent = STUDIO_CONFIG.serviceArea;
  const hoursDisplayEl = document.getElementById('studioHoursDisplay');
  if (hoursDisplayEl && STUDIO_CONFIG.workingHours) hoursDisplayEl.textContent = STUDIO_CONFIG.workingHours;

  /* ── Smart WhatsApp & Social Buttons ──────────────────────────────── */
  const DM_GROW_TEXT = 'Vanakkam Thoodakkam Media! GROW — I would love to discuss a shoot / brand growth project for my business.';

  function handleWhatsAppClick() {
    if (STUDIO_CONFIG.whatsappNumber) {
      const url = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(DM_GROW_TEXT)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      copyText(DM_GROW_TEXT, 'Message copied! Add your WhatsApp number in app.js or send via the form.');
      const formEl = document.getElementById('clientName');
      if (formEl) formEl.focus({ preventScroll: false });
    }
  }

  const whatsappBtn = document.getElementById('whatsappCtaBtn');
  if (whatsappBtn) whatsappBtn.addEventListener('click', handleWhatsAppClick);
  const dmGrowBtn = document.getElementById('dmGrowQuickBtn');
  if (dmGrowBtn) dmGrowBtn.addEventListener('click', () => copyText(DM_GROW_TEXT, 'Copied "DM GROW" message!'));

  document.getElementById('igQuickBtn').addEventListener('click', () => {
    if (STUDIO_CONFIG.instagramUrl) {
      window.open(STUDIO_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
    } else {
      copyText(DM_GROW_TEXT, 'Copied intro message — add your Instagram URL in STUDIO_CONFIG.');
    }
  });
  document.getElementById('fbQuickBtn').addEventListener('click', () => {
    if (STUDIO_CONFIG.facebookUrl) {
      window.open(STUDIO_CONFIG.facebookUrl, '_blank', 'noopener,noreferrer');
    } else {
      copyText(DM_GROW_TEXT, 'Copied intro message — add your Facebook URL in STUDIO_CONFIG.');
    }
  });

  /* ── Detect Slow Phones / Reduced Motion → Plain No-3D Lite Fallback ─ */
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isSlowDevice = Boolean(
    prefersReduced ||
    (conn && conn.saveData) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)
  );

  const hero3D = window.Cinema3D.createHeroCinema3D(document.getElementById('heroCanvas'));
  const sceneManager = window.Cinema3D.createServiceSceneManager();

  const motionToggle = document.getElementById('motionToggle');
  const motionToggleLabel = document.getElementById('motionToggleLabel');
  let liteMode = isSlowDevice;

  function applyMotionMode(isLite, announce) {
    liteMode = isLite;
    document.documentElement.classList.toggle('lite-mode', liteMode);
    motionToggle.setAttribute('aria-pressed', String(liteMode));
    if (motionToggleLabel) motionToggleLabel.textContent = liteMode ? 'Enable 3D' : 'Pause motion';
    hero3D.setPaused(liteMode);
    sceneManager.setPaused(liteMode);

    if (liteMode) {
      // Automatically show clean flat Grid View in Lite Mode for effortless scrolling on slow phones
      if (servicesGrid && stageWrapper) {
        stageWrapper.classList.add('hidden');
        servicesGrid.classList.remove('hidden');
        if (viewGridBtn && viewStageBtn) {
          viewGridBtn.classList.add('active');
          viewGridBtn.setAttribute('aria-pressed', 'true');
          viewStageBtn.classList.remove('active');
          viewStageBtn.setAttribute('aria-pressed', 'false');
        }
      }
      if (heroLogoStage) heroLogoStage.style.transform = '';
    } else {
      sceneManager.resizeAll();
    }

    if (announce) {
      showToast(liteMode ? 'Lite mode on — 3D motion paused' : '3D cinematic motion enabled');
    }
  }

  motionToggle.addEventListener('click', () => applyMotionMode(!liteMode, true));

  // Hero logo subtle 3D mouse-tilt depth parallax (skipped in Lite Mode)
  const heroLogoStage = document.getElementById('heroLogoStage');
  if (heroLogoStage) {
    window.addEventListener('mousemove', (e) => {
      if (liteMode) return;
      const rx = ((e.clientY / window.innerHeight) - 0.5) * -7;
      const ry = ((e.clientX / window.innerWidth) - 0.5) * 9;
      heroLogoStage.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }, { passive: true });
  }

  /* ── Header Scroll State & Mobile Menu ────────────────────────────── */
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 36);
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mainNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ── Build 5 Service Cards (3D Stage + Grid View) ─────────────────── */
  const serviceTabsEl = document.getElementById('serviceTabs');
  const stageTrack = document.getElementById('stageTrack');
  const stageDashes = document.getElementById('stageDashes');
  const stageCounter = document.getElementById('stageCounter');
  const servicesGrid = document.getElementById('servicesGrid');
  const stageWrapper = document.getElementById('stageWrapper');
  const viewStageBtn = document.getElementById('viewStageBtn');
  const viewGridBtn = document.getElementById('viewGridBtn');

  let activeServiceIdx = 0;

  function buildServiceCardHTML(s, inStage) {
    return `
      <span class="card-ghost-num" aria-hidden="true">${s.num}</span>
      <div class="card-top-bar">
        <span class="eyebrow">THOODAKKAM MEDIA</span>
        <span class="eyebrow-muted">${s.num} / 05</span>
      </div>
      <div class="card-scene-wrap">
        <img class="card-scene-photo" src="${s.image}" alt="${escapeHTML(s.imageAlt)}" loading="eager" width="960" height="540" />
        <div class="card-scene-scrim" aria-hidden="true"></div>
        <canvas class="card-scene-canvas" data-scene="${s.id}" ${inStage ? '' : 'data-grid="1"'}></canvas>
        <span class="card-scene-sample-tag">Sample look</span>
        <div class="card-icon-circle" aria-hidden="true">${s.icon}</div>
      </div>
      <div class="card-body">
        <p class="card-kicker">${s.kicker}</p>
        <h3 class="card-title-big">${s.title}</h3>
        <div class="card-accent-bar" aria-hidden="true"></div>
        <p class="card-desc">${s.description}</p>
        <div class="card-meta-mini">
          <strong>Includes:</strong> ${s.includesSummary}
          <span><strong>Turnaround:</strong> ${s.turnaround}</span>
        </div>
        <div class="card-actions">
          <button type="button" class="card-link-btn" data-open-service="${s.id}">
            Full details <span aria-hidden="true">&rarr;</span>
          </button>
          <button type="button" class="card-book-mini" data-book-service="${s.fullName}">
            Book
          </button>
        </div>
      </div>
    `;
  }

  SERVICES.forEach((s, idx) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'service-tab' + (idx === 0 ? ' active' : '');
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(idx === 0));
    tab.innerHTML = `<span class="tab-num">${s.num}</span><span>${s.label}</span>`;
    tab.addEventListener('click', () => {
      goToService(idx);
      if (liteMode) {
        const target = servicesGrid.children[idx];
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    serviceTabsEl.appendChild(tab);

    const dash = document.createElement('span');
    dash.className = 'dash' + (idx === 0 ? ' active' : '');
    stageDashes.appendChild(dash);

    const card3D = document.createElement('article');
    card3D.className = 'service-card-3d';
    card3D.dataset.index = String(idx);
    card3D.innerHTML = buildServiceCardHTML(s, true);
    card3D.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      if (idx !== activeServiceIdx) goToService(idx);
    });
    stageTrack.appendChild(card3D);
    sceneManager.register(card3D.querySelector('canvas'), s.id);

    const gridCard = document.createElement('article');
    gridCard.className = 'service-card-3d';
    gridCard.innerHTML = buildServiceCardHTML(s, false);
    servicesGrid.appendChild(gridCard);
    sceneManager.register(gridCard.querySelector('canvas'), s.id);
  });

  function updateStage3D() {
    const cards = stageTrack.querySelectorAll('.service-card-3d');
    const isNarrow = window.innerWidth < 760;
    const xStep = isNarrow ? 185 : 300;
    const total = SERVICES.length;

    cards.forEach((card, i) => {
      let diff = i - activeServiceIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      const abs = Math.abs(diff);
      const isCenter = diff === 0;
      const translateX = diff * xStep;
      const translateZ = isCenter ? 60 : -140 - abs * 110;
      const rotateY = diff * (isNarrow ? -18 : -24);
      const scale = isCenter ? 1 : Math.max(0.72, 0.9 - abs * 0.08);
      const opacity = isCenter ? 1 : abs === 1 ? 0.58 : 0.24;

      card.classList.toggle('is-center', isCenter);
      card.style.zIndex = String(20 - abs);
      card.style.opacity = String(opacity);
      card.style.filter = isCenter ? 'none' : 'brightness(0.72)';
      card.style.transform = `translate(-50%, -50%) translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
    });

    serviceTabsEl.querySelectorAll('.service-tab').forEach((t, i) => {
      t.classList.toggle('active', i === activeServiceIdx);
      t.setAttribute('aria-selected', String(i === activeServiceIdx));
    });
    stageDashes.querySelectorAll('.dash').forEach((d, i) => {
      d.classList.toggle('active', i === activeServiceIdx);
    });
    stageCounter.textContent = `${SERVICES[activeServiceIdx].num} / 05`;
  }

  function goToService(idx) {
    activeServiceIdx = ((idx % SERVICES.length) + SERVICES.length) % SERVICES.length;
    updateStage3D();
  }

  document.getElementById('stagePrevBtn').addEventListener('click', () => goToService(activeServiceIdx - 1));
  document.getElementById('stageNextBtn').addEventListener('click', () => goToService(activeServiceIdx + 1));

  const stageViewport = document.getElementById('stageViewport');
  stageViewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToService(activeServiceIdx - 1);
    if (e.key === 'ArrowRight') goToService(activeServiceIdx + 1);
  });

  function attachSwipe(el, onPrev, onNext) {
    let startX = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      startX = e.clientX;
    });
    el.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      if (dx > 45) onPrev();
      else if (dx < -45) onNext();
      startX = null;
    });
    el.addEventListener('pointercancel', () => { startX = null; });
  }
  attachSwipe(stageViewport, () => goToService(activeServiceIdx - 1), () => goToService(activeServiceIdx + 1));

  viewStageBtn.addEventListener('click', () => {
    viewStageBtn.classList.add('active');
    viewStageBtn.setAttribute('aria-pressed', 'true');
    viewGridBtn.classList.remove('active');
    viewGridBtn.setAttribute('aria-pressed', 'false');
    stageWrapper.classList.remove('hidden');
    servicesGrid.classList.add('hidden');
    if (liteMode) applyMotionMode(false, false);
    sceneManager.resizeAll();
    updateStage3D();
  });
  viewGridBtn.addEventListener('click', () => {
    viewGridBtn.classList.add('active');
    viewGridBtn.setAttribute('aria-pressed', 'true');
    viewStageBtn.classList.remove('active');
    viewStageBtn.setAttribute('aria-pressed', 'false');
    stageWrapper.classList.add('hidden');
    servicesGrid.classList.remove('hidden');
    sceneManager.resizeAll();
  });

  window.addEventListener('resize', updateStage3D);
  updateStage3D();
  sceneManager.start();
  if (liteMode) applyMotionMode(true, false);

  /* ── Build Our Work (6 Sample Frames Gallery) ─────────────────────── */
  const workGrid = document.getElementById('workGrid');
  const workFilters = document.getElementById('workFilters');

  function renderWorkGrid(filterCat) {
    const items = filterCat === 'all'
      ? SAMPLE_WORK
      : SAMPLE_WORK.filter((item) => item.category === filterCat);

    workGrid.innerHTML = '';
    items.forEach((item) => {
      const globalIdx = SAMPLE_WORK.indexOf(item);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'work-card';
      card.setAttribute('aria-label', `${item.title} (${item.catLabel}, Sample work). Click to expand.`);
      card.innerHTML = `
        <div class="work-media">
          <img src="${item.src}" alt="${escapeHTML(item.alt)}" loading="eager" width="960" height="540" />
          <span class="sample-tag">Sample work</span>
        </div>
        <div class="work-meta">
          <span class="work-cat">${escapeHTML(item.catLabel)}</span>
          <strong>${escapeHTML(item.title)}</strong>
          <p>${escapeHTML(item.desc)}</p>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(SAMPLE_WORK, globalIdx));
      workGrid.appendChild(card);
    });
  }

  workFilters.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      workFilters.querySelectorAll('.filter-pill').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderWorkGrid(btn.dataset.filter);
    });
  });
  renderWorkGrid('all');

  /* ── Service Detail Modal ─────────────────────────────────────────── */
  const serviceModal = document.getElementById('serviceModal');
  const modalNum = document.getElementById('modalNum');
  const modalTitle = document.getElementById('modalTitle');
  const modalTagline = document.getElementById('modalTagline');
  const modalIncludes = document.getElementById('modalIncludes');
  const modalIdealFor = document.getElementById('modalIdealFor');
  const modalTurnaround = document.getElementById('modalTurnaround');
  const modalStyle = document.getElementById('modalStyle');
  const modalBookBtn = document.getElementById('modalBookBtn');
  let activeModalService = null;

  function openServiceModal(id) {
    const s = SERVICES.find((x) => x.id === id);
    if (!s) return;
    activeModalService = s;
    const modalHeroImg = document.getElementById('modalHeroImg');
    if (modalHeroImg) {
      modalHeroImg.src = s.image;
      modalHeroImg.alt = s.imageAlt;
    }
    modalNum.textContent = `${s.num} / 05 · THOODAKKAM MEDIA`;
    modalTitle.textContent = s.fullName;
    modalTagline.textContent = s.description;
    modalIncludes.innerHTML = s.includes.map((item) => `<li>${escapeHTML(item)}</li>`).join('');
    modalIdealFor.innerHTML = s.idealFor.map((t) => `<span class="tag-pill">${escapeHTML(t)}</span>`).join('');
    modalTurnaround.textContent = s.turnaround;
    modalStyle.textContent = s.style;
    serviceModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    document.getElementById('modalCloseBtn').focus();
  }

  function closeServiceModal() {
    serviceModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.body.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-service]');
    if (openBtn) {
      openServiceModal(openBtn.dataset.openService);
      return;
    }
    const bookBtn = e.target.closest('[data-book-service]');
    if (bookBtn) {
      prefillAndScrollToContact(bookBtn.dataset.bookService);
    }
  });

  document.getElementById('modalCloseBtn').addEventListener('click', closeServiceModal);
  document.getElementById('modalDismissBtn').addEventListener('click', closeServiceModal);
  serviceModal.addEventListener('click', (e) => {
    if (e.target === serviceModal) closeServiceModal();
  });
  modalBookBtn.addEventListener('click', () => {
    if (!activeModalService) return;
    closeServiceModal();
    prefillAndScrollToContact(activeModalService.fullName);
  });

  /* ── Interactive 7-Frame Brand Campaign Deck ──────────────────────── */
  const deckStage = document.getElementById('deckStage');
  const deckTitle = document.getElementById('deckTitle');
  const deckSub = document.getElementById('deckSub');
  let activeDeckIdx = 0;

  BRAND_DECK.forEach((frame, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'deck-card';
    btn.setAttribute('aria-label', `${frame.title}. Click to center or zoom.`);
    btn.innerHTML = `<img src="${frame.src}" alt="${escapeHTML(frame.alt)}" loading="eager" /><span class="deck-card-zoom">EXPAND &nearr;</span>`;
    btn.addEventListener('click', () => {
      if (idx === activeDeckIdx) openLightbox(BRAND_DECK, idx);
      else goToDeck(idx);
    });
    deckStage.appendChild(btn);
  });

  function updateDeck() {
    const cards = deckStage.querySelectorAll('.deck-card');
    const total = BRAND_DECK.length;
    const compact = window.innerWidth < 680;
    const spread = compact ? 105 : 165;

    cards.forEach((c, i) => {
      let diff = i - activeDeckIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      const abs = Math.abs(diff);
      const isCenter = diff === 0;
      const tx = diff * spread;
      const tz = isCenter ? 80 : -80 - abs * 65;
      const ry = diff * (compact ? -14 : -18);
      const rz = diff * 2.2;
      const scale = isCenter ? 1 : Math.max(0.7, 0.88 - abs * 0.08);

      c.classList.toggle('is-center', isCenter);
      c.style.zIndex = String(30 - abs);
      c.style.opacity = String(abs > 3 ? 0 : isCenter ? 1 : 0.72 - abs * 0.14);
      c.style.transform = `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})`;
    });
    deckTitle.textContent = BRAND_DECK[activeDeckIdx].title;
    deckSub.textContent = BRAND_DECK[activeDeckIdx].sub;
  }

  function goToDeck(idx) {
    activeDeckIdx = ((idx % BRAND_DECK.length) + BRAND_DECK.length) % BRAND_DECK.length;
    updateDeck();
  }

  document.getElementById('deckPrevBtn').addEventListener('click', () => goToDeck(activeDeckIdx - 1));
  document.getElementById('deckNextBtn').addEventListener('click', () => goToDeck(activeDeckIdx + 1));
  attachSwipe(deckStage, () => goToDeck(activeDeckIdx - 1), () => goToDeck(activeDeckIdx + 1));
  window.addEventListener('resize', updateDeck);
  updateDeck();

  /* ── Shared Fullscreen Lightbox (Sample Work & Brand Deck) ────────── */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  let lightboxList = BRAND_DECK;
  let lightboxIdx = 0;

  function openLightbox(list, idx) {
    lightboxList = list;
    lightboxIdx = ((idx % list.length) + list.length) % list.length;
    const item = list[lightboxIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || item.title;
    const captionSub = item.sub || item.desc || '';
    const prefix = item.catLabel ? `[Sample work · ${item.catLabel}] ` : '';
    lightboxTitle.textContent = `${prefix}${item.title}${captionSub ? ' — ' + captionSub : ''}`;
    lightboxModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightboxModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrevBtn').addEventListener('click', () => openLightbox(lightboxList, lightboxIdx - 1));
  document.getElementById('lightboxNextBtn').addEventListener('click', () => openLightbox(lightboxList, lightboxIdx + 1));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!serviceModal.classList.contains('hidden')) closeServiceModal();
      if (!lightboxModal.classList.contains('hidden')) closeLightbox();
    } else if (!lightboxModal.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') openLightbox(lightboxList, lightboxIdx - 1);
      if (e.key === 'ArrowRight') openLightbox(lightboxList, lightboxIdx + 1);
    }
  });

  /* ── Interactive Quick Shoot Planner ──────────────────────────────── */
  const plannerServicesEl = document.getElementById('plannerServices');
  const summaryCount = document.getElementById('summaryCount');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryTurnaround = document.getElementById('summaryTurnaround');
  const summaryDeliverables = document.getElementById('summaryDeliverables');

  const selectedServiceIds = new Set(['cinema']);
  let selectedScale = 'focused';
  let selectedTimeline = 'Within 1–2 weeks';

  SERVICES.forEach((s) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'service-chip' + (selectedServiceIds.has(s.id) ? ' active' : '');
    chip.textContent = `${s.num} · ${s.label}`;
    chip.setAttribute('aria-pressed', String(selectedServiceIds.has(s.id)));
    chip.addEventListener('click', () => {
      if (selectedServiceIds.has(s.id)) {
        if (selectedServiceIds.size === 1) {
          showToast('Please keep at least one service selected.');
          return;
        }
        selectedServiceIds.delete(s.id);
      } else {
        selectedServiceIds.add(s.id);
      }
      chip.classList.toggle('active', selectedServiceIds.has(s.id));
      chip.setAttribute('aria-pressed', String(selectedServiceIds.has(s.id)));
      updatePlannerSummary();
    });
    plannerServicesEl.appendChild(chip);
  });

  document.querySelectorAll('#plannerScale .option-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#plannerScale .option-card').forEach((c) => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
      });
      card.classList.add('active');
      card.setAttribute('aria-checked', 'true');
      selectedScale = card.dataset.scale;
      updatePlannerSummary();
    });
  });

  document.querySelectorAll('#plannerTimeline .pill-choice').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#plannerTimeline .pill-choice').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-checked', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-checked', 'true');
      selectedTimeline = pill.dataset.timeline;
      updatePlannerSummary();
    });
  });

  function updatePlannerSummary() {
    const chosen = SERVICES.filter((s) => selectedServiceIds.has(s.id));
    const scale = SCALE_INFO[selectedScale];
    summaryCount.textContent = `${chosen.length} ${chosen.length === 1 ? 'Service' : 'Services'}`;
    summaryTitle.textContent = chosen.length > 2 ? 'Full-Hub Brand Story Package' : scale.label;

    const turnaroundText = chosen.length === 1 ? chosen[0].turnaround : scale.turnaround;
    summaryTurnaround.textContent = `${turnaroundText} · Target: ${selectedTimeline}`;

    const items = chosen.map((s) => `<strong>${s.fullName}:</strong> ${s.includesSummary}`);
    items.push(`<strong>Workflow:</strong> ${scale.bonus}`);
    summaryDeliverables.innerHTML = items.map((html) => `<li>${html}</li>`).join('');
  }
  updatePlannerSummary();

  function prefillAndScrollToContact(serviceValue, customNote) {
    const select = document.getElementById('bookingService');
    const notes = document.getElementById('bookingNotes');
    if (select) {
      const optExists = Array.from(select.options).some((o) => o.value === serviceValue);
      select.value = optExists ? serviceValue : 'Multiple services / Full Hub';
    }
    if (customNote && notes) {
      notes.value = customNote;
    }
    document.getElementById('bookingForm').classList.remove('hidden');
    document.getElementById('ticketPass').classList.add('hidden');
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('clientName').focus({ preventScroll: true }), 650);
  }

  document.getElementById('applyBriefBtn').addEventListener('click', () => {
    const chosen = SERVICES.filter((s) => selectedServiceIds.has(s.id));
    const scale = SCALE_INFO[selectedScale];
    const svcVal = chosen.length === 1 ? chosen[0].fullName : 'Multiple services / Full Hub';
    const note = `Shoot Planner Brief:\n• Services: ${chosen.map((c) => c.fullName).join(', ')}\n• Scale: ${scale.label}\n• Preferred Timeline: ${selectedTimeline}\n\nGoal / Story details: `;
    prefillAndScrollToContact(svcVal, note);
    showToast('Your brief is loaded in the booking form!');
  });

  /* ── Booking Form (FormSubmit AJAX) & Premiere Inquiry Pass ───────── */
  const bookingForm = document.getElementById('bookingForm');
  const formError = document.getElementById('formError');
  const submitBookingBtn = document.getElementById('submitBookingBtn');
  const ticketPass = document.getElementById('ticketPass');
  const ticketStatus = document.getElementById('ticketStatus');
  const ticketSub = document.getElementById('ticketSub');
  const mailtoFallbackBtn = document.getElementById('mailtoFallbackBtn');
  let lastTicketText = '';

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const honey = document.getElementById('formHoney');
    if (honey && honey.value.trim() !== '') return;

    const name = document.getElementById('clientName').value.trim();
    const contact = document.getElementById('clientContact').value.trim();
    const service = document.getElementById('bookingService').value;
    const dateVal = document.getElementById('bookingDate').value;
    const notes = document.getElementById('bookingNotes').value.trim();

    if (!name || !contact) {
      formError.textContent = 'Please enter your name and a phone number or email so we can reach you.';
      formError.hidden = false;
      return;
    }
    formError.hidden = true;

    const refId = `TM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const subjectLine = `New Shoot Inquiry: ${service} — ${name} (${refId})`;
    document.getElementById('formSubject').value = subjectLine;

    const rows = [
      ['Contact', contact],
      ['Service', service],
      ['Preferred Date', dateVal || 'Flexible / To discuss'],
      ['Notes', notes || 'Will share details on chat']
    ];

    lastTicketText = [
      `Vanakkam ${STUDIO_CONFIG.brandName}!`,
      `Premiere Inquiry Pass: ${refId}`,
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Service: ${service}`,
      `Preferred Date: ${dateVal || 'Flexible'}`,
      notes ? `Brief: ${notes}` : ''
    ].filter(Boolean).join('\n');

    const payload = {
      Reference_ID: refId,
      Name: name,
      Contact: contact,
      Service: service,
      Preferred_Date: dateVal || 'Flexible / To discuss',
      Project_Brief: notes || 'Will share details on chat',
      _subject: subjectLine,
      _template: 'table',
      _captcha: 'false',
      _honey: ''
    };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      payload._replyto = contact;
    }

    const originalBtnText = submitBookingBtn.textContent;
    submitBookingBtn.disabled = true;
    submitBookingBtn.textContent = 'Sending your inquiry…';

    let delivered = false;
    let statusMessage = '';
    let needsActivation = false;

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      const msg = String(result.message || '');
      if (response.ok && (result.success === 'true' || result.success === true || !('success' in result))) {
        delivered = true;
        if (/activate|confirm/i.test(msg)) {
          needsActivation = true;
          statusMessage = `Check ${STUDIO_CONFIG.email} and click "Activate Form" once to finish setup.`;
        } else {
          statusMessage = `Emailed directly to ${STUDIO_CONFIG.email}`;
        }
      } else {
        statusMessage = msg || 'Could not reach the email service right now.';
      }
    } catch (_) {
      statusMessage = 'Could not reach the email service from this connection.';
    } finally {
      submitBookingBtn.disabled = false;
      submitBookingBtn.textContent = originalBtnText;
    }

    const mailtoHref = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(lastTicketText)}`;
    mailtoFallbackBtn.href = mailtoHref;

    document.getElementById('ticketRef').textContent = refId;
    document.getElementById('ticketName').textContent = name;
    document.getElementById('ticketDetails').innerHTML = rows
      .map(([k, v]) => `<div class="ticket-row"><span>${k}</span><strong>${escapeHTML(v)}</strong></div>`)
      .join('');

    if (delivered && !needsActivation) {
      ticketStatus.className = 'ticket-status is-sent';
      ticketStatus.textContent = `✓ ${statusMessage}`;
      ticketSub.textContent = `Your Premiere Inquiry Pass is on its way to ${STUDIO_CONFIG.brandName}.`;
      mailtoFallbackBtn.classList.add('hidden');
      showToast(`Inquiry sent to ${STUDIO_CONFIG.email}!`);
    } else if (needsActivation) {
      ticketStatus.className = 'ticket-status is-warn';
      ticketStatus.textContent = `! One-time setup: ${statusMessage}`;
      ticketSub.textContent = 'Once activated, every Premiere Inquiry Pass arrives directly in your inbox.';
      mailtoFallbackBtn.classList.remove('hidden');
      showToast('Check your email to activate FormSubmit!');
    } else {
      ticketStatus.className = 'ticket-status is-warn';
      ticketStatus.textContent = `! ${statusMessage} Use the button below to send straight from your email app.`;
      ticketSub.textContent = 'Your Premiere Inquiry Pass is safely saved below—nothing was lost.';
      mailtoFallbackBtn.classList.remove('hidden');
      showToast('Premiere Inquiry Pass ready!');
    }

    bookingForm.classList.add('hidden');
    ticketPass.classList.remove('hidden');
  });

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  document.getElementById('copyTicketBtn').addEventListener('click', () => {
    copyText(lastTicketText, 'Premiere Inquiry Pass copied!');
  });
  document.getElementById('newTicketBtn').addEventListener('click', () => {
    ticketPass.classList.add('hidden');
    bookingForm.classList.remove('hidden');
  });

  /* ── Smooth Scroll Reveal Observer ────────────────────────────────── */
  const revealTargets = document.querySelectorAll('.hub-frame, .about-frame, .process-step, .planner-layout, .contact-frame');
  revealTargets.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window && !liteMode) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('visible'));
  }
})();
