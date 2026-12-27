/* =========================================================
   Tara Na – Filipino Leading Youth | V3 Interactive Engine
   - Strictly in-memory state (no storage, cookies, or trackers)
   - Safe progressive scroll reveals & 300+ registration count-up
   - Color-synced 2-column role studio + stale-task clearing
   - Single S-curve Jeepney with curve steering, spinning wheels & live sign
   - Festival pass Surprise Me cascade, Fanned Polaroid shuffle + Lightbox
   - Floating Hype sticker sparks & success-only Filipino-flag confetti
   ========================================================= */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!prefersReducedMotion.matches) {
    document.documentElement.classList.add('js-motion-ready');
  }

  /* ---------- SINGLE SOURCE OF TRUTH: PROJECTS ---------- */
  const PROJECTS = {
    'newcomers': {
      id: 'newcomers',
      name: 'Meet Filipino/x Newcomers',
      theme: 'theme-blue',
      shortTask: 'invite a new student to join our group at lunch',
      friendLine: 'want to help welcome a new student to our lunch table with me for Tara Na?',
      teacherLine: 'Could you help point me to our Filipino club or a welcoming space for Meet Filipino/x Newcomers?',
      thumb: {
        src: 'images/crowd-smiles.webp',
        w: 976,
        h: 651,
        posClass: 'img-pos-smiles',
        alt: 'Smiling students and community attendees gathered together'
      }
    },
    'never-alone-lunch': {
      id: 'never-alone-lunch',
      name: 'Never Alone Lunch',
      theme: 'theme-gold',
      shortTask: 'help welcome students at the next lunch',
      friendLine: 'want to grab a table with me for Never Alone Lunch so nobody has to eat alone?',
      teacherLine: 'Could you help me find out who to talk to about setting up a Never Alone Lunch table at school?',
      thumb: {
        src: 'images/never-alone-food.webp',
        w: 977,
        h: 641,
        posClass: 'img-pos-food',
        alt: 'Mini golden leche flan tins and chocolate crinkles on a lunch table'
      }
    },
    'youth-spotlight': {
      id: 'youth-spotlight',
      name: 'Filipino/x Youth Spotlight',
      theme: 'theme-red',
      shortTask: 'help feature a student artist, creator, or entrepreneur',
      friendLine: 'want to team up with me to feature student artists or creators for Filipino/x Youth Spotlight?',
      teacherLine: 'Could you help connect me with our Filipino club rep so I can help with Filipino/x Youth Spotlight?',
      thumb: {
        src: 'images/spotlight-rock-band.webp',
        w: 977,
        h: 642,
        posClass: 'img-pos-rock',
        alt: 'Four female high school students playing guitars and drums live'
      }
    },
    'mano-po': {
      id: 'mano-po',
      name: 'Mano Po',
      theme: 'theme-coral',
      shortTask: 'listen to an elder’s story (with their permission before sharing)',
      friendLine: 'want to join me on Mano Po to honour elders and collect stories with their permission?',
      teacherLine: 'Could you help connect me with our Filipino club rep about starting Mano Po at our school?',
      thumb: {
        src: 'images/hero-halo-halo.webp',
        w: 989,
        h: 658,
        posClass: 'img-pos-halo',
        alt: 'Two Filipina high school students wearing a Philippine flag jacket and Raptors jersey'
      }
    },
    'connecting-back-home': {
      id: 'connecting-back-home',
      name: 'Connecting Back Home',
      theme: 'theme-navy',
      shortTask: 'help brainstorm a teacher-supported connection with students in the Philippines',
      friendLine: 'want to help brainstorm a teacher-supported school exchange for Connecting Back Home?',
      teacherLine: 'Could you help us explore a teacher-supported Connecting Back Home project with TCDSB’s Tara Na network?',
      thumb: {
        src: 'images/band-laughing.webp',
        w: 977,
        h: 644,
        posClass: 'img-pos-laughing',
        alt: 'Five energetic Filipino students on stage laughing and pointing'
      }
    }
  };

  /* ---------- SINGLE SOURCE OF TRUTH: 7 EXACT ROLE MATCHES ---------- */
  const ROLES = {
    content: {
      id: 'content',
      label: 'I like creating content',
      role: 'Media',
      projectId: 'youth-spotlight',
      task: 'Draft three interview questions for a student artist.',
      joinLine: 'Could I help draft three interview questions for a student artist?'
    },
    people: {
      id: 'people',
      label: 'I like meeting people',
      role: 'Welcome team',
      projectId: 'newcomers',
      task: 'Invite a new student to join your group at lunch.',
      joinLine: 'Could I help invite a new student to join our group at lunch?'
    },
    organizing: {
      id: 'organizing',
      label: 'I like organizing',
      role: 'Planning',
      projectId: 'never-alone-lunch',
      task: 'Ask a teacher about a lunch space and pick a date.',
      joinLine: 'Could I help ask a teacher about a lunch space and pick a date?'
    },
    performing: {
      id: 'performing',
      label: 'I like performing',
      role: 'Performer or host',
      projectId: 'youth-spotlight',
      task: 'Pitch a short performance with a friend.',
      joinLine: 'Could I pitch a short performance with a friend?'
    },
    listening: {
      id: 'listening',
      label: 'I like listening and helping',
      role: 'Story collector',
      projectId: 'mano-po',
      task: 'Ask an elder which story they would like to share.',
      joinLine: 'Could I ask an elder which story they would like to share (with permission first)?'
    },
    leading: {
      id: 'leading',
      label: 'I want to lead',
      role: 'School representative',
      projectId: 'connecting-back-home',
      task: 'Ask a teacher to help plan a school-to-school exchange.',
      joinLine: 'Could I help ask a teacher about planning a school-to-school exchange?'
    },
    figuring: {
      id: 'figuring',
      label: 'I’m still figuring it out',
      role: 'One-time helper',
      projectId: 'never-alone-lunch',
      task: 'Bring a friend and welcome someone to your table.',
      joinLine: 'Could I bring a friend and help welcome someone to the table for one lunch?'
    }
  };

  const GALLERY_PHOTOS = [
    {
      src: 'images/spotlight-rock-band.webp',
      w: 977,
      h: 642,
      posClass: 'img-pos-rock',
      alt: 'Four female high school students playing electric guitars, bass, and drums live in a school gymnasium',
      caption: 'Live student band! — Filipino Central (300+ registrations)'
    },
    {
      src: 'images/crowd-smiles.webp',
      w: 976,
      h: 651,
      posClass: 'img-pos-smiles',
      alt: 'Smiling high school students and community attendees seated together watching performances',
      caption: 'Friends across Toronto — Filipino Central'
    },
    {
      src: 'images/band-laughing.webp',
      w: 977,
      h: 644,
      posClass: 'img-pos-laughing',
      alt: 'Five energetic students on stage with guitar, vocals, keyboard, and drums laughing and pointing to the crowd',
      caption: 'Soundcheck energy — Student performers'
    },
    {
      src: 'images/crowd-wide.webp',
      w: 983,
      h: 653,
      posClass: 'img-pos-wide',
      alt: 'Wide view of high school students seated on the gymnasium floor watching a live performance',
      caption: 'Packed gym · 300+ registrations across Toronto'
    }
  ];

  const STOP_SIGNS = ['CONNECT', 'CREATE', 'SHARE', 'LEAD', 'CELEBRATE'];
  const STOP_PROGRESS = [0, 0.25, 0.5, 0.75, 1.0];
  const BEEP_LINES = ['BEEP BEEP!', 'TARA NA!', 'LUNCH CREW!'];
  const ALL_THEMES = ['theme-blue', 'theme-red', 'theme-gold', 'theme-coral', 'theme-navy'];

  /* ---------- IN-MEMORY STATE (cleared on refresh) ---------- */
  const state = {
    mode: 'role',
    roleId: 'figuring',
    projectId: 'never-alone-lunch',
    tone: 'rep',
    lastSurpriseId: null,
    activeStop: 0,
    beepIndex: 0,
    lightboxIndex: 0,
    hype: { fire: 0, hands: 0, sparkle: 0 }
  };

  let lastAnnouncedCopy = '';
  let lastLightboxTrigger = null;

  /* ---------- DOM REFERENCES ---------- */
  const headerProgressBar = document.getElementById('header-progress-bar');
  const mobileNav = document.querySelector('.mobile-nav');

  const heroJeepneyBtn = document.getElementById('hero-jeepney-btn');
  const jeepneyBubble = document.getElementById('jeepney-bubble');

  const roleButtons = Array.from(document.querySelectorAll('.role-tile[data-role]'));
  const roleResultCard = document.getElementById('role-result');
  const resultChoiceEcho = document.getElementById('result-choice-echo');
  const resultStarsSparkle = document.getElementById('result-stars-sparkle');
  const roleResultContent = document.getElementById('role-result-content');
  const roleAnnouncer = document.getElementById('role-announcer');

  const roadmapSection = document.getElementById('roadmap');
  const roadmapStage = document.getElementById('roadmap-stage');
  const routeGoldSvg = document.getElementById('route-svg-gold');
  const routeGoldPath = document.getElementById('route-track-gold');
  const routeJeepney = document.getElementById('route-jeepney');
  const jeepneySteerShell = document.getElementById('jeepney-steer-shell');
  const jeepneySignboard = document.getElementById('jeepney-signboard');
  const signReadout = document.getElementById('roadmap-sign-readout');
  const wheelRear = document.getElementById('wheel-rear');
  const wheelFront = document.getElementById('wheel-front');
  const roadmapStops = Array.from(document.querySelectorAll('.roadmap-stop'));
  const stopButtons = Array.from(document.querySelectorAll('[data-stop-btn]'));
  const roadmapAnnouncer = document.getElementById('roadmap-announcer');

  const surpriseBtn = document.getElementById('surprise-btn');
  const projectsAnnouncer = document.getElementById('projects-announcer');
  const projectCards = Array.from(document.querySelectorAll('.festival-pass[data-project]'));
  const useProjectBtns = Array.from(document.querySelectorAll('[data-use-project]'));

  const polaroidWall = document.getElementById('polaroid-wall');
  const shuffleWallBtn = document.getElementById('shuffle-wall-btn');
  const wallAnnouncer = document.getElementById('wall-announcer');
  const hypeBtns = Array.from(document.querySelectorAll('.hype-btn[data-hype]'));
  const hypeAnnouncer = document.getElementById('hype-announcer');

  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const joinContextBadge = document.getElementById('join-context-badge');
  const joinTextarea = document.getElementById('join-message');
  const resetJoinBtn = document.getElementById('reset-join-btn');
  const toneBtns = Array.from(document.querySelectorAll('.tone-pill[data-tone]'));
  const copyBtn = document.getElementById('copy-message-btn');
  const copyStatus = document.getElementById('copy-status');
  const confettiStage = document.getElementById('confetti-stage');

  /* ---------- MOBILE NAV AUTO-CLOSE ---------- */
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.open = false;
      });
    });
  }

  /* ---------- STAGGERED SCROLL REVEALS + 300+ COUNT-UP ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const countupEls = Array.from(document.querySelectorAll('[data-countup]'));
  if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
    const countObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          countObs.unobserve(el);
          const target = Number(el.dataset.countup) || 300;
          const duration = 700;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(target * eased)}+`;
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = `${target}+`;
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.3 }
    );
    countupEls.forEach((el) => countObs.observe(el));
  }

  /* ---------- HEADER SCROLL PROGRESS BAR ---------- */
  function updateHeaderProgress() {
    if (!headerProgressBar) return;
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100));
    headerProgressBar.style.width = `${pct.toFixed(1)}%`;
  }

  /* ---------- HERO JEEPNEY "BEEP BEEP!" + HEADLIGHT FLASH ---------- */
  let beepTimer = null;
  if (heroJeepneyBtn && jeepneyBubble) {
    heroJeepneyBtn.addEventListener('click', () => {
      const line = BEEP_LINES[state.beepIndex % BEEP_LINES.length];
      state.beepIndex += 1;

      jeepneyBubble.hidden = false;
      jeepneyBubble.textContent = line;
      jeepneyBubble.classList.remove('is-pop');
      heroJeepneyBtn.classList.remove('is-bouncing');
      void heroJeepneyBtn.offsetWidth;
      jeepneyBubble.classList.add('is-pop');
      heroJeepneyBtn.classList.add('is-bouncing');

      clearTimeout(beepTimer);
      beepTimer = setTimeout(() => {
        heroJeepneyBtn.classList.remove('is-bouncing');
      }, 480);
    });
  }

  /* ---------- HELPERS ---------- */
  function escapeText(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- JOIN MESSAGE COMPOSER (Single Source of Truth + 3 Tones) ---------- */
  function composeJoinMessage() {
    const tone = state.tone;

    if (state.mode === 'role' && state.roleId && ROLES[state.roleId]) {
      const r = ROLES[state.roleId];
      const p = PROJECTS[r.projectId];
      if (tone === 'friend') {
        return `Hey! I’m checking out Tara Na at school—specifically ${p.name} (${r.role.toLowerCase()}). Want to try this first step with me: “${r.task}”`;
      }
      if (tone === 'teacher') {
        return `Hi! I’m interested in helping with Tara Na – Filipino Leading Youth (${p.name}) as a ${r.role.toLowerCase()}. ${r.joinLine} Could you help connect me with our Filipino club rep or TCDSB’s Tara Na network?`;
      }
      return `Hi! I’d like to help with ${p.name} as a ${r.role.toLowerCase()}. ${r.joinLine} Who should I talk to?`;
    }

    if (state.mode === 'project' && state.projectId && PROJECTS[state.projectId]) {
      const p = PROJECTS[state.projectId];
      if (tone === 'friend') {
        return `Hey! ${p.friendLine.charAt(0).toUpperCase() + p.friendLine.slice(1)}`;
      }
      if (tone === 'teacher') {
        return `Hi! I’d like to help with ${p.name} through Tara Na – Filipino Leading Youth. ${p.teacherLine}`;
      }
      return `Hi! I’d like to help with ${p.name}. Could I ${p.shortTask}? Who should I talk to?`;
    }

    if (tone === 'friend') {
      return 'Hey! Have you heard about Tara Na – Filipino Leading Youth? Want to drop into a lunch or try a small school project together—no experience needed?';
    }
    if (tone === 'teacher') {
      return 'Hi! I heard about Tara Na – Filipino Leading Youth across TCDSB high schools and would love to get involved at our school. Could you help connect me with our Filipino club or the Tara Na network?';
    }
    return 'Hi! I heard about Tara Na – Filipino Leading Youth and I’d like to get involved at our school—even just starting with one lunch. Who should I talk to?';
  }

  function syncJoinUI() {
    if (joinTextarea) joinTextarea.value = composeJoinMessage();

    if (joinContextBadge && resetJoinBtn) {
      if (state.mode === 'role' && state.roleId) {
        const r = ROLES[state.roleId];
        const p = PROJECTS[r.projectId];
        joinContextBadge.textContent = `Tailored for: ${r.role} · ${p.name}`;
        resetJoinBtn.hidden = false;
      } else if (state.mode === 'project' && state.projectId) {
        const p = PROJECTS[state.projectId];
        joinContextBadge.textContent = `Tailored for: ${p.name}`;
        resetJoinBtn.hidden = false;
      } else {
        joinContextBadge.textContent = 'General message';
        resetJoinBtn.hidden = true;
      }
    }

    toneBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.tone === state.tone ? 'true' : 'false');
    });

    if (copyStatus) {
      copyStatus.textContent = '';
      copyStatus.className = 'copy-status';
    }
  }

  function highlightProjectCard(projectId, shouldOpen = false) {
    projectCards.forEach((card) => {
      const match = card.dataset.project === projectId;
      card.classList.toggle('is-highlighted', match);
      if (match && shouldOpen) {
        const det = card.querySelector('details');
        if (det) det.open = true;
      }
    });
  }

  /* ---------- SECTION 2: COLOR-SYNCED ROLE STUDIO ---------- */
  function wireRoleCardLinks(project) {
    const openProjLink = document.getElementById('btn-open-matched-project');
    if (openProjLink) {
      openProjLink.addEventListener('click', (e) => {
        e.preventDefault();
        highlightProjectCard(project.id, true);
        const target = document.getElementById(`project-${project.id}`);
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
          const summary = target.querySelector('summary');
          if (summary) summary.focus({ preventScroll: true });
        }
      });
    }

    const goJoinLink = document.getElementById('btn-go-join-matched');
    if (goJoinLink) {
      goJoinLink.addEventListener('click', (e) => {
        e.preventDefault();
        syncJoinUI();
        const joinSec = document.getElementById('join');
        if (joinSec) {
          joinSec.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
        }
        if (joinTextarea) joinTextarea.focus({ preventScroll: true });
      });
    }
  }

  function selectRole(roleId, announce = true) {
    const match = ROLES[roleId];
    if (!match) return;
    const project = PROJECTS[match.projectId];

    state.mode = 'role';
    state.roleId = roleId;
    state.projectId = match.projectId;

    roleButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.role === roleId ? 'true' : 'false');
    });

    // Color-sync recommendation card + spring pop + 3-star sparkle
    if (roleResultCard) {
      ALL_THEMES.forEach((t) => roleResultCard.classList.remove(t));
      roleResultCard.classList.add(project.theme);
      roleResultCard.classList.remove('is-popping');
      void roleResultCard.offsetWidth;
      roleResultCard.classList.add('is-popping');
    }

    if (resultChoiceEcho) resultChoiceEcho.textContent = match.label;
    if (resultStarsSparkle) {
      resultStarsSparkle.classList.remove('is-sparkling');
      void resultStarsSparkle.offsetWidth;
      resultStarsSparkle.classList.add('is-sparkling');
    }

    const projectNameHtml = project.id === 'mano-po'
      ? `<strong lang="tl">${escapeText(project.name)}</strong>`
      : `<strong>${escapeText(project.name)}</strong>`;

    roleResultContent.innerHTML = `
      <div class="result-body-split">
        <div class="result-text-col">
          <h3 class="result-role-title">${escapeText(match.role)}</h3>
          <p class="result-project-line">Matched project: ${projectNameHtml}</p>
          <div class="result-task-box">
            <span class="result-task-label">Your first doable task</span>
            <p class="result-task-text">${escapeText(match.task)}</p>
          </div>
        </div>
        <div class="result-thumb-wrap">
          <span class="tape tape-gold tape-mini" aria-hidden="true"></span>
          <img
            src="${escapeText(project.thumb.src)}"
            width="${project.thumb.w}"
            height="${project.thumb.h}"
            alt="${escapeText(project.thumb.alt)}"
            class="result-thumb-img ${escapeText(project.thumb.posClass)}"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <div class="result-actions">
        <a href="#project-${escapeText(project.id)}" class="btn btn-secondary" id="btn-open-matched-project">Open project details</a>
        <a href="#join" class="btn btn-primary" id="btn-go-join-matched">Go to Join in</a>
      </div>
    `;

    wireRoleCardLinks(project);
    highlightProjectCard(project.id, false);
    syncJoinUI();

    if (announce && roleAnnouncer) {
      roleAnnouncer.textContent = `Recommended role: ${match.role}. Matched project: ${project.name}. Starter task: ${match.task} Your join message below is updated.`;
    }
  }

  roleButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectRole(btn.dataset.role, true));
  });

  /* ---------- MANUAL PROJECT SELECTION (clears stale role task!) ---------- */
  function selectManualProject(projectId, shouldScrollToJoin = false) {
    const project = PROJECTS[projectId];
    if (!project) return;

    state.mode = 'project';
    state.roleId = null;
    state.projectId = projectId;

    roleButtons.forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
    highlightProjectCard(projectId, true);
    syncJoinUI();

    if (shouldScrollToJoin) {
      const joinSec = document.getElementById('join');
      if (joinSec) {
        joinSec.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
      }
      if (joinTextarea) joinTextarea.focus({ preventScroll: true });
    }
  }

  useProjectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectManualProject(btn.dataset.useProject, true);
      const p = PROJECTS[btn.dataset.useProject];
      if (projectsAnnouncer && p) {
        projectsAnnouncer.textContent = `Join message updated for ${p.name}.`;
      }
    });
  });

  /* ---------- SURPRISE ME: SPOTLIGHT CASCADE (no consecutive repeats) ---------- */
  let rolling = false;
  if (surpriseBtn) {
    const projectKeys = Object.keys(PROJECTS);
    surpriseBtn.addEventListener('click', () => {
      if (rolling) return;
      const exclude = state.lastSurpriseId || state.projectId;
      const pool = projectKeys.filter((k) => k !== exclude);
      const finalId = pool[Math.floor(Math.random() * pool.length)] || projectKeys[0];
      state.lastSurpriseId = finalId;

      function landOnFinal() {
        rolling = false;
        projectCards.forEach((c) => c.classList.remove('is-rolling-flash'));
        selectManualProject(finalId, false);
        const picked = PROJECTS[finalId];
        const card = document.getElementById(`project-${finalId}`);
        if (card) {
          card.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
          const summary = card.querySelector('summary');
          if (summary) summary.focus({ preventScroll: true });
        }
        if (projectsAnnouncer && picked) {
          projectsAnnouncer.textContent = `Surprise project pick: ${picked.name}. Your join message is updated to match.`;
        }
      }

      if (prefersReducedMotion.matches) {
        landOnFinal();
        return;
      }

      rolling = true;
      const flashIds = projectKeys.filter((k) => k !== finalId).slice(0, 3);
      let step = 0;
      const tick = () => {
        projectCards.forEach((c) => c.classList.remove('is-rolling-flash'));
        if (step < flashIds.length) {
          const el = document.getElementById(`project-${flashIds[step]}`);
          if (el) el.classList.add('is-rolling-flash');
          step += 1;
          setTimeout(tick, 115);
        } else {
          landOnFinal();
        }
      };
      tick();
    });
  }

  /* ---------- SECTION 3: SINGLE S-CURVE JEEPNEY WITH CURVE STEERING ---------- */
  let pathLength = 0;
  let routeTicking = false;
  let routeInView = true;
  let rollStopTimer = null;

  function setStopActive(index, announce = false) {
    state.activeStop = index;
    const sign = STOP_SIGNS[index] || 'CONNECT';

    if (jeepneySignboard) jeepneySignboard.textContent = sign;
    if (signReadout) signReadout.textContent = sign;
    if (roadmapSection) roadmapSection.classList.toggle('is-finale', index === 4);

    roadmapStops.forEach((li, i) => {
      li.classList.toggle('is-current', i === index);
      const btn = li.querySelector('[data-stop-btn]');
      if (btn) btn.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });

    if (announce && roadmapAnnouncer && roadmapStops[index]) {
      const month = roadmapStops[index].querySelector('.stop-month')?.textContent || '';
      const name = roadmapStops[index].querySelector('.stop-name')?.textContent || '';
      roadmapAnnouncer.textContent = `Jeepney at ${month}: ${name}.`;
    }
  }

  function positionJeepney(progress) {
    if (!routeGoldPath || !routeJeepney || pathLength === 0) return 0;
    const dist = progress * pathLength;
    const pt = routeGoldPath.getPointAtLength(dist);
    const xPct = (pt.x / 180) * 100;
    const yPct = (pt.y / 760) * 100;
    routeJeepney.style.left = `${xPct.toFixed(2)}%`;
    routeJeepney.style.top = `${yPct.toFixed(2)}%`;

    if (!prefersReducedMotion.matches) {
      // Compute subtle horizontal curve lean so Jeepney steers gently with the S-curve
      const ptPrev = routeGoldPath.getPointAtLength(Math.max(0, dist - 14));
      const ptNext = routeGoldPath.getPointAtLength(Math.min(pathLength, dist + 14));
      const dx = ptNext.x - ptPrev.x;
      const leanDeg = Math.max(-7, Math.min(7, dx * 0.25));
      if (jeepneySteerShell) {
        jeepneySteerShell.style.transform = `rotate(${leanDeg.toFixed(1)}deg)`;
      }

      const deg = (progress * 1140).toFixed(1);
      if (wheelRear) wheelRear.setAttribute('transform', `translate(38, 69) rotate(${deg})`);
      if (wheelFront) wheelFront.setAttribute('transform', `translate(112, 69) rotate(${deg})`);
    } else if (jeepneySteerShell) {
      jeepneySteerShell.style.transform = 'rotate(0deg)';
    }

    return yPct;
  }

  function applyRouteProgress(progress, isScrollDrive = false) {
    if (!routeGoldPath || !routeJeepney || pathLength === 0) return;
    const clamped = Math.max(0, Math.min(1, progress));

    if (prefersReducedMotion.matches) {
      if (routeGoldSvg) routeGoldSvg.style.clipPath = 'inset(0 0 0% 0)';
      positionJeepney(STOP_PROGRESS[state.activeStop]);
      return;
    }

    const yPct = positionJeepney(clamped);
    if (routeGoldSvg && typeof yPct === 'number') {
      const bottomClip = Math.max(0, 100 - yPct);
      routeGoldSvg.style.clipPath = `inset(0 0 ${bottomClip.toFixed(2)}% 0)`;
    }

    if (isScrollDrive && routeJeepney) {
      routeJeepney.classList.add('is-rolling');
      clearTimeout(rollStopTimer);
      rollStopTimer = setTimeout(() => {
        routeJeepney.classList.remove('is-rolling');
      }, 180);
    }

    let nearest = 0;
    let minDiff = Infinity;
    STOP_PROGRESS.forEach((p, idx) => {
      const d = Math.abs(clamped - p);
      if (d < minDiff) {
        minDiff = d;
        nearest = idx;
      }
    });
    setStopActive(nearest, false);
  }

  function computeScrollProgress() {
    if (!roadmapStage) return 0;
    const rect = roadmapStage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const start = vh * 0.72;
    const end = vh * 0.28;
    const total = Math.max(1, rect.height - (start - end));
    return Math.max(0, Math.min(1, (start - rect.top) / (total + 160)));
  }

  function onScrollFrame() {
    routeTicking = false;
    updateHeaderProgress();
    if (!routeInView || prefersReducedMotion.matches) return;
    applyRouteProgress(computeScrollProgress(), true);
  }

  if (routeGoldPath && typeof routeGoldPath.getTotalLength === 'function') {
    pathLength = routeGoldPath.getTotalLength();

    stopButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.stopBtn);
        setStopActive(idx, true);
        if (prefersReducedMotion.matches) {
          applyRouteProgress(STOP_PROGRESS[idx], false);
        } else {
          const yPct = positionJeepney(STOP_PROGRESS[idx]);
          if (routeGoldSvg && typeof yPct === 'number') {
            const bottomClip = Math.max(0, 100 - yPct);
            routeGoldSvg.style.clipPath = `inset(0 0 ${bottomClip.toFixed(2)}% 0)`;
          }
        }
      });
    });

    if ('IntersectionObserver' in window && roadmapStage) {
      const obs = new IntersectionObserver(
        (entries) => {
          routeInView = entries.some((e) => e.isIntersecting);
          if (routeInView) applyRouteProgress(computeScrollProgress(), false);
        },
        { rootMargin: '120px 0px' }
      );
      obs.observe(roadmapStage);
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!routeTicking) {
          routeTicking = true;
          requestAnimationFrame(onScrollFrame);
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', () => {
      updateHeaderProgress();
      applyRouteProgress(prefersReducedMotion.matches ? 1 : computeScrollProgress(), false);
    });

    prefersReducedMotion.addEventListener('change', () => {
      applyRouteProgress(prefersReducedMotion.matches ? 1 : computeScrollProgress(), false);
    });

    applyRouteProgress(prefersReducedMotion.matches ? 1 : computeScrollProgress(), false);
  } else {
    window.addEventListener('scroll', updateHeaderProgress, { passive: true });
  }

  /* ---------- SECTION 5: FANNED POLAROID SHUFFLE, LIGHTBOX & HYPE SPARKS ---------- */
  function renderLightboxPhoto(index) {
    const total = GALLERY_PHOTOS.length;
    const safeIdx = ((index % total) + total) % total;
    state.lightboxIndex = safeIdx;
    const p = GALLERY_PHOTOS[safeIdx];
    if (lightboxImg) {
      lightboxImg.src = p.src;
      lightboxImg.width = p.w;
      lightboxImg.height = p.h;
      lightboxImg.alt = p.alt;
      lightboxImg.className = p.posClass;
    }
    if (lightboxCaption) lightboxCaption.textContent = p.caption;
    if (lightboxCounter) lightboxCounter.textContent = `Photo ${safeIdx + 1} of ${total}`;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox || typeof lightbox.showModal !== 'function') return;
    lastLightboxTrigger = triggerEl || document.activeElement;
    renderLightboxPhoto(index);
    lightbox.showModal();
    if (lightboxClose) lightboxClose.focus();
  }

  if (polaroidWall) {
    polaroidWall.addEventListener('click', (e) => {
      const card = e.target.closest('.polaroid-card[data-photo-index]');
      if (!card) return;
      openLightbox(Number(card.dataset.photoIndex), card);
    });
  }

  if (lightbox) {
    if (lightboxClose) lightboxClose.addEventListener('click', () => lightbox.close());
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxPhoto(state.lightboxIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxPhoto(state.lightboxIndex + 1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderLightboxPhoto(state.lightboxIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderLightboxPhoto(state.lightboxIndex + 1);
      }
    });
    lightbox.addEventListener('close', () => {
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
        lastLightboxTrigger.focus({ preventScroll: true });
      }
    });
  }

  if (shuffleWallBtn && polaroidWall) {
    const fans = ['fan-1', 'fan-2', 'fan-3', 'fan-4'];
    shuffleWallBtn.addEventListener('click', () => {
      const cards = Array.from(polaroidWall.querySelectorAll('.polaroid-card'));
      if (cards.length < 2) return;
      const first = cards.shift();
      cards.push(first);
      cards.forEach((c, i) => {
        fans.forEach((f) => c.classList.remove(f));
        c.classList.add(fans[i % fans.length]);
        c.classList.remove('is-dealing');
        void c.offsetWidth;
        c.classList.add('is-dealing');
        polaroidWall.appendChild(c);
      });
      if (wallAnnouncer) wallAnnouncer.textContent = 'Shuffled the highlights Polaroid wall.';
    });
  }

  hypeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.hype;
      if (!(key in state.hype)) return;
      state.hype[key] += 1;
      const countEl = btn.querySelector(`[data-hype-count="${key}"]`);
      if (countEl) countEl.textContent = String(state.hype[key]);

      btn.classList.remove('is-popping');
      void btn.offsetWidth;
      btn.classList.add('is-popping');

      // Spawn floating mini pop-up emoji spark (when motion allowed)
      if (!prefersReducedMotion.matches && btn.dataset.emoji) {
        const spark = document.createElement('span');
        spark.className = 'floating-spark';
        spark.setAttribute('aria-hidden', 'true');
        spark.textContent = btn.dataset.emoji;
        spark.style.setProperty('--sx', `${Math.round((Math.random() - 0.5) * 34)}px`);
        btn.appendChild(spark);
        setTimeout(() => spark.remove(), 750);
      }

      if (hypeAnnouncer) {
        const label = btn.querySelector('.hype-label')?.textContent || key;
        hypeAnnouncer.textContent = `${label} stickers: ${state.hype[key]}.`;
      }
    });
  });

  /* ---------- SECTION 6B: TONE SWITCHER + JOYFUL SUCCESS-ONLY CONFETTI ---------- */
  toneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tone = btn.dataset.tone;
      syncJoinUI();
    });
  });

  if (resetJoinBtn) {
    resetJoinBtn.addEventListener('click', () => {
      state.mode = 'general';
      state.roleId = null;
      state.projectId = null;
      roleButtons.forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
      highlightProjectCard(null, false);
      syncJoinUI();
      if (joinTextarea) joinTextarea.focus({ preventScroll: true });
    });
  }

  function launchConfetti() {
    if (!confettiStage || prefersReducedMotion.matches) return;
    confettiStage.innerHTML = '';
    const colors = ['#0038A8', '#CE1126', '#FCD116', '#081638', '#FFFFFF'];
    const count = 32;
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 75 + Math.random() * 130;
      piece.style.left = '24%';
      piece.style.bottom = '58px';
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.border = colors[i % colors.length] === '#FFFFFF' ? '1.5px solid #081638' : 'none';
      piece.style.setProperty('--tx', `${(Math.cos(angle) * dist).toFixed(0)}px`);
      piece.style.setProperty('--ty', `${(Math.sin(angle) * dist - 70).toFixed(0)}px`);
      piece.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 600)}deg`);
      confettiStage.appendChild(piece);
    }
    setTimeout(() => {
      if (confettiStage) confettiStage.innerHTML = '';
    }, 1050);
  }

  function announceCopy(message, isSuccess) {
    if (!copyStatus) return;
    let msg = message;
    if (msg === lastAnnouncedCopy) msg += '\u00A0';
    lastAnnouncedCopy = msg;
    copyStatus.textContent = '';
    copyStatus.className = `copy-status ${isSuccess ? 'is-success' : 'is-error'}`;
    requestAnimationFrame(() => {
      copyStatus.textContent = msg;
    });
  }

  if (copyBtn && joinTextarea) {
    copyBtn.addEventListener('click', async () => {
      const text = joinTextarea.value.trim();
      if (!text) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          announceCopy('Copied! Go send it!', true);
          launchConfetti();
          return;
        } catch {
          // Honest fallback — zero confetti on failure
        }
      }

      joinTextarea.focus({ preventScroll: true });
      joinTextarea.select();
      announceCopy('Could not copy automatically—select the text above or show it on your screen.', false);
    });
  }

  /* ---------- INIT ---------- */
  wireRoleCardLinks(PROJECTS['never-alone-lunch']);
  syncJoinUI();
  updateHeaderProgress();
})();
