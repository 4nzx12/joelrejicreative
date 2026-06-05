/* ===========================================
   JOEL REJI VARGHESE — script.js
   Scroll reveal · Nav · Cursor · Lightbox
   Role rotator · Counter · Mobile menu
   Cloudinary dynamic media loading
   =========================================== */

(function () {
  'use strict';

  /* ─── PAGE LOADER ─────────────────────────── */
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = `
    <div class="loader-name">JOEL<span style="opacity:.5"> REJI</span></div>
    <div class="loader-bar-wrap"><div class="loader-bar"></div></div>
  `;
  document.body.prepend(loader);

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 700);
      initReveal();
    }, 950);
  });

  /* ─── SCROLL PROGRESS ─────────────────────── */
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrolled / max * 100) + '%';
  }

  /* ─── NAV SCROLL EFFECT ───────────────────── */
  const nav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateNav() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  /* ─── BACK TO TOP ─────────────────────────── */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─── COMBINED SCROLL HANDLER ─────────────── */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateProgress();
        updateNav();
        checkReveal();
        if (window.scrollY > 400) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ─── MOBILE MENU ─────────────────────────── */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  let menuOpen = false;

  function toggleMenu(force) {
    menuOpen = force !== undefined ? force : !menuOpen;
    menuToggle.classList.toggle('open', menuOpen);
    mobileMenu.classList.toggle('open', menuOpen);
    menuToggle.setAttribute('aria-expanded', menuOpen);
    mobileMenu.setAttribute('aria-hidden', !menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', () => toggleMenu());
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menuOpen) toggleMenu(false);
  });

  /* ─── CUSTOM CURSOR ───────────────────────── */
  const cursorDot  = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0,  ringY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left  = mouseX + 'px';
      cursorDot.style.top   = mouseY + 'px';
    });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top  = ringY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverEls = 'a, button, .warm-btn, .edit-card, .photo-card, .skill-tag, .contact-box';
    document.querySelectorAll(hoverEls).forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });
  }

  /* ─── SCROLL REVEAL ───────────────────────── */
  const revealEls = [];

  function initReveal() {
    document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-timeline'
    ).forEach(el => revealEls.push(el));
    checkReveal();
  }

  function checkReveal() {
    const winH = window.innerHeight;
    revealEls.forEach(el => {
      if (el.classList.contains('in-view')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < winH * 0.92) el.classList.add('in-view');
    });
  }

  /* ─── COUNTER ANIMATION ───────────────────── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

  /* ─── ROLE ROTATOR ────────────────────────── */
  const roles = ['Video Editor', 'Videographer', 'Photographer', 'Color Grader'];
  const roleEl = document.getElementById('roleRotate');
  if (roleEl) {
    let roleIdx = 0;
    setInterval(() => {
      roleEl.style.opacity = '0';
      roleEl.style.transform = 'translateY(8px)';
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        roleEl.textContent = roles[roleIdx];
        roleEl.style.opacity = '1';
        roleEl.style.transform = 'translateY(0)';
      }, 300);
    }, 2800);
    roleEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  }

  /* ─── CLOUDINARY CONFIG ───────────────────── */
  const CLD = {
    cloudName:  'dy9yzsre4',
    apiKey:     '551237347229214',
    photoFolder: 'photography',
    videoFolder: 'video editing',

    /* Search API — returns all resources in a folder */
    searchUrl(resourceType, folder) {
      const expr = encodeURIComponent(`folder="${folder}" AND resource_type=${resourceType}`);
      return `https://res.cloudinary.com/${this.cloudName}/${resourceType}/search?expression=${expr}&max_results=50&with_field=context`;
    },

    /* Cloudinary resource list URL — simpler, no auth needed for public assets */
    listUrl(resourceType, folder) {
      // Uses the unsigned list endpoint (works when folder is not restricted)
      return `https://res.cloudinary.com/${this.cloudName}/${resourceType}/list/${encodeURIComponent(folder)}.json`;
    },

    /* Transform URLs */
    photoThumb(publicId) {
      return `https://res.cloudinary.com/${this.cloudName}/image/upload/w_600,h_400,c_fill,q_auto,f_webp/${publicId}`;
    },
    photoFull(publicId) {
      return `https://res.cloudinary.com/${this.cloudName}/image/upload/q_auto,f_webp/${publicId}`;
    },
    videoThumb(publicId) {
      return `https://res.cloudinary.com/${this.cloudName}/video/upload/so_0,w_600,h_400,c_fill,q_auto,f_jpg/${publicId}.jpg`;
    },
    videoFull(publicId) {
      return `https://res.cloudinary.com/${this.cloudName}/video/upload/q_auto/${publicId}.mp4`;
    },
  };

  /* Shuffle array in place (Fisher-Yates) */
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ─── LIVE CLOUDINARY ASSETS ──────────────── */
  // These get populated after fetch; lightbox reads from them
  let photoAssets = [];
  let videoAssets = [];
  // manual assets (from textarea) — if present we'll use these instead of CDN listing
  let manualPhotoUrls = [];
  let manualVideoUrls = [];
  const DEFAULT_VIDEO_URLS = [
    'https://res.cloudinary.com/dy9yzsre4/video/upload/v1780639130/WhatsApp_Video_2026-06-05_at_10.20.33_AM.mp4',
    'https://res.cloudinary.com/dy9yzsre4/video/upload/v1780639129/tessingtphotography__2025-01-31T094403.000Z.mp4',
    'https://res.cloudinary.com/dy9yzsre4/video/upload/v1780639129/WhatsApp_Video_2026-06-05_at_10.20.18_AM.mp4',
    'https://res.cloudinary.com/dy9yzsre4/video/upload/v1780639129/WhatsApp_Video_2026-06-05_at_10.28.05_AM.mp4',
    'https://res.cloudinary.com/dy9yzsre4/video/upload/v1780639128/_harishgraphy__2026-04-29T192121.000Z.mp4'
  ];

  function parseUrls(text) {
    return text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  }

  function buildManualPhotoResources(urls) {
    return urls.map((u, i) => ({
      public_id: `manual/photo/${i}`,
      secure_url: u,
      resource_type: 'image',
      format: u.split('.').pop().split('?')[0]
    }));
  }

  function extractCloudinaryPublicId(url) {
    try {
      const m = url.match(/res\.cloudinary\.com\/[^\/]+\/(image|video)\/upload\/(.+)$/i);
      if (!m) return null;
      let rest = m[2];
      // remove version prefix if present
      rest = rest.replace(/^v\d+\//, '');
      // strip extension and query
      rest = rest.replace(/\.[^.?]+(\?.*)?$/, '');
      return rest;
    } catch (e) {
      return null;
    }
  }

  function buildManualVideoResources(urls) {
    return urls.map((u, i) => {
      const parsed = extractCloudinaryPublicId(u);
      const format = (u.split('.').pop() || '').split('?')[0];
      return {
        public_id: parsed || `manual/video/${i}`,
        secure_url: u,
        resource_type: 'video',
        format,
        isCloudinary: !!parsed,
        thumb_url: parsed ? CLD.videoThumb(parsed) : null
      };
    });
  }

  /* ─── BUILD PHOTO GRID ────────────────────── */
  async function loadPhotoGrid(opts = {}) {
    const photoGrid = document.getElementById('photoGrid');
    if (!photoGrid) return;

    // Show skeleton cards while loading
    const SKELETON_COUNT = 6;
    for (let i = 0; i < SKELETON_COUNT; i++) {
      const sk = document.createElement('div');
      sk.className = 'photo-card photo-skeleton';
      sk.innerHTML = `<div class="skeleton-shimmer"></div>`;
      photoGrid.appendChild(sk);
    }

    try {
      let resources = [];
      // If manual photo urls are present, use them
      if ((opts.manual && opts.manual.length) || manualPhotoUrls.length) {
        const urls = (opts.manual && opts.manual.length) ? opts.manual : manualPhotoUrls;
        resources = buildManualPhotoResources(shuffle(urls.slice()));
      } else {
        resources = shuffle(await fetchAssets('image', opts.tag ? { tag: opts.tag } : { folder: opts.folder || CLD.photoFolder }));
      }

      // Clear skeletons
      photoGrid.innerHTML = '';

      photoAssets = resources;

      if (resources.length === 0) {
        photoGrid.innerHTML = `<p class="grid-empty">No photos found.</p>`;
        return;
      }

      resources.forEach((asset, i) => {
        const thumb = asset.secure_url || CLD.photoThumb(asset.public_id);
        const full  = asset.secure_url || CLD.photoFull(asset.public_id);
        const label = (asset.public_id || '').split('/').pop().replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

        const card = document.createElement('div');
        card.className = 'photo-card reveal-up';
        card.style.transitionDelay = (i * 50) + 'ms';
        card.dataset.index = i;
        card.dataset.type  = 'photo';
        card.innerHTML = `
          <img
            class="photo-thumb-img"
            src="${thumb}"
            alt="${label}"
            loading="lazy"
            decoding="async"
          >
          <div class="photo-lightbox-overlay"><i class="fas fa-expand"></i></div>
        `;
        card.addEventListener('click', () => openLightbox('image', full, label, i, 'photo'));
        photoGrid.appendChild(card);
        revealEls.push(card);
      });

      checkReveal();

    } catch (err) {
      console.warn('Photo grid error:', err);
      photoGrid.innerHTML = `<p class="grid-error"><i class="fas fa-triangle-exclamation"></i> Couldn't load photos. Check Cloudinary folder name or enable unsigned listing.</p>`;
    }
  }

  /* ─── BUILD VIDEO GRID ────────────────────── */
  async function loadVideoGrid(opts = {}) {
    const editGrid = document.getElementById('editGrid');
    if (!editGrid) return;

    // Show skeleton cards while loading
    const SKELETON_COUNT = 4;
    for (let i = 0; i < SKELETON_COUNT; i++) {
      const sk = document.createElement('div');
      sk.className = 'edit-card warm-card edit-skeleton';
      sk.innerHTML = `<div class="skeleton-shimmer"></div>`;
      editGrid.appendChild(sk);
    }

    try {
      let resources = [];
      if ((opts.manual && opts.manual.length) || manualVideoUrls.length) {
        const urls = (opts.manual && opts.manual.length) ? opts.manual : manualVideoUrls;
        resources = buildManualVideoResources(shuffle(urls.slice()));
      } else {
        resources = shuffle(await fetchAssets('video', opts.tag ? { tag: opts.tag } : { folder: opts.folder || CLD.videoFolder }));
      }

      // Clear skeletons
      editGrid.innerHTML = '';

      videoAssets = resources;

      if (resources.length === 0) {
        editGrid.innerHTML = `<p class="grid-empty">No videos found.</p>`;
        return;
      }

      resources.forEach((asset, i) => {
        const publicId = asset.public_id || '';
        const src = asset.secure_url || (publicId ? CLD.videoFull(publicId) : '');
        const thumb = asset.thumb_url || (asset.isCloudinary ? CLD.videoThumb(publicId) : null);
        const label = (asset.public_id || asset.secure_url || '').split('/').pop().replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

        const card = document.createElement('div');
        card.className = 'edit-card warm-card reveal-up';
        card.style.transitionDelay = (i * 80) + 'ms';
        card.dataset.index = i;
        card.dataset.type  = 'video';

        const imgHtml = thumb
          ? `<img class="edit-thumb-img" src="${thumb}" alt="${label}" loading="lazy" decoding="async" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` 
            + `<div class="edit-thumb-placeholder" style="display:none"><i class="fas fa-film"></i></div>`
          : `<div class="edit-thumb-placeholder" style="display:flex"><i class="fas fa-film"></i></div>`;

        card.innerHTML = `
          <div class="edit-thumb-wrap">
            ${imgHtml}
            <div class="play-overlay"><i class="fas fa-circle-play"></i></div>
          </div>
          <div class="edit-card-label">${label}</div>
        `;
        card.addEventListener('click', () => openLightbox('video', src, label, i, 'video'));
        editGrid.appendChild(card);
        revealEls.push(card);
      });

      checkReveal();

    } catch (err) {
      console.warn('Video grid error:', err);
      editGrid.innerHTML = `<p class="grid-error"><i class="fas fa-triangle-exclamation"></i> Couldn't load videos. Check Cloudinary folder name or enable unsigned listing.</p>`;
    }
  }

  /* Kick off both loads (moved to window load to allow manual inputs) */

  /* ─── UPLOAD WIDGET + SEARCH HOOKS ───────────────── */
  function initUploadWidget() {
    if (!window.cloudinary || !cloudinary.createUploadWidget) {
      console.warn('Cloudinary Upload Widget not loaded. Upload button will not work.');
      return;
    }
    const widget = cloudinary.createUploadWidget({
      cloudName: CLD.cloudName,
      uploadPreset: CLD.uploadPreset,
      sources: ['local','url','camera','image_search','facebook','instagram'],
      multiple: false,
      folder: '',
      clientAllowedFormats: ['png','jpg','jpeg','webp','mp4','mov','avi']
    }, (err, info) => {
      if (err) console.error('Upload widget error', err);
      if (info && info.event === 'success') {
        console.log('Upload success', info.info);
        setTimeout(() => {
          loadPhotoGrid();
          loadVideoGrid();
        }, 800);
      }
    });
    const btn = document.getElementById('uploadBtn');
    if (btn) btn.addEventListener('click', () => widget.open());
  }

  async function handleCloudSearch() {
    const qEl = document.getElementById('cloudQuery');
    const typeEl = document.getElementById('cloudSearchType');
    const q = qEl && qEl.value.trim();
    const type = typeEl && typeEl.value;
    if (!q) return;
    if (type === 'tag') {
      await loadPhotoGrid({ tag: q });
      await loadVideoGrid({ tag: q });
    } else {
      await loadPhotoGrid({ folder: q });
      await loadVideoGrid({ folder: q });
    }
  }

  window.addEventListener('load', () => {
    initUploadWidget();
    const searchBtn = document.getElementById('cloudSearchBtn');
    if (searchBtn) searchBtn.addEventListener('click', handleCloudSearch);
  });

  /* ─── ASSET FETCH HELPER ───────────────────── */
  async function fetchAssets(resourceType, opts = {}) {
    const maxResults = opts.max || 100;
    // Try server proxy first
    try {
      const base = '/api/resources';
      let url;
      if (opts.tag) url = `${base}?tag=${encodeURIComponent(opts.tag)}&max=${maxResults}`;
      else if (opts.folder) url = `${base}?folder=${encodeURIComponent(opts.folder)}&max=${maxResults}`;
      if (url) {
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          return (data.resources || []).map(r => ({
            public_id: r.public_id,
            format: r.format,
            resource_type: r.resource_type || resourceType,
            secure_url: r.secure_url || r.url || null,
            width: r.width,
            height: r.height,
            tags: r.tags || [],
            folder: r.folder || ''
          }));
        }
      }
    } catch (err) {
      // server not available — fall back to CDN list
    }

    // Fallback: Cloudinary unsigned list JSON
    try {
      if (opts.folder) {
        const cdnUrl = CLD.listUrl(resourceType, opts.folder);
        const res = await fetch(cdnUrl);
        if (!res.ok) throw new Error('CDN list fetch failed');
        const data = await res.json();
        return (data.resources || []).map(r => ({
          public_id: r.public_id,
          format: r.format,
          resource_type: resourceType,
          secure_url: resourceType === 'image' ? CLD.photoFull(r.public_id) : CLD.videoFull(r.public_id),
          width: r.width,
          height: r.height,
        }));
      }
    } catch (err) {
      console.warn('fetchAssets fallback failed', err);
    }

    return [];
  }

  /* ─── MANUAL INPUT HOOKS ───────────────────── */
  function applyManualInputs() {
    const photoTa = document.getElementById('manualPhotoInput');
    const videoTa = document.getElementById('manualVideoInput');
    manualPhotoUrls = photoTa ? parseUrls(photoTa.value) : [];
    // If textarea removed or empty, fall back to default video links
    manualVideoUrls = videoTa ? parseUrls(videoTa.value) : (DEFAULT_VIDEO_URLS.slice());

    // If the user provided manual urls, use them; otherwise fetch from Cloudinary
    if (manualPhotoUrls.length) loadPhotoGrid({ manual: manualPhotoUrls });
    else loadPhotoGrid();

    if (manualVideoUrls.length) loadVideoGrid({ manual: manualVideoUrls });
    else loadVideoGrid();

    // Wire buttons
    const applyP = document.getElementById('applyManualPhotos');
    const clearP = document.getElementById('clearManualPhotos');
    const applyV = document.getElementById('applyManualVideos');
    const clearV = document.getElementById('clearManualVideos');

    if (applyP) applyP.addEventListener('click', () => {
      manualPhotoUrls = parseUrls(document.getElementById('manualPhotoInput').value);
      loadPhotoGrid({ manual: manualPhotoUrls });
    });
    if (clearP) clearP.addEventListener('click', () => {
      const ta = document.getElementById('manualPhotoInput'); if (ta) ta.value = '';
      manualPhotoUrls = [];
      loadPhotoGrid();
    });

    if (applyV) applyV.addEventListener('click', () => {
      manualVideoUrls = parseUrls(document.getElementById('manualVideoInput').value);
      loadVideoGrid({ manual: manualVideoUrls });
    });
    if (clearV) clearV.addEventListener('click', () => {
      const ta = document.getElementById('manualVideoInput'); if (ta) ta.value = '';
      manualVideoUrls = [];
      loadVideoGrid();
    });
  }

  // Run after widgets initialized
  window.addEventListener('load', () => {
    applyManualInputs();
  });

  /* ─── LIGHTBOX ────────────────────────────── */
  const lightbox  = document.getElementById('unifiedLightbox');
  const lbVideo   = document.getElementById('lightboxVideo');
  const lbImage   = document.getElementById('lightboxImage');
  const lbClose   = document.getElementById('lightboxClose');
  const lbPrev    = document.getElementById('lightboxPrev');
  const lbNext    = document.getElementById('lightboxNext');
  const lbCaption = document.getElementById('lightboxCaption');

  let currentLbType  = null;
  let currentLbIdx   = 0;
  let currentLbGroup = null;

  function openLightbox(type, src, caption, idx, group) {
    currentLbType  = type;
    currentLbIdx   = idx;
    currentLbGroup = group;

    lbCaption.textContent = caption || '';

    if (type === 'image') {
      lbImage.src          = src || '';
      lbImage.alt          = caption || '';
      lbImage.style.display = src ? 'block' : 'none';
      lbVideo.style.display = 'none';
      lbVideo.pause && lbVideo.pause();
    } else {
      lbVideo.src           = src || '';
      lbVideo.style.display = src ? 'block' : 'none';
      lbImage.style.display = 'none';
    }

    updateLbNav(group);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lbVideo.pause && lbVideo.pause();
    lbVideo.src = '';
    setTimeout(() => { lbImage.src = ''; }, 300);
  }

  function updateLbNav(group) {
    const total = group === 'video' ? videoAssets.length : photoAssets.length;
    lbPrev.disabled = currentLbIdx === 0;
    lbNext.disabled = currentLbIdx === total - 1;
  }

  function navigateLightbox(direction) {
    const assets   = currentLbGroup === 'video' ? videoAssets : photoAssets;
    const newIdx   = currentLbIdx + direction;
    if (newIdx < 0 || newIdx >= assets.length) return;

    const asset    = assets[newIdx];
    const publicId = asset.public_id || '';
    const label    = (asset.public_id || asset.secure_url || '').split('/').pop().replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

    const isVideo  = currentLbGroup === 'video';
    const src      = asset.secure_url || (isVideo ? CLD.videoFull(publicId) : CLD.photoFull(publicId));
    openLightbox(isVideo ? 'video' : 'image', src, label, newIdx, currentLbGroup);
  }

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  lbPrev.addEventListener('click', () => navigateLightbox(-1));
  lbNext.addEventListener('click', () => navigateLightbox(1));

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   navigateLightbox(-1);
    if (e.key === 'ArrowRight')  navigateLightbox(1);
  });

  /* Swipe support */
  let lbTouchStart = 0;
  lightbox.addEventListener('touchstart', e => {
    lbTouchStart = e.touches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    const diff = lbTouchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) navigateLightbox(diff > 0 ? 1 : -1);
  }, { passive: true });

  /* ─── SMOOTH ANCHOR SCROLL ────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─── PARALLAX ORBS ───────────────────────── */
  const orbs = document.querySelectorAll('.orb');
  if (orbs.length && window.matchMedia('(min-width: 768px)').matches) {
    function updateOrbs() {
      const y = window.scrollY;
      orbs[0].style.transform = `translate(${y * 0.02}px, ${y * 0.04}px)`;
      orbs[1].style.transform = `translate(${-y * 0.015}px, ${-y * 0.03}px)`;
      orbs[2].style.transform = `translate(${y * 0.01}px, ${y * 0.025}px)`;
    }
    window.addEventListener('scroll', () => requestAnimationFrame(updateOrbs), { passive: true });
  }

  /* ─── HERO IMAGE TILT ─────────────────────── */
  const heroWrapper = document.querySelector('.hero-image-wrapper');
  if (heroWrapper && window.matchMedia('(hover: hover)').matches) {
    heroWrapper.addEventListener('mousemove', e => {
      const rect = heroWrapper.getBoundingClientRect();
      const cx   = rect.left + rect.width / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width  / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      heroWrapper.style.transform = `perspective(800px) rotateY(${dx * 6}deg) rotateX(${-dy * 5}deg) scale(1.01)`;
    });
    heroWrapper.addEventListener('mouseleave', () => {
      heroWrapper.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
    });
    heroWrapper.style.transition = 'transform 0.4s ease';
  }

  /* ─── SKILL TAG STAGGER ───────────────────── */
  const skillsBlock = document.querySelector('.skills-block');
  if (skillsBlock) {
    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.skill-tag').forEach((tag, i) => {
            tag.style.opacity = '0';
            tag.style.transform = 'translateY(10px)';
            setTimeout(() => {
              tag.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              tag.style.opacity = '1';
              tag.style.transform = 'translateY(0)';
            }, i * 60);
          });
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    skillObserver.observe(skillsBlock);
  }

  /* ─── INITIAL CALL ────────────────────────── */
  updateProgress();
  updateNav();

})();