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

  /* ---------- GOOGLE FORM PRE-FILL CONFIG (verified vs scripts/create-tara-na-form.gs) ---------- */
  const FORM_CONFIG = {
    baseUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdl0Vq2Zc60rJVLegUBwUenpOoGolsBFTiqgghYgF4BqR9ZdA/viewform',
    schoolEntryId: 'entry.1231994968',
    helpEntryId: 'entry.279303305',
    otherValue: '__other__'
  };

  // Exact Q4 checkbox choice strings from scripts/create-tara-na-form.gs
  const HELP_LANES = [
    'Spread the word at my school (announcements, posters, inviting friends)',
    'Connect with other schools (message other Filipino clubs and share updates)',
    'Make cool stuff (design flyers, take photos, film videos, or make posts)',
    'Help run things (plan hangouts, bring supplies, set up tables, or event-day help)',
    'Music, food, and performing (perform, host/MC, or plan games and food booths)',
    'Welcome new people (say hi to new students and make sure no one sits alone)',
    'Not sure yet! (just put me where you need help)'
  ];
  const HELP_LANE_SET = new Set(HELP_LANES);

  /* ---------- SINGLE SOURCE OF TRUTH: PROJECTS ---------- */
  const PROJECTS = {
    'newcomers': {
      id: 'newcomers',
      name: 'Meet Filipino/x Newcomers',
      theme: 'theme-blue',
      helpLane: 'Welcome new people (say hi to new students and make sure no one sits alone)',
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
      helpLane: 'Help run things (plan hangouts, bring supplies, set up tables, or event-day help)',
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
      helpLane: 'Make cool stuff (design flyers, take photos, film videos, or make posts)',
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
      helpLane: 'Spread the word at my school (announcements, posters, inviting friends)',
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
      helpLane: 'Connect with other schools (message other Filipino clubs and share updates)',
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
      helpLane: 'Make cool stuff (design flyers, take photos, film videos, or make posts)',
      task: 'Draft three interview questions for a student artist.',
      joinLine: 'Could I help draft three interview questions for a student artist?'
    },
    people: {
      id: 'people',
      label: 'I like meeting people',
      role: 'Welcome team',
      projectId: 'newcomers',
      helpLane: 'Welcome new people (say hi to new students and make sure no one sits alone)',
      task: 'Invite a new student to join your group at lunch.',
      joinLine: 'Could I help invite a new student to join our group at lunch?'
    },
    organizing: {
      id: 'organizing',
      label: 'I like organizing',
      role: 'Planning',
      projectId: 'never-alone-lunch',
      helpLane: 'Help run things (plan hangouts, bring supplies, set up tables, or event-day help)',
      task: 'Ask a teacher about a lunch space and pick a date.',
      joinLine: 'Could I help ask a teacher about a lunch space and pick a date?'
    },
    performing: {
      id: 'performing',
      label: 'I like performing',
      role: 'Performer or host',
      projectId: 'youth-spotlight',
      helpLane: 'Music, food, and performing (perform, host/MC, or plan games and food booths)',
      task: 'Pitch a short performance with a friend.',
      joinLine: 'Could I pitch a short performance with a friend?'
    },
    listening: {
      id: 'listening',
      label: 'I like listening and helping',
      role: 'Story collector',
      projectId: 'mano-po',
      helpLane: 'Welcome new people (say hi to new students and make sure no one sits alone)',
      task: 'Ask an elder which story they would like to share.',
      joinLine: 'Could I ask an elder which story they would like to share (with permission first)?'
    },
    leading: {
      id: 'leading',
      label: 'I want to lead',
      role: 'School representative',
      projectId: 'connecting-back-home',
      helpLane: 'Connect with other schools (message other Filipino clubs and share updates)',
      task: 'Ask a teacher to help plan a school-to-school exchange.',
      joinLine: 'Could I help ask a teacher about planning a school-to-school exchange?'
    },
    figuring: {
      id: 'figuring',
      label: 'I’m still figuring it out',
      role: 'One-time helper',
      projectId: 'never-alone-lunch',
      helpLane: 'Not sure yet! (just put me where you need help)',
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
    hype: { fire: 0, hands: 0, sparkle: 0 },
    levelFilter: 'all',
    selectedSchool: '',
    selectedHelp: ''
  };

  let lastAnnouncedCopy = '';
  let lastAnnouncedLinkCopy = '';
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
  const routeRail = document.getElementById('route-rail');
  const routeGoldSvg = document.getElementById('route-svg-gold');
  const routeGoldPath = document.getElementById('route-track-gold');
  const routeJeepney = document.getElementById('route-jeepney');
  const jeepneySteerShell = document.getElementById('jeepney-steer-shell');
  const jeepneySignboard = document.getElementById('jeepney-signboard');
  const signReadout = document.getElementById('roadmap-sign-readout');
  const wheelRear = document.getElementById('wheel-rear');
  const wheelFront = document.getElementById('wheel-front');
  const roadmapStops = Array.from(document.querySelectorAll('.roadmap-stop'));
  const roadmapMarkers = Array.from(document.querySelectorAll('.roadmap-marker'));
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

  // All-TCDSB Auto-Fill Sign-Up Launcher DOM references
  const launcherSchoolCount = document.getElementById('launcher-school-count');
  const levelFilterBtns = Array.from(document.querySelectorAll('.filter-pill[data-level-filter]'));
  const schoolComboboxWrap = document.getElementById('school-combobox-wrap');
  const schoolSearchInput = document.getElementById('school-search-input');
  const schoolSearchClear = document.getElementById('school-search-clear');
  const schoolSearchPopup = document.getElementById('school-search-popup');
  const schoolMatchMeta = document.getElementById('school-match-meta');
  const schoolSearchListbox = document.getElementById('school-search-listbox');
  const schoolNoMatch = document.getElementById('school-no-match');
  const schoolFallbackLink = document.getElementById('school-fallback-link');
  const schoolSearchAnnouncer = document.getElementById('school-search-announcer');
  const schoolSelect = document.getElementById('school-select');
  const schoolOptgroupSecondary = document.getElementById('school-optgroup-secondary');
  const schoolOptgroupElementary = document.getElementById('school-optgroup-elementary');
  const helpLaneSelect = document.getElementById('help-lane-select');
  const laneHelperBadge = document.getElementById('lane-helper-badge');
  const laneHelperText = document.getElementById('lane-helper-text');
  const launcherStatusChip = document.getElementById('launcher-status-chip');
  const launcherUrlPreview = document.getElementById('launcher-url-preview');
  const launchFormBtn = document.getElementById('launch-form-btn');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const copyLinkStatus = document.getElementById('copy-link-status');
  const launcherConfettiStage = document.getElementById('launcher-confetti-stage');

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
        if (schoolSearchInput) schoolSearchInput.focus({ preventScroll: true });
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
    if (match.helpLane && HELP_LANE_SET.has(match.helpLane)) {
      syncHelpLane(match.helpLane);
    }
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
    if (project.helpLane && HELP_LANE_SET.has(project.helpLane)) {
      syncHelpLane(project.helpLane);
    }
    syncJoinUI();

    if (shouldScrollToJoin) {
      const joinSec = document.getElementById('join');
      if (joinSec) {
        joinSec.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
      }
      if (schoolSearchInput) schoolSearchInput.focus({ preventScroll: true });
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

    roadmapMarkers.forEach((m, i) => {
      m.classList.toggle('is-current', i === index);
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
    const xRatio = pt.x / 180;
    const yRatio = pt.y / 760;
    const railW = routeRail ? routeRail.clientWidth : 180;
    const railH = routeRail ? routeRail.clientHeight : 760;
    const xPx = xRatio * railW;
    const yPx = yRatio * railH;
    routeJeepney.style.transform = `translate3d(${xPx.toFixed(1)}px, ${yPx.toFixed(1)}px, 0) translate(-50%, -50%)`;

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

    return yRatio * 100;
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

  function launchConfetti(targetStage = confettiStage) {
    if (!targetStage || prefersReducedMotion.matches) return;
    targetStage.innerHTML = '';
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
      targetStage.appendChild(piece);
    }
    setTimeout(() => {
      if (targetStage) targetStage.innerHTML = '';
    }, 1050);
  }

  /* =========================================================
     ALL-TCDSB AUTO-FILL SIGN-UP LAUNCHER
     ========================================================= */
  const RAW_SCHOOLS = Array.isArray(window.TCDSB_SCHOOLS) ? window.TCDSB_SCHOOLS : [];

  function normalizeSchoolText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’`]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .replace(/\bsaints\b/g, 'sts')
      .replace(/\bsaint\b/g, 'st')
      .replace(/\bmonsignor\b/g, 'msgr')
      .replace(/\bfather\b/g, 'fr')
      .replace(/\bour lady\b/g, 'ol')
      .replace(/\bii\b/g, '2')
      .replace(/\bvi\b/g, '6')
      .replace(/\bxxiii\b/g, '23')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const INDEXED_SCHOOLS = RAW_SCHOOLS.map((s, idx) => {
    const normName = normalizeSchoolText(s.name);
    const normAliases = (Array.isArray(s.aliases) ? s.aliases : [])
      .map(normalizeSchoolText)
      .filter(Boolean);
    return {
      idx,
      name: s.name,
      level: s.level,
      aliases: Array.isArray(s.aliases) ? s.aliases : [],
      normName,
      normWords: normName.split(' '),
      normAliases
    };
  });

  function schoolMatchesLevelFilter(school, filter) {
    if (filter === 'Secondary') {
      return school.level === 'Secondary' || school.level === 'Combined';
    }
    if (filter === 'Elementary') {
      return school.level === 'Elementary' || school.level === 'Combined';
    }
    return true;
  }

  function scoreSchoolMatch(school, normQuery, queryWords) {
    if (!normQuery) return 0;
    const levelBonus = school.level === 'Secondary' ? 80 : (school.level === 'Combined' ? 70 : 0);

    // 1. Exact official name match
    if (school.normName === normQuery) return 1400 + levelBonus;

    // 2. Exact alias match (e.g. "jp2", "pope", "mpj", "soc")
    if (school.normAliases.some((a) => a === normQuery)) {
      return 1250 + levelBonus;
    }

    // 3. Name prefix match (e.g. "st", "st john paul", "st mary", "cardinal leger")
    if (school.normName.startsWith(normQuery)) {
      // For short queries like "st" or "st.", Secondary/Combined schools rank clearly ahead
      if (normQuery.length <= 3) {
        return 1020 + levelBonus * 2;
      }
      return 1120 + levelBonus;
    }

    // 4. Alias prefix match (e.g. "john paul", "percy", "mother teresa")
    if (school.normAliases.some((a) => a.startsWith(normQuery))) {
      return 940 + levelBonus;
    }

    // 5. Any word in name starts with query (e.g. "mcluhan", "libermann", "romero")
    if (queryWords.length === 1 && school.normWords.some((w) => w.startsWith(normQuery))) {
      return 840 + levelBonus;
    }

    // 6. All query words match name or any alias (order-flexible)
    const haystack = `${school.normName} ${school.normAliases.join(' ')}`;
    const allWordsPresent = queryWords.every((w) => haystack.includes(w));
    if (allWordsPresent) {
      const allWordPrefix = queryWords.every((w) =>
        school.normWords.some((nw) => nw.startsWith(w)) ||
        school.normAliases.some((a) => a.split(' ').some((aw) => aw.startsWith(w)))
      );
      return (allWordPrefix ? 760 : 620) + levelBonus;
    }

    return 0;
  }

  function searchSchools(rawQuery, filter) {
    const normQuery = normalizeSchoolText(rawQuery);
    if (!normQuery) return [];
    const queryWords = normQuery.split(' ').filter(Boolean);
    const scored = [];
    for (let i = 0; i < INDEXED_SCHOOLS.length; i++) {
      const school = INDEXED_SCHOOLS[i];
      if (!schoolMatchesLevelFilter(school, filter)) continue;
      const score = scoreSchoolMatch(school, normQuery, queryWords);
      if (score > 0) {
        scored.push({ school, score });
      }
    }
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.school.name.localeCompare(b.school.name, 'en', { sensitivity: 'base' });
    });
    return scored.map((item) => item.school);
  }

  function buildPrefilledFormUrl(schoolValue, helpValue) {
    const params = [];
    const cleanSchool = (schoolValue || '').trim();
    const cleanHelp = (helpValue || '').trim();

    // CRITICAL: Omit schoolEntryId completely when empty or "__other__"
    if (cleanSchool && cleanSchool !== FORM_CONFIG.otherValue) {
      params.push(`${FORM_CONFIG.schoolEntryId}=${encodeURIComponent(cleanSchool)}`);
    }
    if (cleanHelp && HELP_LANE_SET.has(cleanHelp)) {
      params.push(`${FORM_CONFIG.helpEntryId}=${encodeURIComponent(cleanHelp)}`);
    }

    if (params.length === 0) {
      return FORM_CONFIG.baseUrl;
    }
    return `${FORM_CONFIG.baseUrl}?usp=pp_url&${params.join('&')}`;
  }

  function getLevelBadgeMeta(level) {
    if (level === 'Secondary') return { label: 'High School', cls: 'badge-secondary' };
    if (level === 'Combined') return { label: 'Elem + High', cls: 'badge-combined' };
    return { label: 'Elementary', cls: 'badge-elementary' };
  }

  function populateSchoolDropdown() {
    if (!schoolSelect || !schoolOptgroupSecondary || !schoolOptgroupElementary) return;

    const currentVal = state.selectedSchool;
    schoolOptgroupSecondary.innerHTML = '';
    schoolOptgroupElementary.innerHTML = '';

    const secondaryList = [];
    const elementaryList = [];

    INDEXED_SCHOOLS.forEach((s) => {
      if (s.level === 'Secondary' || s.level === 'Combined') {
        if (state.levelFilter === 'all' || state.levelFilter === 'Secondary') {
          secondaryList.push(s);
        } else if (state.levelFilter === 'Elementary' && s.level === 'Combined') {
          elementaryList.push(s);
        }
      } else if (s.level === 'Elementary') {
        if (state.levelFilter === 'all' || state.levelFilter === 'Elementary') {
          elementaryList.push(s);
        }
      }
    });

    secondaryList.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
    elementaryList.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

    secondaryList.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.name;
      opt.textContent = s.level === 'Combined' ? `${s.name} (Elem + High)` : s.name;
      schoolOptgroupSecondary.appendChild(opt);
    });

    elementaryList.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.name;
      opt.textContent = s.level === 'Combined' ? `${s.name} (Elem + High)` : s.name;
      schoolOptgroupElementary.appendChild(opt);
    });

    schoolOptgroupSecondary.hidden = secondaryList.length === 0;
    schoolOptgroupElementary.hidden = elementaryList.length === 0;

    // Preserve currently selected school even if filter changed
    const hasMatch = Array.from(schoolSelect.options).some((o) => o.value === currentVal);
    if (currentVal && !hasMatch && currentVal !== FORM_CONFIG.otherValue) {
      const found = INDEXED_SCHOOLS.find((s) => s.name === currentVal);
      if (found) {
        const opt = document.createElement('option');
        opt.value = found.name;
        opt.textContent = found.name;
        const targetGroup = found.level === 'Elementary' ? schoolOptgroupElementary : schoolOptgroupSecondary;
        targetGroup.hidden = false;
        targetGroup.appendChild(opt);
      }
    }
    schoolSelect.value = currentVal;
  }

  function syncHelpLane(helpLaneValue) {
    const valid = helpLaneValue && HELP_LANE_SET.has(helpLaneValue) ? helpLaneValue : '';
    state.selectedHelp = valid;
    if (helpLaneSelect) {
      helpLaneSelect.value = valid;
    }
    syncLauncherUI();
  }

  function syncLauncherUI() {
    const finalUrl = buildPrefilledFormUrl(state.selectedSchool, state.selectedHelp);
    const otherFallbackUrl = buildPrefilledFormUrl(FORM_CONFIG.otherValue, state.selectedHelp);

    if (launcherUrlPreview) launcherUrlPreview.textContent = finalUrl;
    if (launchFormBtn) launchFormBtn.href = finalUrl;
    if (schoolFallbackLink) schoolFallbackLink.href = otherFallbackUrl;

    if (launcherStatusChip) {
      if (state.selectedSchool === FORM_CONFIG.otherValue) {
        launcherStatusChip.textContent = 'Ready — you’ll type your school on the form';
        launcherStatusChip.className = 'launcher-status-chip is-ready';
      } else if (state.selectedSchool) {
        const shortName = state.selectedSchool
          .replace(/\s+Catholic\s+(Secondary|High|Elementary)\s+School$/i, '')
          .replace(/\s+Catholic\s+School$/i, '')
          .replace(/\s+Catholic\s+Academy$/i, '');
        launcherStatusChip.textContent = `Auto-fills ${shortName}`;
        launcherStatusChip.className = 'launcher-status-chip is-ready';
      } else if (state.selectedHelp) {
        launcherStatusChip.textContent = 'Pre-filled sign-up link ready';
        launcherStatusChip.className = 'launcher-status-chip is-ready';
      } else {
        launcherStatusChip.textContent = 'Pre-filled sign-up link ready';
        launcherStatusChip.className = 'launcher-status-chip';
      }
    }

    if (laneHelperBadge && laneHelperText) {
      if (state.selectedHelp) {
        const shortLane = state.selectedHelp.split('(')[0].trim();
        laneHelperBadge.textContent = `Matched Lane: ${shortLane}`;
        laneHelperText.textContent =
          'Your help lane will be pre-checked on the form—no experience needed. Pick your school and tap the yellow button to finish in under 1 minute.';
      } else {
        laneHelperBadge.textContent = 'Quick 1-Minute Sign-Up';
        laneHelperText.textContent =
          'No experience needed. Pick your school and tap the yellow button to finish in under 1 minute.';
      }
    }

    if (schoolSearchClear && schoolSearchInput) {
      const hasContent = Boolean(schoolSearchInput.value.trim() || state.selectedSchool);
      schoolSearchClear.hidden = !hasContent;
    }

    if (copyLinkStatus) {
      copyLinkStatus.textContent = '';
      copyLinkStatus.className = 'copy-status copy-status-dark';
    }
  }

  // Combobox pop-up state
  const MAX_POPUP_ITEMS = 16;
  let currentMatches = [];
  let activeOptionIndex = -1;
  let announceSearchTimer = null;

  function closeSchoolPopup() {
    if (schoolSearchPopup) schoolSearchPopup.hidden = true;
    if (schoolSearchInput) {
      schoolSearchInput.setAttribute('aria-expanded', 'false');
      schoolSearchInput.setAttribute('aria-activedescendant', '');
    }
    activeOptionIndex = -1;
  }

  function setActiveOption(newIndex) {
    if (!schoolSearchListbox) return;
    const options = Array.from(schoolSearchListbox.querySelectorAll('.school-option'));
    if (options.length === 0) {
      activeOptionIndex = -1;
      if (schoolSearchInput) schoolSearchInput.setAttribute('aria-activedescendant', '');
      return;
    }
    const clamped = ((newIndex % options.length) + options.length) % options.length;
    activeOptionIndex = clamped;
    options.forEach((opt, i) => {
      opt.classList.toggle('is-active', i === clamped);
    });
    const activeEl = options[clamped];
    if (activeEl) {
      if (schoolSearchInput) schoolSearchInput.setAttribute('aria-activedescendant', activeEl.id);
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }

  function selectSchoolFromPicker(schoolName) {
    state.selectedSchool = schoolName;
    if (schoolSearchInput) {
      schoolSearchInput.value = schoolName === FORM_CONFIG.otherValue ? '' : schoolName;
    }
    populateSchoolDropdown();
    if (schoolSelect) schoolSelect.value = schoolName;
    closeSchoolPopup();
    syncLauncherUI();
  }

  function renderSchoolPopup(rawQuery) {
    if (!schoolSearchPopup || !schoolSearchListbox || !schoolMatchMeta || !schoolNoMatch || !schoolSearchInput) return;

    const trimmed = (rawQuery || '').trim();
    if (!trimmed) {
      currentMatches = [];
      schoolSearchListbox.innerHTML = '';
      closeSchoolPopup();
      return;
    }

    const matches = searchSchools(trimmed, state.levelFilter);
    currentMatches = matches.slice(0, MAX_POPUP_ITEMS);
    activeOptionIndex = -1;
    schoolSearchInput.setAttribute('aria-activedescendant', '');
    schoolSearchListbox.innerHTML = '';

    if (matches.length === 0) {
      schoolMatchMeta.textContent = `0 TCDSB matches for “${trimmed}”`;
      schoolSearchListbox.hidden = true;
      schoolNoMatch.hidden = false;
      syncLauncherUI();
    } else {
      schoolSearchListbox.hidden = false;
      schoolNoMatch.hidden = true;
      schoolMatchMeta.textContent = matches.length > MAX_POPUP_ITEMS
        ? `Showing ${MAX_POPUP_ITEMS} of ${matches.length} matches — keep typing to narrow`
        : `${matches.length} matching TCDSB ${matches.length === 1 ? 'school' : 'schools'}`;

      const frag = document.createDocumentFragment();
      currentMatches.forEach((school, idx) => {
        const li = document.createElement('li');
        li.id = `school-opt-${idx}`;
        li.className = 'school-option';
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', state.selectedSchool === school.name ? 'true' : 'false');
        li.dataset.schoolName = school.name;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'school-option-name';
        nameSpan.textContent = school.name;

        const badgeMeta = getLevelBadgeMeta(school.level);
        const badgeSpan = document.createElement('span');
        badgeSpan.className = `school-level-badge ${badgeMeta.cls}`;
        badgeSpan.textContent = badgeMeta.label;

        li.appendChild(nameSpan);
        li.appendChild(badgeSpan);

        li.addEventListener('mousedown', (e) => {
          e.preventDefault();
          selectSchoolFromPicker(school.name);
        });
        li.addEventListener('click', () => {
          selectSchoolFromPicker(school.name);
        });

        frag.appendChild(li);
      });
      schoolSearchListbox.appendChild(frag);
    }

    schoolSearchPopup.hidden = false;
    schoolSearchInput.setAttribute('aria-expanded', 'true');

    // Debounced screen-reader announcement per Modern Web Guidance
    clearTimeout(announceSearchTimer);
    announceSearchTimer = setTimeout(() => {
      if (!schoolSearchAnnouncer) return;
      if (matches.length === 0) {
        schoolSearchAnnouncer.textContent = 'No TCDSB matches found. Use the fallback button to open the form and type your school.';
      } else {
        schoolSearchAnnouncer.textContent = `${matches.length} matching TCDSB ${matches.length === 1 ? 'school' : 'schools'}. Use arrow keys to browse.`;
      }
    }, 240);
  }

  // Wire up level filter pills
  levelFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.levelFilter = btn.dataset.levelFilter || 'all';
      levelFilterBtns.forEach((b) => {
        b.setAttribute('aria-pressed', b.dataset.levelFilter === state.levelFilter ? 'true' : 'false');
      });
      populateSchoolDropdown();
      if (schoolSearchInput && schoolSearchInput.value.trim()) {
        renderSchoolPopup(schoolSearchInput.value);
      }
    });
  });

  // Wire up combobox search input
  if (schoolSearchInput) {
    schoolSearchInput.addEventListener('input', () => {
      const val = schoolSearchInput.value;
      if (!val.trim()) {
        if (state.selectedSchool && state.selectedSchool !== FORM_CONFIG.otherValue) {
          state.selectedSchool = '';
          if (schoolSelect) schoolSelect.value = '';
        }
        closeSchoolPopup();
        syncLauncherUI();
        return;
      }
      renderSchoolPopup(val);
      if (schoolSearchClear) schoolSearchClear.hidden = false;
    });

    schoolSearchInput.addEventListener('focus', () => {
      const val = schoolSearchInput.value.trim();
      if (val && val !== state.selectedSchool) {
        renderSchoolPopup(val);
      }
    });

    schoolSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (schoolSearchPopup && schoolSearchPopup.hidden && schoolSearchInput.value.trim()) {
          renderSchoolPopup(schoolSearchInput.value);
        }
        if (currentMatches.length > 0) {
          setActiveOption(activeOptionIndex + 1);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentMatches.length > 0) {
          setActiveOption(activeOptionIndex <= 0 ? currentMatches.length - 1 : activeOptionIndex - 1);
        }
      } else if (e.key === 'Enter') {
        // IME-safe Enter handling per Modern Web Guidance
        if (e.isComposing || e.keyCode === 229) return;
        if (schoolSearchPopup && !schoolSearchPopup.hidden && currentMatches.length > 0) {
          e.preventDefault();
          const chosen = currentMatches[activeOptionIndex >= 0 ? activeOptionIndex : 0];
          if (chosen) selectSchoolFromPicker(chosen.name);
        }
      } else if (e.key === 'Escape') {
        if (schoolSearchPopup && !schoolSearchPopup.hidden) {
          e.preventDefault();
          closeSchoolPopup();
        }
      }
    });
  }

  // Clear search button
  if (schoolSearchClear) {
    schoolSearchClear.addEventListener('click', () => {
      state.selectedSchool = '';
      if (schoolSearchInput) {
        schoolSearchInput.value = '';
        schoolSearchInput.focus();
      }
      if (schoolSelect) schoolSelect.value = '';
      closeSchoolPopup();
      syncLauncherUI();
    });
  }

  // Zero-match fallback link: selects "__other__", updates status & URL, and opens form cleanly in new tab
  if (schoolFallbackLink) {
    schoolFallbackLink.addEventListener('click', () => {
      state.selectedSchool = FORM_CONFIG.otherValue;
      populateSchoolDropdown();
      if (schoolSelect) schoolSelect.value = FORM_CONFIG.otherValue;
      if (schoolSearchInput) schoolSearchInput.value = '';
      closeSchoolPopup();
      syncLauncherUI();
    });
  }

  // Close pop-up when clicking outside combobox
  document.addEventListener('click', (e) => {
    if (schoolComboboxWrap && !schoolComboboxWrap.contains(e.target)) {
      closeSchoolPopup();
    }
  });

  // Sync alphabetical dropdown -> search bar & URL
  if (schoolSelect) {
    schoolSelect.addEventListener('change', () => {
      const val = schoolSelect.value;
      state.selectedSchool = val;
      if (schoolSearchInput) {
        schoolSearchInput.value = val && val !== FORM_CONFIG.otherValue ? val : '';
      }
      closeSchoolPopup();
      syncLauncherUI();
    });
  }

  // Sync Q4 help lane dropdown -> URL
  if (helpLaneSelect) {
    helpLaneSelect.addEventListener('change', () => {
      state.selectedHelp = helpLaneSelect.value;
      syncLauncherUI();
    });
  }

  // Copy Link for a Friend (reuses honest clipboard + success-only Filipino-flag confetti burst)
  function announceLinkCopy(message, isSuccess) {
    if (!copyLinkStatus) return;
    let msg = message;
    if (msg === lastAnnouncedLinkCopy) msg += '\u00A0';
    lastAnnouncedLinkCopy = msg;
    copyLinkStatus.textContent = '';
    copyLinkStatus.className = `copy-status copy-status-dark ${isSuccess ? 'is-success' : 'is-error'}`;
    requestAnimationFrame(() => {
      copyLinkStatus.textContent = msg;
    });
  }

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      const urlToCopy = buildPrefilledFormUrl(state.selectedSchool, state.selectedHelp);
      if (!urlToCopy) return;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(urlToCopy);
          announceLinkCopy('Link copied! Share it with a friend!', true);
          launchConfetti(launcherConfettiStage);
          return;
        } catch {
          // Honest fallback — zero confetti on failure
        }
      }

      announceLinkCopy('Could not copy automatically—select the link above to copy it.', false);
    });
  }

  if (launcherSchoolCount) {
    launcherSchoolCount.textContent = `${INDEXED_SCHOOLS.length} TCDSB schools loaded`;
  }

  populateSchoolDropdown();
  syncLauncherUI();

  /* =========================================================
     SECTION 7: WHO'S INVOLVED — INTERACTIVE ECOSYSTEM INFOGRAPHIC
     ========================================================= */
  const ECOSYSTEM_GROUPS = {
    core: {
      id: 'core',
      badge: 'Centerpiece Hub',
      title: 'Core Team',
      theme: 'theme-gold',
      desc: 'Students and youth leads across Toronto keeping the 4-month roadmap moving, connecting schools, and planning the Spring 2027 celebration.',
      meaning: 'You always have a real student crew ready to answer questions, share ideas, and plug your school into the wider network.',
      cta: { type: 'button', action: 'goto-join', label: 'Join the Student Crew ↑', btnClass: 'btn btn-gold' }
    },
    equity: {
      id: 'equity',
      badge: 'Board Guidance',
      title: 'TCDSB Equity Department',
      theme: 'theme-blue',
      desc: 'Helps guide Tara Na across Toronto Catholic schools, supports safe spaces, and backs student-led cultural leadership.',
      meaning: 'Your club and school projects are backed at the board level so Filipino students feel seen, supported, and safe.',
      cta: null
    },
    teachers: {
      id: 'teachers',
      badge: 'School Advisors',
      title: 'Teacher Committee',
      theme: 'theme-red',
      desc: 'Filipino educators across the board who advise school clubs, help book spaces, and open doors so your ideas actually happen.',
      meaning: 'Need a room for Never Alone Lunch or a staff sponsor to start a club? Teachers on this committee help make it happen.',
      cta: { type: 'button', action: 'ask-teacher', label: "Get the 'Ask a Teacher' Script ↑", btnClass: 'btn btn-primary' }
    },
    fsa: {
      id: 'fsa',
      badge: 'Student Clubs',
      title: 'FSA Collective',
      theme: 'theme-blue',
      desc: 'Filipino Student Associations and school reps running lunch hangouts, announcements, and projects right inside their own hallways.',
      meaning: 'Connect with students already building at your high school—or start the first crew at your school with our help.',
      cta: { type: 'button', action: 'find-school', label: 'Find Your School to Join ↑', btnClass: 'btn btn-primary' }
    },
    orgs: {
      id: 'orgs',
      badge: 'Community Partners',
      title: 'Community Organizations',
      theme: 'theme-red',
      desc: 'Local youth and cultural organizations backing Tara Na with mentorship, workshops, and event support — starting with H4 Community, with more partners joining for Spring 2027.',
      meaning: 'Get real-world mentors, creative workshops, volunteer hour opportunities, and event backing beyond your own school.',
      cta: { type: 'link', href: 'https://h4community.org', label: 'Visit H4 Community ↗', btnClass: 'btn btn-primary' }
    }
  };

  const ecoStage = document.getElementById('ecosystem-stage');
  const ecoWiresSvg = document.getElementById('ecosystem-wires');
  const ecoCards = Array.from(document.querySelectorAll('.eco-card[data-eco-id]'));
  const ecoCardMap = {
    equity: document.getElementById('eco-card-equity'),
    teachers: document.getElementById('eco-card-teachers'),
    core: document.getElementById('eco-card-core'),
    fsa: document.getElementById('eco-card-fsa'),
    orgs: document.getElementById('eco-card-orgs')
  };

  const wireBaseTopH = document.getElementById('wire-base-top-h');
  const wireBaseTopV = document.getElementById('wire-base-top-v');
  const wireBaseBotH = document.getElementById('wire-base-bot-h');
  const wireBaseBotV = document.getElementById('wire-base-bot-v');
  const wireNodeTop = document.getElementById('wire-node-top');
  const wireNodeBot = document.getElementById('wire-node-bot');

  const wireHlMap = {
    equity: document.getElementById('wire-hl-equity'),
    teachers: document.getElementById('wire-hl-teachers'),
    fsa: document.getElementById('wire-hl-fsa'),
    orgs: document.getElementById('wire-hl-orgs')
  };
  const wirePulseMap = {
    equity: document.getElementById('wire-pulse-equity'),
    teachers: document.getElementById('wire-pulse-teachers'),
    fsa: document.getElementById('wire-pulse-fsa'),
    orgs: document.getElementById('wire-pulse-orgs')
  };

  const ecoSpotlight = document.getElementById('ecosystem-spotlight');
  const spotlightPromptState = document.getElementById('spotlight-prompt-state');
  const spotlightActiveState = document.getElementById('spotlight-active-state');
  const spotlightBadge = document.getElementById('spotlight-badge');
  const spotlightTitle = document.getElementById('spotlight-title');
  const spotlightDesc = document.getElementById('spotlight-desc');
  const spotlightMeaning = document.getElementById('spotlight-meaning');
  const spotlightCtaCol = document.getElementById('spotlight-cta-col');
  const spotlightResetBtn = document.getElementById('spotlight-reset-btn');
  const inPersonDrawer = document.getElementById('in-person-drawer');

  let activeEcoId = null;
  let hoveredEcoId = null;
  let wiresDrawnOnce = false;

  function computeEcosystemWires() {
    if (!ecoStage || !ecoWiresSvg) return;
    if (window.innerWidth < 900) return;
    if (!ecoCardMap.equity || !ecoCardMap.teachers || !ecoCardMap.core || !ecoCardMap.fsa || !ecoCardMap.orgs) return;

    const sRect = ecoStage.getBoundingClientRect();
    if (sRect.width === 0 || sRect.height === 0) return;

    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return {
        left: r.left - sRect.left,
        right: r.right - sRect.left,
        top: r.top - sRect.top,
        bottom: r.bottom - sRect.top,
        midX: r.left - sRect.left + r.width / 2,
        midY: r.top - sRect.top + r.height / 2
      };
    };

    const tl = rel(ecoCardMap.equity);
    const tr = rel(ecoCardMap.teachers);
    const core = rel(ecoCardMap.core);
    const bl = rel(ecoCardMap.fsa);
    const br = rel(ecoCardMap.orgs);

    const w = Math.round(sRect.width);
    const h = Math.round(sRect.height);
    ecoWiresSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);

    // Strictly 2 clean T-junctions: top horizontal + vertical stem into Core top; bottom horizontal + vertical stem into Core bottom
    const topY = Math.min((tl.midY + tr.midY) / 2, core.top - 22);
    const botY = Math.max((bl.midY + br.midY) / 2, core.bottom + 22);
    const cx = core.midX;

    const dTopH = `M ${tl.right.toFixed(1)} ${topY.toFixed(1)} L ${tr.left.toFixed(1)} ${topY.toFixed(1)}`;
    const dTopV = `M ${cx.toFixed(1)} ${topY.toFixed(1)} L ${cx.toFixed(1)} ${core.top.toFixed(1)}`;
    const dBotH = `M ${bl.right.toFixed(1)} ${botY.toFixed(1)} L ${br.left.toFixed(1)} ${botY.toFixed(1)}`;
    const dBotV = `M ${cx.toFixed(1)} ${core.bottom.toFixed(1)} L ${cx.toFixed(1)} ${botY.toFixed(1)}`;

    if (wireBaseTopH) wireBaseTopH.setAttribute('d', dTopH);
    if (wireBaseTopV) wireBaseTopV.setAttribute('d', dTopV);
    if (wireBaseBotH) wireBaseBotH.setAttribute('d', dBotH);
    if (wireBaseBotV) wireBaseBotV.setAttribute('d', dBotV);

    if (wireNodeTop) {
      wireNodeTop.setAttribute('cx', cx.toFixed(1));
      wireNodeTop.setAttribute('cy', topY.toFixed(1));
    }
    if (wireNodeBot) {
      wireNodeBot.setAttribute('cx', cx.toFixed(1));
      wireNodeBot.setAttribute('cy', botY.toFixed(1));
    }

    // Per-card highlight paths running from outer card -> junction node -> Core Team hub
    const dEquity = `M ${tl.right.toFixed(1)} ${topY.toFixed(1)} L ${cx.toFixed(1)} ${topY.toFixed(1)} L ${cx.toFixed(1)} ${core.top.toFixed(1)}`;
    const dTeachers = `M ${tr.left.toFixed(1)} ${topY.toFixed(1)} L ${cx.toFixed(1)} ${topY.toFixed(1)} L ${cx.toFixed(1)} ${core.top.toFixed(1)}`;
    const dFsa = `M ${bl.right.toFixed(1)} ${botY.toFixed(1)} L ${cx.toFixed(1)} ${botY.toFixed(1)} L ${cx.toFixed(1)} ${core.bottom.toFixed(1)}`;
    const dOrgs = `M ${br.left.toFixed(1)} ${botY.toFixed(1)} L ${cx.toFixed(1)} ${botY.toFixed(1)} L ${cx.toFixed(1)} ${core.bottom.toFixed(1)}`;

    const perCardD = { equity: dEquity, teachers: dTeachers, fsa: dFsa, orgs: dOrgs };
    Object.keys(perCardD).forEach((key) => {
      if (wireHlMap[key]) wireHlMap[key].setAttribute('d', perCardD[key]);
      if (wirePulseMap[key]) wirePulseMap[key].setAttribute('d', perCardD[key]);
    });
  }

  function updateWireHighlights() {
    const litSet = new Set();
    const sources = [activeEcoId, hoveredEcoId].filter(Boolean);
    sources.forEach((id) => {
      if (id === 'core') {
        litSet.add('equity');
        litSet.add('teachers');
        litSet.add('fsa');
        litSet.add('orgs');
      } else if (id in wireHlMap) {
        litSet.add(id);
      }
    });

    Object.keys(wireHlMap).forEach((key) => {
      const lit = litSet.has(key);
      if (wireHlMap[key]) wireHlMap[key].classList.toggle('is-lit', lit);
      if (wirePulseMap[key]) wirePulseMap[key].classList.toggle('is-lit', lit);
    });

    const topActive = litSet.has('equity') || litSet.has('teachers');
    const botActive = litSet.has('fsa') || litSet.has('orgs');
    if (wireNodeTop) wireNodeTop.classList.toggle('is-pulsing', topActive);
    if (wireNodeBot) wireNodeBot.classList.toggle('is-pulsing', botActive);
  }

  function handleEcoAction(action) {
    const joinSec = document.getElementById('join');
    if (action === 'goto-join' || action === 'find-school') {
      if (joinSec) {
        joinSec.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      }
      if (schoolSearchInput) {
        schoolSearchInput.focus({ preventScroll: true });
      }
    } else if (action === 'ask-teacher') {
      state.tone = 'teacher';
      syncJoinUI();
      if (inPersonDrawer) {
        inPersonDrawer.open = true;
      }
      const targetEl = inPersonDrawer || joinSec;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
      }
      if (joinTextarea) {
        joinTextarea.focus({ preventScroll: true });
      }
    }
  }

  function setEcoSpotlight(ecoId) {
    activeEcoId = ecoId && ECOSYSTEM_GROUPS[ecoId] ? ecoId : null;

    if (ecoStage) {
      ecoStage.classList.toggle('has-spotlight', Boolean(activeEcoId));
    }

    ecoCards.forEach((card) => {
      const isSelected = card.dataset.ecoId === activeEcoId;
      card.classList.toggle('is-selected', isSelected);
      card.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (ecoSpotlight && spotlightPromptState && spotlightActiveState) {
      ALL_THEMES.forEach((t) => ecoSpotlight.classList.remove(t));
      if (!activeEcoId) {
        ecoSpotlight.classList.remove('is-open');
        spotlightPromptState.hidden = false;
        spotlightActiveState.hidden = true;
        if (spotlightCtaCol) spotlightCtaCol.innerHTML = '';
      } else {
        const g = ECOSYSTEM_GROUPS[activeEcoId];
        ecoSpotlight.classList.add('is-open', g.theme);
        spotlightPromptState.hidden = true;
        spotlightActiveState.hidden = false;
        if (spotlightBadge) spotlightBadge.textContent = g.badge;
        if (spotlightTitle) spotlightTitle.textContent = g.title;
        if (spotlightDesc) spotlightDesc.textContent = g.desc;
        if (spotlightMeaning) spotlightMeaning.textContent = g.meaning;
        if (spotlightCtaCol) {
          spotlightCtaCol.innerHTML = '';
          if (g.cta) {
            if (g.cta.type === 'link') {
              const a = document.createElement('a');
              a.href = g.cta.href;
              a.target = '_blank';
              a.rel = 'noopener noreferrer';
              a.className = g.cta.btnClass;
              a.textContent = g.cta.label;
              spotlightCtaCol.appendChild(a);
            } else {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = g.cta.btnClass;
              btn.dataset.ecoAction = g.cta.action;
              btn.textContent = g.cta.label;
              btn.addEventListener('click', () => handleEcoAction(g.cta.action));
              spotlightCtaCol.appendChild(btn);
            }
          }
        }
      }
    }

    updateWireHighlights();
  }

  ecoCards.forEach((card) => {
    const id = card.dataset.ecoId;
    card.addEventListener('click', () => {
      setEcoSpotlight(activeEcoId === id ? null : id);
    });
    card.addEventListener('mouseenter', () => {
      hoveredEcoId = id;
      updateWireHighlights();
    });
    card.addEventListener('mouseleave', () => {
      if (hoveredEcoId === id) hoveredEcoId = null;
      updateWireHighlights();
    });
    card.addEventListener('focus', () => {
      hoveredEcoId = id;
      updateWireHighlights();
    });
    card.addEventListener('blur', () => {
      if (hoveredEcoId === id) hoveredEcoId = null;
      updateWireHighlights();
    });
  });

  if (spotlightResetBtn) {
    spotlightResetBtn.addEventListener('click', () => setEcoSpotlight(null));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeEcoId) {
      setEcoSpotlight(null);
    }
  });

  // Scroll-in reveal + smooth stroke-dashoffset wire draw (runs once)
  function revealEcosystem() {
    if (!ecoStage || wiresDrawnOnce) return;
    wiresDrawnOnce = true;
    computeEcosystemWires();

    if (!prefersReducedMotion.matches) {
      const basePaths = [wireBaseTopH, wireBaseTopV, wireBaseBotH, wireBaseBotV].filter(Boolean);
      basePaths.forEach((p) => {
        if (typeof p.getTotalLength === 'function') {
          const len = p.getTotalLength();
          if (len > 0) {
            p.style.strokeDasharray = `${len}`;
            p.style.strokeDashoffset = `${len}`;
          }
        }
      });
      ecoStage.classList.add('is-revealed');
      requestAnimationFrame(() => {
        ecoStage.classList.add('is-wires-drawing');
        basePaths.forEach((p) => {
          p.style.strokeDashoffset = '0';
        });
      });
      setTimeout(() => {
        ecoStage.classList.add('is-interactive');
        basePaths.forEach((p) => {
          p.style.strokeDasharray = '';
          p.style.strokeDashoffset = '';
        });
      }, 800);
    } else {
      ecoStage.classList.add('is-revealed', 'is-interactive');
    }
  }

  if (ecoStage) {
    if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
      const ecoObs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            ecoObs.disconnect();
            revealEcosystem();
          }
        },
        { threshold: 0.14 }
      );
      ecoObs.observe(ecoStage);
    } else {
      revealEcosystem();
    }

    let wireRaf = 0;
    const scheduleWires = () => {
      cancelAnimationFrame(wireRaf);
      wireRaf = requestAnimationFrame(computeEcosystemWires);
    };

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(scheduleWires);
      ro.observe(ecoStage);
    }
    window.addEventListener('resize', scheduleWires, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleWires);
    }
    scheduleWires();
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
