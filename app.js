/* ══════════════════════════════════════════════════════════════════════
   THODAKKAM MEDIA — Fast, Lag-Free Interactive UX Controller
   • Lazy IntersectionObserver video playback (zero offscreen CPU lag)
   • 7-Frame Brand Story Editorial Grid with 3D metallic gold icons
   • Easy 15-Second Planner -> pre-fills FormSubmit booking form
   • Premiere Inquiry Pass & FormSubmit AJAX (thodakkammedia@gmail.com)
   ══════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Quick Owner Configuration (edit anytime) ─────────────────────── */
  const STUDIO_CONFIG = {
    brandName: 'Thoodakkam Media',
    email: 'thodakkammedia@gmail.com',
    founderName: 'Founder & Creative Director',
    phoneDisplay: '+91 90805 93794',
    whatsappNumber: '919080593794',
    instagramUrl: 'https://www.instagram.com/thodakkammedia_1/',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61597449474947',
    serviceArea: 'On-location & studio shoots across Tamil Nadu',
    workingHours: 'Mon – Sat · 9:30 AM – 7:00 PM IST'
  };

  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${STUDIO_CONFIG.email}`;

  /* ── 5 Core Services (with H.264 Main 3.1 looping MP4 reels) ──────── */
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
      image: 'assets/work-01-cinema.webp?v=2',
      video: 'assets/service-01-cinema.mp4?v=2',
      includes: ['Concept', 'Scripting', 'Shoot day', 'Colour grading', 'Edit', 'Final delivery'],
      idealFor: ['Brand films', 'Ads', 'Product teasers', 'Launch videos'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="url(#gold3d)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/><circle cx="6.5" cy="3.5" r="1.5"/><circle cx="11.5" cy="3.5" r="1.5"/></svg>`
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
      image: 'assets/work-02-documentary.webp?v=2',
      video: 'assets/service-02-documentary.mp4?v=2',
      includes: ['Research', 'Interviews', 'Shoot', 'Edit', 'Sound', 'Release version'],
      idealFor: ['Brand stories', 'Institutions', 'Community and personal stories'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="url(#gold3d)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4l2 5M14 4l2 5"/><polygon points="10,12 15,14.5 10,17" fill="url(#goldFace)" stroke="none"/></svg>`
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
      image: 'assets/work-03-product.webp?v=2',
      video: 'assets/service-03-product.mp4?v=2',
      includes: ['Styling', 'Lighting', 'Shoot', 'Retouching', 'Web and social sizes'],
      idealFor: ['Online stores', 'Catalogues', 'Packaging', 'Social posts'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="url(#gold3d)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`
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
      image: 'assets/work-04-events.webp?v=3',
      video: 'assets/service-04-events.mp4?v=3',
      includes: ['Photo and video coverage', 'Highlight reel', 'Edited gallery'],
      idealFor: ['Concerts', 'Launches', 'Corporate events', 'Celebrations'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="url(#gold3d)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="rgba(235,185,73,0.16)"/></svg>`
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
      image: 'assets/work-05-marketing.webp?v=2',
      video: 'assets/service-05-marketing.mp4?v=2',
      includes: ['Strategy', 'Content calendar', 'Creatives', 'Ad setup', 'Reports'],
      idealFor: ['Startups', 'Local shops', 'Service businesses'],
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="url(#gold3d)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V9M17 16v-6"/><path d="m7 11 5-4 5 2 3-4"/></svg>`
    }
  ];

  /* ── Exact User-Provided 7 Brand Story Frames + 3D Gold Icons ─────── */
  const STORY_FRAMES = [
    {
      label: 'FRAME 1 · THE BEGINNING',
      title: 'Every story has a beginning.',
      body: '“Thodakkam” means “beginning”. It is our name and our belief.',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" fill="#1e170e" stroke="url(#gold3d)" stroke-width="1.8"/><path d="M12 6.5 13.7 10.3 17.5 12 13.7 13.7 12 17.5 10.3 13.7 6.5 12 10.3 10.3 12 6.5Z" fill="url(#goldFace)"/></svg>`
    },
    {
      label: 'FRAME 2 · WHERE WE STARTED',
      title: 'Our beginning was one camera.',
      body: 'One camera, and many stories waiting to be told.',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.4-2h4.2l1.4 2h2A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-8Z" fill="#1e170e" stroke="url(#gold3d)" stroke-width="1.8"/><circle cx="12" cy="12.5" r="3.6" fill="#0d0a06" stroke="url(#goldFace)" stroke-width="1.8"/><circle cx="12" cy="12.5" r="1.2" fill="url(#goldFace)"/></svg>`
    },
    {
      label: 'FRAME 3 · WHY WE EXIST',
      title: 'Tamil Nadu’s businesses deserve to be filmed beautifully.',
      body: 'Behind every business there is a story. Showing it well is our job.',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3c-3.9 0-7 3.1-7 7 0 5.2 7 11 7 11s7-5.8 7-11c0-3.9-3.1-7-7-7Z" fill="#1e170e" stroke="url(#gold3d)" stroke-width="1.8"/><circle cx="12" cy="10" r="2.7" fill="url(#goldFace)"/></svg>`
    },
    {
      label: 'FRAME 4 · WHAT WE BELIEVE',
      title: 'We don’t just record moments. We tell your story.',
      body: 'A camera records what happens. We choose what matters and shape it into a story people remember.',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M2.5 12S6.5 5.5 12 5.5 21.5 12 21.5 12 17.5 18.5 12 18.5 2.5 12 2.5 12Z" fill="#1e170e" stroke="url(#gold3d)" stroke-width="1.8"/><circle cx="12" cy="12" r="3.3" fill="url(#goldFace)"/><circle cx="12" cy="12" r="1.2" fill="#120e09"/></svg>`
    },
    {
      label: 'FRAME 5 · WHAT WE DO',
      title: 'One team. One hub.',
      body: 'Cinema shoots · Documentary films · Product photography · Grand events · Targeted digital marketing',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><polygon points="12,3 20.5,8 12,13 3.5,8" fill="url(#goldFace)"/><path d="m3.5 12 8.5 5 8.5-5M3.5 16l8.5 5 8.5-5" stroke="url(#gold3d)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      label: 'FRAME 6 · HOW WE WORK',
      title: 'From idea to audience.',
      body: 'Find the story → Plan → Shoot → Edit → Release. You always know what happens next.',
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="#1e170e" stroke="url(#gold3d)" stroke-width="1.8"/><path d="M7 12h8M12 8.5l3.5 3.5-3.5 3.5" stroke="url(#goldFace)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    {
      label: 'FRAME 7 · BEGIN WITH US',
      eyebrowTop: 'VANAKKAM!',
      title: 'Ready to tell your story?',
      body: 'Every story has a beginning. Begin with us.',
      closingNote: 'Send us a message to book your shoot.',
      isClosing: true,
      icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="15" rx="2.5" fill="#1e170e" stroke="url(#gold3d)" stroke-width="1.8"/><path d="M3 10h18M7.5 5l2.5 5M14 5l2.5 5" stroke="url(#goldFace)" stroke-width="1.7" stroke-linecap="round"/><polygon points="10.5,12.2 15.5,15 10.5,17.8" fill="url(#goldFace)"/></svg>`
    }
  ];

  const SCALE_INFO = {
    focused: {
      label: 'Focused Production',
      turnaround: 'Turnaround agreed in your brief',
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

  /* ── Helpers ──────────────────────────────────────────────────────── */
  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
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
    try { document.execCommand('copy'); showToast(successMsg); }
    catch (_) { showToast('Copy not supported — please select the text.'); }
    ta.remove();
  }

  /* ── Owner Config Hydration ───────────────────────────────────────── */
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

  const DM_GROW_TEXT = 'Vanakkam Thoodakkam Media! I would love to discuss a shoot / brand growth project for my business.';
  function handleWhatsAppClick() {
    if (STUDIO_CONFIG.whatsappNumber) {
      window.open(`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(DM_GROW_TEXT)}`, '_blank', 'noopener,noreferrer');
    } else {
      copyText(DM_GROW_TEXT, 'Message copied! Add your WhatsApp number in app.js or use the form.');
      const nameInput = document.getElementById('clientName');
      if (nameInput) {
        nameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
      }
    }
  }
  const waCtaBtn = document.getElementById('whatsappCtaBtn');
  if (waCtaBtn) waCtaBtn.addEventListener('click', handleWhatsAppClick);
  const waFloatBtn = document.getElementById('whatsappFloatBtn');
  if (waFloatBtn) waFloatBtn.addEventListener('click', handleWhatsAppClick);

  function handleInstagramClick() {
    if (STUDIO_CONFIG.instagramUrl) {
      window.open(STUDIO_CONFIG.instagramUrl, '_blank', 'noopener,noreferrer');
    } else {
      copyText(DM_GROW_TEXT, 'Copied intro — paste your Instagram link in STUDIO_CONFIG.instagramUrl (app.js line 19).');
    }
  }
  function handleFacebookClick() {
    if (STUDIO_CONFIG.facebookUrl) {
      window.open(STUDIO_CONFIG.facebookUrl, '_blank', 'noopener,noreferrer');
    } else {
      copyText(DM_GROW_TEXT, 'Copied intro — paste your Facebook link in STUDIO_CONFIG.facebookUrl (app.js line 20).');
    }
  }
  ['igQuickBtn', 'footerIgBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', handleInstagramClick);
  });
  ['fbQuickBtn', 'footerFbBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', handleFacebookClick);
  });

  /* ── Subtle GPU-Only Cinematic Hero 3D Parallax ───────────────────── */
  const heroStageEl = document.getElementById('hero3DStage');
  const heroSectionEl = document.querySelector('.hero');
  if (heroStageEl && heroSectionEl && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    let targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = 0;
    const renderParallax = () => {
      curX += (targetX - curX) * 0.1;
      curY += (targetY - curY) * 0.1;
      heroStageEl.style.setProperty('--px', curX.toFixed(3));
      heroStageEl.style.setProperty('--py', curY.toFixed(3));
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(renderParallax);
      } else {
        rafId = 0;
      }
    };
    const queueParallax = () => { if (!rafId) rafId = requestAnimationFrame(renderParallax); };
    heroSectionEl.addEventListener('pointermove', (ev) => {
      if (document.documentElement.classList.contains('lite-mode')) return;
      const r = heroSectionEl.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((ev.clientX - r.left) / r.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((ev.clientY - r.top) / r.height - 0.5) * 2));
      queueParallax();
    }, { passive: true });
    heroSectionEl.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      queueParallax();
    }, { passive: true });
  }

  /* ── Lightweight Motion Mode + Lazy Video Observer ────────────────── */
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  let liteMode = Boolean(
    prefersReduced ||
    (conn && conn.saveData) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)
  );

  const hero3D = window.Cinema3D.createHeroCinema3D(document.getElementById('heroCanvas'));
  const motionToggle = document.getElementById('motionToggle');
  const motionToggleLabel = document.getElementById('motionToggleLabel');
  const visibleVideos = new Set();

  function syncVideosMotion() {
    document.querySelectorAll('.svc-card-video').forEach((vid) => {
      if (liteMode || !visibleVideos.has(vid)) {
        vid.pause();
      } else {
        if (typeof ensureVideoSrc === 'function') ensureVideoSrc(vid);
        vid.muted = true;
        vid.play().catch(() => {});
      }
    });
    const modalVid = document.getElementById('modalHeroVideo');
    if (modalVid && liteMode) modalVid.pause();
  }

  function applyMotionMode(isLite, announce) {
    liteMode = isLite;
    document.documentElement.classList.toggle('lite-mode', liteMode);
    motionToggle.setAttribute('aria-pressed', String(liteMode));
    if (motionToggleLabel) motionToggleLabel.textContent = liteMode ? 'Resume motion' : 'Pause motion';
    hero3D.setPaused(liteMode);
    syncVideosMotion();
    if (announce) showToast(liteMode ? 'Motion paused — static previews active' : 'Motion & video previews resumed');
  }
  motionToggle.addEventListener('click', () => applyMotionMode(!liteMode, true));

  /* ── Header Scroll & Mobile Menu ──────────────────────────────────── */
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

  /* ── Build 5 Service Video Cards (Lazy Play Only When Visible) ────── */
  const serviceTabsEl = document.getElementById('serviceTabs');
  const servicesVideoGrid = document.getElementById('servicesVideoGrid');

  function ensureVideoSrc(vid) {
    if (vid && !vid.getAttribute('src') && vid.dataset.src) {
      vid.src = vid.dataset.src;
      vid.load();
    }
  }

  const videoObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            visibleVideos.add(vid);
            if (!liteMode) {
              ensureVideoSrc(vid);
              vid.play().catch(() => {});
            }
          } else {
            visibleVideos.delete(vid);
            vid.pause();
          }
        });
      }, { rootMargin: '220px 0px', threshold: 0.05 })
    : null;

  SERVICES.forEach((s, idx) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'service-tab' + (idx === 0 ? ' active' : '');
    tab.innerHTML = `<span class="tab-num">${s.num}</span><span>${s.label}</span>`;
    tab.addEventListener('click', () => {
      serviceTabsEl.querySelectorAll('.service-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(`service-card-${s.id}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('pulse-highlight');
        setTimeout(() => target.classList.remove('pulse-highlight'), 1300);
      }
    });
    serviceTabsEl.appendChild(tab);

    const card = document.createElement('article');
    card.className = 'service-video-card';
    card.id = `service-card-${s.id}`;
    card.innerHTML = `
      <div class="svc-video-media">
        <video
          class="svc-card-video"
          data-src="${s.video}"
          poster="${s.image}"
          muted
          loop
          playsinline
          preload="none"
          aria-label="${escapeHTML(s.fullName)} sample preview reel"
        ></video>
        <div class="svc-video-scrim" aria-hidden="true"></div>
        <span class="svc-video-num">${s.num} / 05</span>
        <span class="svc-reel-badge" aria-hidden="true"><span class="svc-reel-dot"></span>Sample reel</span>
      </div>
      <div class="svc-card-body">
        <div class="svc-card-title-row">
          <div>
            <p class="svc-card-kicker">${s.kicker}</p>
            <h3 class="svc-card-heading">${s.title}</h3>
          </div>
          <div class="svc-card-icon-sm" aria-hidden="true">${s.icon}</div>
        </div>
        <div class="card-accent-bar" aria-hidden="true"></div>
        <p class="card-desc">${s.description}</p>
        <div class="card-meta-mini">
          <strong>Includes:</strong> ${s.includesSummary}
          <span><strong>Turnaround:</strong> ${s.turnaround}</span>
        </div>
        <div class="card-actions">
          <button type="button" class="card-link-btn" data-open-service="${s.id}">Full details &rarr;</button>
          <button type="button" class="card-book-mini" data-book-service="${s.fullName}">Book</button>
        </div>
      </div>
    `;
    servicesVideoGrid.appendChild(card);

    const vid = card.querySelector('video');
    if (vid) {
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      if (videoObserver) {
        videoObserver.observe(vid);
      } else {
        visibleVideos.add(vid);
        if (!liteMode) vid.play().catch(() => {});
      }
    }
  });

  if (liteMode) applyMotionMode(true, false);

  /* ── Build 7 Brand Story Frames as Interactive 3D Card Stage ─────── */
  const storyFramesTrack = document.getElementById('storyFramesTrack');
  const storyStageViewport = document.getElementById('storyStageViewport');
  const storyDashes = document.getElementById('storyDashes');
  const storyCounter = document.getElementById('storyCounter');
  let activeStoryIdx = 0;

  STORY_FRAMES.forEach((f, idx) => {
    const dash = document.createElement('span');
    dash.className = 'dash' + (idx === 0 ? ' active' : '');
    storyDashes.appendChild(dash);

    const card = document.createElement('article');
    card.className = 'story-3d-card' + (f.isClosing ? ' is-closing' : '');
    const frameNum = `0${idx + 1}`;
    const cornerTicks = `
      <span class="card3d-corner tl" aria-hidden="true"></span>
      <span class="card3d-corner tr" aria-hidden="true"></span>
      <span class="card3d-corner bl" aria-hidden="true"></span>
      <span class="card3d-corner br" aria-hidden="true"></span>
      <span class="card3d-watermark" aria-hidden="true">${frameNum}</span>
      <span class="card3d-sheen" aria-hidden="true"></span>
    `;
    if (f.isClosing) {
      card.innerHTML = `${cornerTicks}
        <div class="card3d-content">
          <div class="story-frame-top" style="margin-bottom:10px;">
            <div class="story-icon-3d" aria-hidden="true">${f.icon}</div>
            <span class="story-frame-label">${escapeHTML(f.label)}</span>
          </div>
          <span class="vanakkam" style="margin-bottom:4px;">${escapeHTML(f.eyebrowTop)}</span>
          <h3 class="story-frame-title">${escapeHTML(f.title)}</h3>
          <p class="story-frame-body">${escapeHTML(f.body)}</p>
        </div>
        <div class="card3d-content" style="margin-top:16px;">
          <a href="#contact" class="btn btn-gold btn-full">Contact us today</a>
          <p class="story-closing-note" style="text-align:center;margin-top:8px;">${escapeHTML(f.closingNote)}</p>
        </div>
      `;
    } else {
      card.innerHTML = `${cornerTicks}
        <div class="card3d-content">
          <div class="story-frame-top">
            <div class="story-icon-3d" aria-hidden="true">${f.icon}</div>
            <span class="story-frame-label">${escapeHTML(f.label)}</span>
          </div>
          <h3 class="story-frame-title">${escapeHTML(f.title)}</h3>
          <p class="story-frame-body">${escapeHTML(f.body)}</p>
        </div>
        <div class="story-3d-card-footer card3d-content">
          <span>THODAKKAM MEDIA</span>
          <span>${frameNum} / 07</span>
        </div>
      `;
    }
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      if (idx !== activeStoryIdx) goToStoryFrame(idx);
    });
    storyFramesTrack.appendChild(card);
  });

  function updateStory3D() {
    const cards = storyFramesTrack.querySelectorAll('.story-3d-card');
    const total = STORY_FRAMES.length;
    const compact = window.innerWidth < 720;
    const stepX = compact ? 155 : 235;

    cards.forEach((card, i) => {
      let diff = i - activeStoryIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      const abs = Math.abs(diff);
      const isCenter = diff === 0;
      const tx = diff * stepX;
      const tz = isCenter ? 80 : -90 - abs * 75;
      const ry = diff * (compact ? -14 : -20);
      const rz = diff * 1.8;
      const scale = isCenter ? 1 : Math.max(0.7, 0.88 - abs * 0.08);
      const opacity = abs > 3 ? 0 : isCenter ? 1 : Math.max(0.2, 0.72 - abs * 0.16);

      card.classList.toggle('is-center', isCenter);
      card.style.zIndex = String(30 - abs);
      card.style.opacity = String(opacity);
      card.style.transform = `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})`;
    });

    storyDashes.querySelectorAll('.dash').forEach((d, i) => d.classList.toggle('active', i === activeStoryIdx));
    storyCounter.textContent = `0${activeStoryIdx + 1} / 07`;
  }

  function goToStoryFrame(idx) {
    activeStoryIdx = ((idx % STORY_FRAMES.length) + STORY_FRAMES.length) % STORY_FRAMES.length;
    updateStory3D();
  }

  document.getElementById('storyPrevBtn').addEventListener('click', () => goToStoryFrame(activeStoryIdx - 1));
  document.getElementById('storyNextBtn').addEventListener('click', () => goToStoryFrame(activeStoryIdx + 1));
  storyStageViewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToStoryFrame(activeStoryIdx - 1);
    if (e.key === 'ArrowRight') goToStoryFrame(activeStoryIdx + 1);
  });

  // Smooth touch/pointer swipe for the 3D 7-Frame Card Stage
  let storyDragX = null;
  storyStageViewport.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return;
    storyDragX = e.clientX;
  });
  storyStageViewport.addEventListener('pointerup', (e) => {
    if (storyDragX === null) return;
    const dx = e.clientX - storyDragX;
    if (dx > 40) goToStoryFrame(activeStoryIdx - 1);
    else if (dx < -40) goToStoryFrame(activeStoryIdx + 1);
    storyDragX = null;
  });
  storyStageViewport.addEventListener('pointercancel', () => { storyDragX = null; });

  window.addEventListener('resize', updateStory3D, { passive: true });
  updateStory3D();

  /* ── Service Detail Modal ─────────────────────────────────────────── */
  const serviceModal = document.getElementById('serviceModal');
  const modalNum = document.getElementById('modalNum');
  const modalTitle = document.getElementById('modalTitle');
  const modalTagline = document.getElementById('modalTagline');
  const modalIncludes = document.getElementById('modalIncludes');
  const modalIdealFor = document.getElementById('modalIdealFor');
  const modalTurnaround = document.getElementById('modalTurnaround');
  const modalStyle = document.getElementById('modalStyle');
  let activeModalService = null;

  function openServiceModal(id) {
    const s = SERVICES.find((x) => x.id === id);
    if (!s) return;
    activeModalService = s;
    const modalHeroVideo = document.getElementById('modalHeroVideo');
    if (modalHeroVideo) {
      modalHeroVideo.muted = true;
      modalHeroVideo.defaultMuted = true;
      modalHeroVideo.playsInline = true;
      modalHeroVideo.poster = s.image;
      modalHeroVideo.src = s.video;
      modalHeroVideo.setAttribute('aria-label', `${s.fullName} sample preview reel`);
      if (!liteMode) modalHeroVideo.play().catch(() => {});
    }
    modalNum.textContent = `${s.num} / 05 · THODAKKAM MEDIA`;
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
    const modalHeroVideo = document.getElementById('modalHeroVideo');
    if (modalHeroVideo) modalHeroVideo.pause();
    serviceModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.body.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-service]');
    if (openBtn) { openServiceModal(openBtn.dataset.openService); return; }
    const bookBtn = e.target.closest('[data-book-service]');
    if (bookBtn) prefillAndScrollToContact(bookBtn.dataset.bookService);
  });

  document.getElementById('modalCloseBtn').addEventListener('click', closeServiceModal);
  document.getElementById('modalDismissBtn').addEventListener('click', closeServiceModal);
  serviceModal.addEventListener('click', (e) => { if (e.target === serviceModal) closeServiceModal(); });
  document.getElementById('modalBookBtn').addEventListener('click', () => {
    if (!activeModalService) return;
    closeServiceModal();
    prefillAndScrollToContact(activeModalService.fullName);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !serviceModal.classList.contains('hidden')) closeServiceModal();
  });

  /* ── Easy 15-Second Planner ───────────────────────────────────────── */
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
        if (selectedServiceIds.size === 1) { showToast('Please keep at least one service selected.'); return; }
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
    summaryTurnaround.textContent = `${chosen.length === 1 ? chosen[0].turnaround : scale.turnaround} · Target: ${selectedTimeline}`;
    const items = chosen.map((s) => `<strong>${s.fullName}:</strong> ${s.includesSummary}`);
    items.push(`<strong>Workflow:</strong> ${scale.bonus}`);
    summaryDeliverables.innerHTML = items.map((html) => `<li>${html}</li>`).join('');
  }
  updatePlannerSummary();

  function prefillAndScrollToContact(serviceValue, customNote) {
    const select = document.getElementById('bookingService');
    const notes = document.getElementById('bookingNotes');
    if (select) {
      select.value = Array.from(select.options).some((o) => o.value === serviceValue)
        ? serviceValue
        : 'Multiple services / Full Hub';
    }
    if (customNote && notes) notes.value = customNote;
    document.getElementById('bookingForm').classList.remove('hidden');
    document.getElementById('ticketPass').classList.add('hidden');
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('clientName').focus({ preventScroll: true }), 550);
  }

  document.getElementById('applyBriefBtn').addEventListener('click', () => {
    const chosen = SERVICES.filter((s) => selectedServiceIds.has(s.id));
    const scale = SCALE_INFO[selectedScale];
    const svcVal = chosen.length === 1 ? chosen[0].fullName : 'Multiple services / Full Hub';
    const note = `15-Second Planner Brief:\n• Services: ${chosen.map((c) => c.fullName).join(', ')}\n• Scale: ${scale.label}\n• Preferred Timeline: ${selectedTimeline}\n\nGoal / Story details: `;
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
  let activeSubmitSeq = 0;

  bookingForm.addEventListener('submit', (e) => {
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
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) payload._replyto = contact;

    const whatsappHref = STUDIO_CONFIG.whatsappNumber
      ? `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(lastTicketText)}`
      : `https://wa.me/?text=${encodeURIComponent(lastTicketText)}`;
    const whatsappPassBtn = document.getElementById('whatsappPassBtn');
    if (whatsappPassBtn) {
      whatsappPassBtn.href = whatsappHref;
      whatsappPassBtn.title = STUDIO_CONFIG.whatsappNumber
        ? 'Send this inquiry directly on WhatsApp'
        : 'Opens WhatsApp with your full inquiry ready to send (add your WhatsApp number in app.js for direct routing)';
    }

    mailtoFallbackBtn.href = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(lastTicketText)}`;
    document.getElementById('ticketRef').textContent = refId;
    document.getElementById('ticketName').textContent = name;
    document.getElementById('ticketDetails').innerHTML = rows
      .map(([k, v]) => `<div class="ticket-row"><span>${k}</span><strong>${escapeHTML(v)}</strong></div>`)
      .join('');

    // Show Premiere Inquiry Pass immediately (zero waiting lag!) while email sends in background
    ticketStatus.className = 'ticket-status is-sent';
    ticketStatus.textContent = `Sending email to ${STUDIO_CONFIG.email}… (WhatsApp is ready now!)`;
    ticketSub.textContent = `Your Premiere Inquiry Pass is ready — tap Send on WhatsApp for the fastest reply.`;
    mailtoFallbackBtn.classList.add('hidden');
    bookingForm.classList.add('hidden');
    ticketPass.classList.remove('hidden');
    ticketPass.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Inquiry pass ready! Sending email in background…');

    const mySeq = ++activeSubmitSeq;
    const formData = new FormData();
    Object.entries(payload).forEach(([k, v]) => formData.append(k, v));

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;

    fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData,
      signal: controller ? controller.signal : undefined
    })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (mySeq !== activeSubmitSeq) return;
        const msg = String(result.message || '');
        if (/activate|confirm/i.test(msg)) {
          ticketStatus.className = 'ticket-status is-warn';
          ticketStatus.textContent = `! One-time setup: check ${STUDIO_CONFIG.email} (incl. Spam) and click "Activate Form".`;
          mailtoFallbackBtn.classList.remove('hidden');
        } else if (response.ok && (result.success === 'true' || result.success === true || !('success' in result))) {
          ticketStatus.className = 'ticket-status is-sent';
          ticketStatus.textContent = `✓ Emailed to ${STUDIO_CONFIG.email} · WhatsApp brief ready below`;
          ticketSub.textContent = `Your Premiere Inquiry Pass was sent by email and is ready on WhatsApp.`;
          showToast(`Emailed to ${STUDIO_CONFIG.email}!`);
        } else {
          ticketStatus.className = 'ticket-status is-warn';
          ticketStatus.textContent = `! ${msg || 'Email service delayed.'} Use WhatsApp or Email App below.`;
          mailtoFallbackBtn.classList.remove('hidden');
        }
      })
      .catch((err) => {
        if (mySeq !== activeSubmitSeq) return;
        console.warn('FormSubmit background send failed:', err);
        ticketStatus.className = 'ticket-status is-warn';
        ticketStatus.textContent = '! Browser shield or slow network paused email. Send via WhatsApp or Email App below.';
        mailtoFallbackBtn.classList.remove('hidden');
      })
      .finally(() => {
        if (timeoutId) clearTimeout(timeoutId);
      });
  });

  document.getElementById('copyTicketBtn').addEventListener('click', () => copyText(lastTicketText, 'Premiere Inquiry Pass copied!'));
  document.getElementById('newTicketBtn').addEventListener('click', () => {
    ticketPass.classList.add('hidden');
    bookingForm.classList.remove('hidden');
  });

  /* ── Creative Studio Camera Chat Box Controller ───────────────────── */
  const chatToggleBtn = document.getElementById('chatToggleBtn');
  const studioChatPanel = document.getElementById('studioChatPanel');
  const chatCloseBtn = document.getElementById('chatCloseBtn');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatQuickChips = document.getElementById('chatQuickChips');
  const chatToWaBtn = document.getElementById('chatToWaBtn');
  const chatToEmailBtn = document.getElementById('chatToEmailBtn');
  let lastUserChatText = '';

  function appendChatMsg(text, sender) {
    if (!chatMessages) return;
    const div = document.createElement('div');
    div.className = `chat-msg ${sender === 'user' ? 'is-user' : 'is-bot'}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getStudioReply(raw) {
    const q = raw.toLowerCase();
    if (/concert|music|stage|event|launch|corporate|festival/.test(q)) {
      return 'We cover live concerts, stage shows, corporate events, and grand launches with multi-cam photo + video, highlight reels, and edited galleries. Tap "Send to Email Form" or "Send via WhatsApp" to share your event date!';
    }
    if (/price|cost|rate|quote|budget|charge|fee/.test(q)) {
      return 'Every quote is tailored to shoot days, crew, and deliverables with zero hidden fees. Share a quick 1-line brief via WhatsApp or the Email Form and we will send your transparent quote!';
    }
    if (/turnaround|time|long|deliver|days|fast/.test(q)) {
      return 'Product photography typically delivers in 5–7 working days after the shoot. Cinema films, documentaries, and concert highlight reels follow a timeline agreed clearly in your quote.';
    }
    if (/service|do you|offer|what|cinema|documentary|product|marketing/.test(q)) {
      return 'Our 5 core services: 01 Cinema-quality shoots, 02 Documentary films, 03 Product photography, 04 Grand events & concerts, and 05 Targeted digital marketing — all under one creative team.';
    }
    if (/where|city|location|tamil|chennai|coimbatore|madurai|travel/.test(q)) {
      return 'We handle on-location and studio shoots across Tamil Nadu! Just let us know your city and preferred shoot month.';
    }
    if (/book|email|whatsapp|contact|call/.test(q)) {
      return `Use the quick buttons below to jump straight to WhatsApp or pre-fill our booking form (sent to ${STUDIO_CONFIG.email}).`;
    }
    return 'Vanakkam! Thanks for reaching out. Tap "Send via WhatsApp" or "Send to Email Form" below so our director can reply personally with ideas, availability, and a quote.';
  }

  function setChatOpen(open) {
    if (!studioChatPanel || !chatToggleBtn) return;
    studioChatPanel.classList.toggle('hidden', !open);
    chatToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && chatInput) setTimeout(() => chatInput.focus({ preventScroll: true }), 120);
  }

  if (chatToggleBtn && studioChatPanel) {
    chatToggleBtn.addEventListener('click', () => {
      setChatOpen(studioChatPanel.classList.contains('hidden'));
    });
  }
  if (chatCloseBtn) chatCloseBtn.addEventListener('click', () => setChatOpen(false));

  if (chatQuickChips) {
    chatQuickChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.chat-chip');
      if (!chip) return;
      const query = chip.getAttribute('data-query') || chip.textContent;
      const display = chip.textContent.trim();
      lastUserChatText = display;
      appendChatMsg(display, 'user');
      setTimeout(() => appendChatMsg(getStudioReply(query), 'bot'), 220);
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = chatInput.value.trim();
      if (!val) return;
      lastUserChatText = val;
      appendChatMsg(val, 'user');
      chatInput.value = '';
      setTimeout(() => appendChatMsg(getStudioReply(val), 'bot'), 220);
    });
  }

  if (chatToWaBtn) {
    chatToWaBtn.addEventListener('click', () => {
      const msg = lastUserChatText
        ? `Vanakkam Thodakkam Media! ${lastUserChatText}`
        : DM_GROW_TEXT;
      const url = STUDIO_CONFIG.whatsappNumber
        ? `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`
        : `https://wa.me/?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  if (chatToEmailBtn) {
    chatToEmailBtn.addEventListener('click', () => {
      const notesEl = document.getElementById('bookingNotes');
      if (notesEl && lastUserChatText) notesEl.value = lastUserChatText;
      setChatOpen(false);
      const nameInput = document.getElementById('clientName');
      if (nameInput) {
        nameInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
      }
      showToast('Added your message to the Email + WhatsApp form!');
    });
  }

  /* ── Opening Film Lightbox Modal Controller ───────────────────────── */
  const watchIntroBtn = document.getElementById('watchIntroBtn');
  const introModal = document.getElementById('introModal');
  const introModalCloseBtn = document.getElementById('introModalCloseBtn');
  const introVideoPlayer = document.getElementById('introVideoPlayer');

  function openIntroModal() {
    if (!introModal) return;
    introModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (introVideoPlayer) {
      introVideoPlayer.currentTime = 0;
      introVideoPlayer.muted = true;
      introVideoPlayer.play().catch(() => {});
    }
  }
  function closeIntroModal() {
    if (!introModal) return;
    introModal.classList.add('hidden');
    document.body.style.overflow = '';
    if (introVideoPlayer) introVideoPlayer.pause();
  }
  if (watchIntroBtn) watchIntroBtn.addEventListener('click', openIntroModal);
  if (introModalCloseBtn) introModalCloseBtn.addEventListener('click', closeIntroModal);
  if (introModal) {
    introModal.addEventListener('click', (e) => {
      if (e.target === introModal) closeIntroModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && introModal && !introModal.classList.contains('hidden')) {
      closeIntroModal();
    }
  });

  /* ── Quick Header ↔ Footer Smooth Scroll Buttons ──────────────────── */
  const scrollToFooterBtn = document.getElementById('scrollToFooterBtn');
  if (scrollToFooterBtn) {
    scrollToFooterBtn.addEventListener('click', () => {
      const footer = document.querySelector('.site-footer');
      if (footer) footer.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  }
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Subtle Nav Scroll-Spy (Visibility of User Position) ─────────── */
  if ('IntersectionObserver' in window) {
    const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link[href^="#"]'));
    const linkMap = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = linkMap.get(entry.target.id);
        if (!activeLink) return;
        navLinks.forEach((a) => a.classList.remove('active'));
        activeLink.classList.add('active');
      });
    }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });
    linkMap.forEach((_, id) => {
      const sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }
})();
