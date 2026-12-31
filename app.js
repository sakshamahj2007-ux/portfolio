// Extracted inline script 1

    (function () {
      try {
        if (localStorage.getItem('saksham-ops-theme') === 'light') {
          document.documentElement.setAttribute('data-theme', 'light');
          var m = document.querySelector('meta[name="theme-color"]');
          if (m) m.setAttribute('content', '#f7f5f0');
        }
      } catch (e) {}
    })();
  

// Extracted inline script 2

    let bootDismissed = false;
    let replayLoaderGlobal = function () {};
    let toggleThemeGlobal = function () {};
    let openProjectModalGlobal = function () {};
    let copyEmailGlobal = function () {};
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------------------------------------------------
       1. Footer Year & Mobile Navigation
       --------------------------------------------------------- */
    try {
      const footerYearEl = document.getElementById('footerYear');
      if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

      const menuBtn = document.getElementById('menuBtn');
      const navLinks = document.getElementById('navLinks');
      if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const open = navLinks.classList.toggle('is-open');
          menuBtn.setAttribute('aria-expanded', String(open));
        });
        navLinks.querySelectorAll('a').forEach((a) => {
          a.addEventListener('click', () => {
            navLinks.classList.remove('is-open');
            menuBtn.setAttribute('aria-expanded', 'false');
          });
        });
        document.addEventListener('click', (e) => {
          if (navLinks.classList.contains('is-open') && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
            navLinks.classList.remove('is-open');
            menuBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
    } catch (err) {
      console.error('Nav init error:', err);
    }

    /* ---------------------------------------------------------
       2. Screen 1: Cybersec Terminal Loading Screen (3.60s)
       --------------------------------------------------------- */
    try {
      const bootSplash = document.getElementById('bootSplash');
      const splashFill = document.getElementById('splashFill');
      const splashStatus = document.getElementById('splashStatus');
      const splashPercent = document.getElementById('splashPercent');
      const splashTimer = document.getElementById('splashTimer');
      const splashSkipBtn = document.getElementById('splashSkipBtn');
      const loaderReplayBtn = document.getElementById('loaderReplayBtn');

      const DURATION = prefersReducedMotion ? 450 : 3600;
      const stages = [
        'INITIALIZING KERNEL...',
        'VERIFYING MODULES...',
        'KERNEL VERIFIED — ENTERING PORTFOLIO'
      ];

      let rafId = null;
      let finishTimer = null;
      let watchdogTimer = null;

      function dismissSplash() {
        if (!bootSplash || bootDismissed) return;
        bootDismissed = true;
        if (rafId) cancelAnimationFrame(rafId);
        clearTimeout(finishTimer);
        clearTimeout(watchdogTimer);
        bootSplash.classList.add('is-exiting');
        document.body.classList.remove('splash-lock');
        document.body.style.overflow = '';
        setTimeout(() => {
          bootSplash.classList.add('is-hidden');
        }, 560);
      }

      function runLoader() {
        if (!bootSplash) return;
        bootDismissed = false;
        if (rafId) cancelAnimationFrame(rafId);
        clearTimeout(finishTimer);
        clearTimeout(watchdogTimer);

        bootSplash.classList.remove('is-hidden', 'is-exiting', 'is-playing');
        void bootSplash.offsetWidth;
        bootSplash.classList.add('is-playing');
        document.body.classList.add('splash-lock');

        if (splashFill) splashFill.style.width = '0%';
        if (splashPercent) splashPercent.textContent = '0%';
        if (splashStatus) splashStatus.textContent = stages[0];
        if (splashTimer) splashTimer.textContent = 'READY · 0.00s';

        const start = performance.now();

        function tick(now) {
          if (bootDismissed) return;
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / DURATION);
          const pct = Math.round(progress * 100);
          const displaySec = (Math.min(3600, progress * 3600) / 1000).toFixed(2);

          if (splashFill) splashFill.style.width = pct + '%';
          if (splashPercent) splashPercent.textContent = pct + '%';
          if (splashTimer) splashTimer.textContent = 'READY · ' + displaySec + 's';

          if (pct >= 100) {
            if (splashStatus) splashStatus.textContent = stages[2];
            finishTimer = setTimeout(dismissSplash, prefersReducedMotion ? 100 : 320);
            return;
          }

          if (splashStatus) {
            splashStatus.textContent = progress < 0.5 ? stages[0] : stages[1];
          }
          rafId = requestAnimationFrame(tick);
        }

        rafId = requestAnimationFrame(tick);
        watchdogTimer = setTimeout(dismissSplash, DURATION + 1000);
      }

      replayLoaderGlobal = runLoader;
      if (splashSkipBtn) splashSkipBtn.addEventListener('click', dismissSplash);
      if (loaderReplayBtn) loaderReplayBtn.addEventListener('click', runLoader);
      document.addEventListener('keydown', (e) => {
        if (!bootDismissed && e.key === 'Escape') dismissSplash();
      });

      runLoader();
    } catch (err) {
      console.error('Loader init error:', err);
      bootDismissed = true;
      document.body.classList.remove('splash-lock');
      const bs = document.getElementById('bootSplash');
      if (bs) bs.classList.add('is-hidden');
    }

    /* ---------------------------------------------------------
       3. Cursor-Tracking Spotlight Glow
       --------------------------------------------------------- */
    try {
      document.querySelectorAll('.glow-box, .glow-btn').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          el.style.setProperty('--my', (e.clientY - r.top) + 'px');
        }, { passive: true });
      });
    } catch (err) {}

    /* ---------------------------------------------------------
       4. Hero 2-Axis 3D Planetary Orbital System
       --------------------------------------------------------- */
    try {
      const heroVisual = document.getElementById('heroVisual');
      const planetOne = document.getElementById('planetOne');
      const planetTwo = document.getElementById('planetTwo');

      if (heroVisual && planetOne && planetTwo && !prefersReducedMotion) {
        let angleA = 0.4, angleB = 3.55, boost = 1, last = performance.now();
        let isVisible = true;
        if ('IntersectionObserver' in window) {
          const heroIo = new IntersectionObserver((entries) => {
            isVisible = Boolean(entries[0] && entries[0].isIntersecting);
          });
          heroIo.observe(heroVisual);
        }
        heroVisual.addEventListener('pointerenter', () => { boost = 1.65; heroVisual.classList.add('is-orbit-active'); });
        heroVisual.addEventListener('pointerleave', () => { boost = 1; heroVisual.classList.remove('is-orbit-active'); });

        function orbitTick(now) {
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          if (isVisible) {
            angleA += dt * 0.68 * boost;
            angleB -= dt * 0.56 * boost;
            const m = window.innerWidth <= 768;
            const rxA = m ? 144 : 196, ryA = m ? 62 : 84, tA = -0.45;
            const uxA = Math.cos(angleA) * rxA, uyA = Math.sin(angleA) * ryA;
            const dA = Math.sin(angleA);
            planetOne.style.setProperty('--ox', (uxA * Math.cos(tA) - uyA * Math.sin(tA)).toFixed(1) + 'px');
            planetOne.style.setProperty('--oy', (uxA * Math.sin(tA) + uyA * Math.cos(tA)).toFixed(1) + 'px');
            planetOne.style.setProperty('--oscale', (0.92 + (dA + 1) * 0.08).toFixed(3));
            planetOne.style.setProperty('--oop', (0.68 + (dA + 1) * 0.16).toFixed(2));
            planetOne.style.zIndex = dA > 0 ? '5' : '1';

            const rxB = m ? 158 : 216, ryB = m ? 68 : 92, tB = 0.45;
            const uxB = Math.cos(angleB) * rxB, uyB = Math.sin(angleB) * ryB;
            const dB = Math.sin(angleB);
            planetTwo.style.setProperty('--ox', (uxB * Math.cos(tB) - uyB * Math.sin(tB)).toFixed(1) + 'px');
            planetTwo.style.setProperty('--oy', (uxB * Math.sin(tB) + uyB * Math.cos(tB)).toFixed(1) + 'px');
            planetTwo.style.setProperty('--oscale', (0.92 + (dB + 1) * 0.08).toFixed(3));
            planetTwo.style.setProperty('--oop', (0.68 + (dB + 1) * 0.16).toFixed(2));
            planetTwo.style.zIndex = dB > 0 ? '5' : '1';
          }
          requestAnimationFrame(orbitTick);
        }
        requestAnimationFrame(orbitTick);
      }
    } catch (err) {}

    /* ---------------------------------------------------------
       5. Scroll Reveal
       --------------------------------------------------------- */
    try {
      const revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });
        revealEls.forEach((el) => io.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
      }
    } catch (err) {}

    /* ---------------------------------------------------------
       6. Projects Data & Modal (All 7 Builds)
       --------------------------------------------------------- */
    try {
      const GITHUB_PROFILE = 'https://github.com/sakshamahj2007-ux';
      const PROJECTS = {
        chrysalis: {
          category: 'Web & Apps · Focus & Productivity',
          title: 'Chrysalis — Focus Timer App',
          description: 'Calm focus timer and task planner built for distraction-free study sessions with Pomodoro cycles, task tracking, and focus analytics.',
          highlights: [
            'Customizable Pomodoro focus and break intervals with a minimal, high-contrast countdown UI.',
            'Integrated task planner for organizing daily priorities alongside active focus sessions.',
            'Tracks daily focus progress and session stats with a clean, responsive layout.'
          ],
          stack: ['HTML5', 'CSS3', 'JavaScript', 'Pomodoro', 'Productivity'],
          liveUrl: 'https://chrysalis-pm6g.vercel.app/',
          repoUrl: GITHUB_PROFILE,
          liveNote: ''
        },
        levelpage: {
          category: 'Web & Apps · Accessibility AI',
          title: 'LevelPage (AccessAble AI)',
          description: 'Multi-sensory assistive web document reader adapting PDFs and scanned classroom notes with English/Hindi OCR, OpenDyslexic fonts, Bionic Reading, and Web Speech TTS.',
          highlights: [
            'Extracts text from native PDFs via PyMuPDF and scanned documents via Tesseract OCR (English & Hindi).',
            'Supports OpenDyslexic typography, Bionic Reading bold fixation, and high-contrast overlays.',
            'Integrated Web Speech Text-to-Speech narration with adjustable speed.'
          ],
          stack: ['Python', 'Flask', 'PyMuPDF', 'Tesseract OCR', 'JavaScript', 'Web Speech API'],
          liveUrl: 'https://build-just-push-arb.onrender.com/',
          repoUrl: GITHUB_PROFILE,
          liveNote: 'Note: Hosted on Render free tier — cold starts may take ~20 seconds on first visit.'
        },
        fashionista: {
          category: 'Web & Apps · E-Commerce UI',
          title: 'FASHIONISTA — Store UI',
          description: 'Responsive fashion e-commerce storefront featuring structured product cards, category browsing, featured collections, and newsletter signup.',
          highlights: [
            'Structured product showcase cards with hover elevation, badges, and pricing hierarchy.',
            'Responsive category grid and seasonal lookbook sections.',
            'Accessible navigation structure and newsletter subscription workflow.'
          ],
          stack: ['HTML5', 'CSS3', 'Flexbox & Grid', 'Responsive UI'],
          liveUrl: 'https://saksham-e-commerce.vercel.app',
          repoUrl: GITHUB_PROFILE,
          liveNote: ''
        },
        vanisetu: {
          category: 'Web & Apps · Multilingual Studio',
          title: 'VaniSetu — Live Translation Studio',
          description: 'Real-time speech, camera/image OCR, bidirectional live call translator, and 180° flippable face-to-face split-screen studio supporting 496 languages.',
          highlights: [
            'Supports 496 languages with instant voice recognition and synthesized playback.',
            '180° flippable face-to-face split-screen mode for across-the-table conversations.',
            'In-browser OCR using Tesseract.js for translating signs and documents.'
          ],
          stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Tesseract.js', 'Web Speech API'],
          liveUrl: 'https://vanisetu-neon.vercel.app/',
          repoUrl: GITHUB_PROFILE,
          liveNote: ''
        },
        chamcham: {
          category: 'Web & Apps · Interactive Experience',
          title: 'ChamCham — 19th Birthday Interactive',
          description: 'Mobile-first interactive celebration web app featuring a CSS 3D sliceable birthday cake, Canvas fireworks engine, and touch-swipe memory lightbox.',
          highlights: [
            'Interactive CSS 3D birthday cake with flickering candles and knife-slicing animation.',
            'High-DPI 2D HTML5 Canvas fireworks engine paired with DOM confetti and celebratory chimes.',
            'Touch-swipe photo lightbox modal and responsive video gallery.'
          ],
          stack: ['HTML5', 'CSS3 3D', 'JavaScript', 'HTML5 Canvas', 'Web Audio API'],
          liveUrl: 'https://chamcham-sigma.vercel.app/',
          repoUrl: GITHUB_PROFILE,
          liveNote: ''
        },
        isobar: {
          category: 'Web & Apps · Weather & Telemetry',
          title: 'Isobar — Meteorological Almanac',
          description: 'Precision weather and air-quality web app designed as an editorial almanac with live Doppler radar, hourly SVG charts, multi-city inspection, and a raw JSON transparency drawer.',
          highlights: [
            'Open-Meteo API weather, air quality, and geocoding with browser geolocation and BigDataCloud IP fallback.',
            'Interactive HTML5 Canvas Doppler radar with precipitation and wind layers plus SVG hourly forecast charts.',
            'Responsive bento-grid layout with multi-city inspector, JSON transparency view, and Vercel security headers.'
          ],
          stack: ['Tailwind CSS', 'HTML5 Canvas', 'SVG', 'Open-Meteo API', 'Geolocation'],
          liveUrl: 'https://isobar-six.vercel.app/',
          repoUrl: GITHUB_PROFILE,
          liveNote: ''
        },
        canyonstrike: {
          category: '3D & Games · WebGL Combat',
          title: 'Canyon Strike — 3D Fighter Combat',
          description: 'High-performance 3D fighter jet dogfight game featuring five aircraft classes, GLSL water and sky shaders, 5v5 squad battles, destructible canyon hazards, and mobile touch controls.',
          highlights: [
            'WebGL rendering built on Three.js with custom GLSL shaders for reflective rivers and sky domes plus procedural terrain and PBR aircraft textures.',
            'Five selectable aircraft classes, multi-mode play including 5v5 team dogfights, and destructible flak turrets and barrage balloons.',
            'Compressed Web Audio soundscape, pointer-optimized mobile controls, and localStorage persistence for telemetry and best times.'
          ],
          stack: ['Three.js', 'WebGL', 'GLSL', 'Web Audio API', 'JavaScript'],
          liveUrl: 'https://canyon-six.vercel.app/',
          repoUrl: GITHUB_PROFILE,
          liveNote: ''
        }
      };

      const projectModal = document.getElementById('projectModal');
      function openProjectModal(key) {
        const data = PROJECTS[key];
        if (!data || !projectModal) return;
        document.getElementById('modalCat').textContent = data.category;
        document.getElementById('modalTitle').textContent = data.title;
        document.getElementById('modalDesc').textContent = data.description;
        const ul = document.getElementById('modalHighlights');
        ul.innerHTML = '';
        data.highlights.forEach((h) => { const li = document.createElement('li'); li.textContent = h; ul.appendChild(li); });
        const st = document.getElementById('modalStack');
        st.innerHTML = '';
        data.stack.forEach((t) => { const sp = document.createElement('span'); sp.textContent = t; st.appendChild(sp); });
        document.getElementById('modalLiveLink').href = data.liveUrl;
        document.getElementById('modalRepoLink').href = data.repoUrl;
        const note = document.getElementById('modalLiveNote');
        if (data.liveNote) { note.textContent = data.liveNote; note.hidden = false; } else { note.textContent = ''; note.hidden = true; }
        projectModal.classList.add('is-open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
      openProjectModalGlobal = openProjectModal;

      function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove('is-open');
        projectModal.setAttribute('aria-hidden', 'true');
        if (bootDismissed) document.body.style.overflow = '';
      }

      document.querySelectorAll('.project-card[data-project]').forEach((card) => {
        const k = card.getAttribute('data-project');
        card.addEventListener('click', () => openProjectModal(k));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProjectModal(k);
          }
        });
      });
      const closeTop = document.getElementById('modalCloseTop');
      const closeBottom = document.getElementById('modalCloseBottom');
      if (closeTop) closeTop.addEventListener('click', closeProjectModal);
      if (closeBottom) closeBottom.addEventListener('click', closeProjectModal);
      if (projectModal) projectModal.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });
    } catch (err) {
      console.error('Projects modal error:', err);
    }

    /* ---------------------------------------------------------
       7. Journey — Expanded Zero-Overlap Zig-Zag + Accordion Box
       --------------------------------------------------------- */
    try {
      const MILESTONES = [
        {
          date: '2026',
          node: 'NODE // 01',
          accent: 'cyan',
          title: 'B.Tech CSE (Cyber Security)',
          org: 'K.R. Mangalam University · Gurgaon',
          desc: 'Admitted to the B.Tech Computer Science & Engineering (Cyber Security) program—building foundations in computer networks, Linux systems, programming, and defensive security fundamentals through coursework and hands-on labs.',
          tags: ['B.Tech CSE', 'Cyber Security', 'Linux & Networks']
        },
        {
          date: '19–20 NOV 2026',
          node: 'NODE // 02',
          accent: 'indigo',
          title: 'Arambhthon Hackathon',
          org: 'K.R. Mangalam University · AARAMBHATHON 2.0',
          desc: 'Participated in the two-day first-year hackathon (19–20 Nov 2026), collaborating on rapid prototyping, UI engineering, problem framing, and pitching a working build under tight deadlines.',
          tags: ['Hackathon', 'Rapid Prototyping', 'Team Build']
        },
        {
          date: '27 DEC 2026',
          node: 'NODE // 03',
          accent: 'cyan',
          title: 'be10x AI Tools Workshop',
          org: 'be10x · Live AI Productivity Session',
          desc: 'Attended a live practical session covering modern AI tools and workflows for faster coding assistance, structured research synthesis, automated presentations, and everyday technical productivity.',
          tags: ['AI Tools', 'Prompting', 'Productivity']
        },
        {
          date: '28 DEC 2026',
          node: 'NODE // 04',
          accent: 'indigo',
          title: 'Outskill AI Workshop',
          org: 'Outskill · Applied Generative AI',
          desc: 'Joined an applied workshop exploring generative AI tooling, structured prompt workflows, and AI-assisted development patterns to build faster and ship smarter projects.',
          tags: ['Generative AI', 'Workflows', 'Automation']
        }
      ];

      const journeySection = document.getElementById('journeySection');
      const stage = document.getElementById('zigzag-stage');
      const canvas = document.getElementById('lightning-canvas');
      const ctx = canvas ? canvas.getContext('2d') : null;
      const slots = Array.from(document.querySelectorAll('.milestone-slot'));
      const cards = Array.from(document.querySelectorAll('.milestone-card'));
      const anchorNodes = Array.from(document.querySelectorAll('.anchor-node'));
      const modeBtns = Array.from(document.querySelectorAll('#journeySection .mode-btn'));

      const detailShell = document.getElementById('journeyDetail');
      const detailCard = document.getElementById('journeyDetailCard');
      const jdDate = document.getElementById('jdDate');
      const jdNode = document.getElementById('jdNode');
      const jdTitle = document.getElementById('jdTitle');
      const jdOrg = document.getElementById('jdOrg');
      const jdDesc = document.getElementById('jdDesc');
      const jdTags = document.getElementById('jdTags');
      const jdCloseBtn = document.getElementById('jdCloseBtn');
      const jdPrevBtn = document.getElementById('jdPrevBtn');
      const jdNextBtn = document.getElementById('jdNextBtn');

      let activeIndex = null;
      let hoveredIndex = null;
      let mode = 'simultaneous';
      let points = [];
      let ripples = [];
      let width = 0;
      let height = 0;
      let startTime = performance.now();
      let lastImpactCycle = [-1, -1, -1];
      let isStageVisible = true;

      function isLightTheme() {
        return document.documentElement.getAttribute('data-theme') === 'light';
      }

      function measureAnchors() {
        if (!stage || !canvas || !ctx) return;
        const stageRect = stage.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = stageRect.width;
        height = stageRect.height;

        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        points = anchorNodes.map((el) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left - stageRect.left + r.width / 2,
            y: r.top - stageRect.top + r.height / 2
          };
        });
      }

      function spawnRipple(x, y, color) {
        ripples.push({ x, y, radius: 6, maxRadius: 24, life: 1, color });
      }

      function drawBaseConduit(p0, p1, highlighted) {
        const light = isLightTheme();
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = highlighted
          ? (light ? 'rgba(14, 116, 144, 0.48)' : 'rgba(56, 212, 240, 0.42)')
          : (light ? 'rgba(15, 23, 42, 0.16)' : 'rgba(148, 163, 184, 0.18)');
        ctx.lineWidth = highlighted ? 2.2 : 1.5;
        ctx.stroke();
        ctx.restore();
      }

      function drawOpticalPulse(p0, p1, progress, segIndex, supercharged) {
        const tailLength = supercharged ? 0.85 : 0.38;
        const tEnd = supercharged ? Math.min(1, 0.35 + (progress * 0.65)) : Math.min(1, progress);
        const tStart = supercharged ? 0 : Math.max(0, tEnd - tailLength);
        if (tEnd <= 0.01) return;

        const sx = p0.x + (p1.x - p0.x) * tStart;
        const sy = p0.y + (p1.y - p0.y) * tStart;
        const ex = p0.x + (p1.x - p0.x) * tEnd;
        const ey = p0.y + (p1.y - p0.y) * tEnd;

        const light = isLightTheme();
        const grad = ctx.createLinearGradient(sx, sy, ex, ey);
        if (light) {
          grad.addColorStop(0, supercharged ? 'rgba(14, 116, 144, 0.14)' : 'rgba(14, 116, 144, 0)');
          grad.addColorStop(0.55, 'rgba(14, 116, 144, 0.85)');
          grad.addColorStop(0.88, 'rgba(79, 70, 229, 0.94)');
          grad.addColorStop(1, '#0f172a');
        } else {
          grad.addColorStop(0, supercharged ? 'rgba(56, 212, 240, 0.12)' : 'rgba(56, 212, 240, 0)');
          grad.addColorStop(0.55, 'rgba(56, 212, 240, 0.78)');
          grad.addColorStop(0.88, 'rgba(124, 140, 248, 0.94)');
          grad.addColorStop(1, '#e0f2fe');
        }

        ctx.save();
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = grad;
        ctx.lineWidth = supercharged ? 6 : 4.2;
        ctx.shadowColor = light
          ? (segIndex % 2 === 0 ? 'rgba(14, 116, 144, 0.42)' : 'rgba(79, 70, 229, 0.42)')
          : (segIndex % 2 === 0 ? 'rgba(56, 212, 240, 0.75)' : 'rgba(124, 140, 248, 0.75)');
        ctx.shadowBlur = supercharged ? 18 : 12;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.strokeStyle = light ? '#0f172a' : '#e0f2fe';
        ctx.lineWidth = supercharged ? 2 : 1.4;
        ctx.shadowBlur = 0;
        ctx.stroke();
        ctx.restore();
      }

      function renderStaticConduits() {
        if (!ctx || points.length < 2) return;
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < points.length - 1; i++) {
          const isLinked = activeIndex === i || activeIndex === i + 1;
          drawBaseConduit(points[i], points[i + 1], isLinked);
        }
      }

      function renderFrame(now) {
        if (!ctx) return;
        if (prefersReducedMotion) {
          renderStaticConduits();
          return;
        }
        if (isStageVisible) {
          const elapsed = (now - startTime) / 1000;
          ctx.clearRect(0, 0, width, height);

          if (points.length >= 2) {
            const segCount = points.length - 1;
            for (let i = 0; i < segCount; i++) {
              const connected =
                (hoveredIndex !== null && (i === hoveredIndex || i + 1 === hoveredIndex)) ||
                (activeIndex !== null && (i === activeIndex || i + 1 === activeIndex));
              drawBaseConduit(points[i], points[i + 1], connected);
            }

            anchorNodes.forEach((a) => a.classList.remove('pulse'));

            if (mode === 'simultaneous') {
              const cycleDuration = 0.95;
              const rawCycle = elapsed / cycleDuration;
              const cycleIndex = Math.floor(rawCycle);
              const t = rawCycle - cycleIndex;

              for (let i = 0; i < segCount; i++) {
                const supercharged = hoveredIndex !== null && (i === hoveredIndex || i + 1 === hoveredIndex);
                drawOpticalPulse(points[i], points[i + 1], t, i, supercharged);

                if (t < 0.2) anchorNodes[i].classList.add('pulse');
                if (t > 0.85) {
                  anchorNodes[i + 1].classList.add('pulse');
                  if (lastImpactCycle[i] !== cycleIndex) {
                    lastImpactCycle[i] = cycleIndex;
                    const light = isLightTheme();
                    const col = i % 2 === 0 ? (light ? '#4f46e5' : '#7c8cf8') : (light ? '#0e7490' : '#38d4f0');
                    spawnRipple(points[i + 1].x, points[i + 1].y, col);
                  }
                }
              }
            } else {
              const totalDuration = 1.65;
              const rawCycle = elapsed / totalDuration;
              const cycleIndex = Math.floor(rawCycle);
              const globalT = rawCycle - cycleIndex;
              const segSpan = 1 / segCount;

              for (let i = 0; i < segCount; i++) {
                const supercharged = hoveredIndex !== null && (i === hoveredIndex || i + 1 === hoveredIndex);
                const localStart = i * segSpan;
                const localEnd = (i + 1) * segSpan;

                if (supercharged) {
                  drawOpticalPulse(points[i], points[i + 1], (elapsed * 1.2) % 1, i, true);
                } else if (globalT >= localStart && globalT <= localEnd) {
                  const t = (globalT - localStart) / segSpan;
                  drawOpticalPulse(points[i], points[i + 1], t, i, false);
                  anchorNodes[i].classList.add('pulse');
                  if (t > 0.82) {
                    anchorNodes[i + 1].classList.add('pulse');
                    if (lastImpactCycle[i] !== cycleIndex) {
                      lastImpactCycle[i] = cycleIndex;
                      spawnRipple(points[i + 1].x, points[i + 1].y, isLightTheme() ? '#0e7490' : '#38d4f0');
                    }
                  }
                }
              }
            }

            if (hoveredIndex !== null && anchorNodes[hoveredIndex]) {
              anchorNodes[hoveredIndex].classList.add('pulse');
            }
          }

          for (let i = ripples.length - 1; i >= 0; i--) {
            const r = ripples[i];
            r.radius += (r.maxRadius - r.radius) * 0.14;
            r.life -= 0.04;
            if (r.life <= 0) {
              ripples.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = r.life * 0.65;
            ctx.strokeStyle = r.color;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }
        requestAnimationFrame(renderFrame);
      }

      function updateSlotUI() {
        slots.forEach((slot, idx) => {
          const isActive = activeIndex === idx;
          slot.classList.toggle('is-active', isActive);
          slot.classList.toggle('is-dimmed', hoveredIndex !== null && hoveredIndex !== idx && !isActive);
          const btn = slot.querySelector('.milestone-card');
          const toggle = slot.querySelector('.mc-toggle');
          const label = slot.querySelector('.mc-label');
          if (btn) btn.setAttribute('aria-expanded', String(isActive));
          if (toggle) toggle.textContent = isActive ? '−' : '+';
          if (label) label.textContent = isActive ? 'Hide details' : 'Read details';
        });
      }

      function closeDetail() {
        activeIndex = null;
        if (detailShell) detailShell.classList.remove('is-open');
        updateSlotUI();
        if (prefersReducedMotion) renderStaticConduits();
      }

      function openDetail(idx) {
        const item = MILESTONES[idx];
        if (!item || !detailShell || !detailCard) return;
        activeIndex = idx;
        detailCard.setAttribute('data-accent', item.accent);
        if (jdDate) jdDate.textContent = item.date;
        if (jdNode) jdNode.textContent = item.node;
        if (jdTitle) jdTitle.textContent = item.title;
        if (jdOrg) jdOrg.textContent = item.org;
        if (jdDesc) jdDesc.textContent = item.desc;
        if (jdTags) {
          jdTags.innerHTML = '';
          item.tags.forEach((t) => {
            const sp = document.createElement('span');
            sp.textContent = t;
            jdTags.appendChild(sp);
          });
        }
        detailShell.classList.add('is-open');
        updateSlotUI();
        if (points[idx]) {
          const light = isLightTheme();
          spawnRipple(points[idx].x, points[idx].y, item.accent === 'indigo' ? (light ? '#4f46e5' : '#7c8cf8') : (light ? '#0e7490' : '#38d4f0'));
        }
        if (prefersReducedMotion) renderStaticConduits();
      }

      cards.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          if (activeIndex === idx) closeDetail();
          else openDetail(idx);
        });
        btn.addEventListener('pointerenter', () => {
          hoveredIndex = idx;
          updateSlotUI();
          if (points[idx]) {
            const light = isLightTheme();
            spawnRipple(points[idx].x, points[idx].y, MILESTONES[idx].accent === 'indigo' ? (light ? '#4f46e5' : '#7c8cf8') : (light ? '#0e7490' : '#38d4f0'));
          }
        });
        btn.addEventListener('pointerleave', () => {
          if (hoveredIndex === idx) hoveredIndex = null;
          updateSlotUI();
        });
      });

      modeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.getAttribute('data-mode') || 'simultaneous';
          modeBtns.forEach((b) => {
            const isActive = b === btn;
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-pressed', String(isActive));
          });
          startTime = performance.now();
        });
      });

      if (jdCloseBtn) jdCloseBtn.addEventListener('click', closeDetail);
      if (jdPrevBtn) {
        jdPrevBtn.addEventListener('click', () => {
          const next = activeIndex === null ? 0 : (activeIndex - 1 + MILESTONES.length) % MILESTONES.length;
          openDetail(next);
        });
      }
      if (jdNextBtn) {
        jdNextBtn.addEventListener('click', () => {
          const next = activeIndex === null ? 0 : (activeIndex + 1) % MILESTONES.length;
          openDetail(next);
        });
      }

      if (journeySection) {
        journeySection.addEventListener('keydown', (e) => {
          if (activeIndex === null) return;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            openDetail((activeIndex + 1) % MILESTONES.length);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            openDetail((activeIndex - 1 + MILESTONES.length) % MILESTONES.length);
          }
        });
      }

      if (stage && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          isStageVisible = Boolean(entries[0] && entries[0].isIntersecting);
          if (isStageVisible) measureAnchors();
        });
        io.observe(stage);
      }

      if (stage && 'ResizeObserver' in window) {
        const ro = new ResizeObserver(() => {
          measureAnchors();
          if (prefersReducedMotion) renderStaticConduits();
        });
        ro.observe(stage);
      }

      window.addEventListener('resize', () => {
        measureAnchors();
        if (prefersReducedMotion) renderStaticConduits();
      });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          measureAnchors();
          if (prefersReducedMotion) renderStaticConduits();
        });
      }

      measureAnchors();
      if (prefersReducedMotion) renderStaticConduits();
      else requestAnimationFrame(renderFrame);
    } catch (err) {
      console.error('Journey init error:', err);
    }

    /* ---------------------------------------------------------
       8. Copy Email Address (Clipboard API + Fallback)
       --------------------------------------------------------- */
    try {
      const copyBtn = document.getElementById('copyEmailBtn');
      const copyLabel = document.getElementById('copyEmailLabel');
      let copyResetTimer = null;

      function showCopyFeedback(msg) {
        clearTimeout(copyResetTimer);
        if (copyLabel) copyLabel.textContent = msg;
        copyResetTimer = setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copy Email Address';
        }, 2400);
      }

      function fallbackCopy(text) {
        try {
          const inp = document.createElement('input');
          inp.value = text;
          inp.setAttribute('readonly', '');
          inp.style.position = 'fixed';
          inp.style.opacity = '0';
          document.body.appendChild(inp);
          inp.select();
          const ok = document.execCommand('copy');
          inp.remove();
          showCopyFeedback(ok ? 'Email Copied ✓' : 'Select email manually');
        } catch (e) {
          showCopyFeedback('Select email manually');
        }
      }

      function copyEmail() {
        const email = 'saksham.ahj2007@gmail.com';
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email)
            .then(() => showCopyFeedback('Email Copied ✓'))
            .catch(() => fallbackCopy(email));
        } else {
          fallbackCopy(email);
        }
      }

      copyEmailGlobal = copyEmail;
      if (copyBtn) copyBtn.addEventListener('click', copyEmail);
    } catch (err) {}

    /* ---------------------------------------------------------
       9. Smooth Dark / Day Mode Toggle
       --------------------------------------------------------- */
    try {
      const themeToggleBtn = document.getElementById('themeToggleBtn');
      const themeColorMeta = document.querySelector('meta[name="theme-color"]');
      let themeFadeTimer = null;

      function syncThemeUI(theme) {
        const isLight = theme === 'light';
        if (isLight) document.documentElement.setAttribute('data-theme', 'light');
        else document.documentElement.removeAttribute('data-theme');
        if (themeColorMeta) themeColorMeta.setAttribute('content', isLight ? '#f7f5f0' : '#070b0f');
        if (themeToggleBtn) {
          themeToggleBtn.setAttribute('aria-pressed', String(isLight));
          themeToggleBtn.setAttribute('aria-label', isLight ? 'Switch to Dark mode' : 'Switch to Day mode');
        }
      }

      function toggleTheme(originEl) {
        const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        const apply = () => {
          syncThemeUI(next);
          try { localStorage.setItem('saksham-ops-theme', next); } catch (e) {}
        };

        if (prefersReducedMotion) {
          apply();
          return;
        }

        if (typeof document.startViewTransition === 'function' && originEl) {
          const rect = originEl.getBoundingClientRect();
          const x = rect.left + rect.width / 2;
          const y = rect.top + rect.height / 2;
          const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
          );
          const transition = document.startViewTransition(apply);
          transition.ready.then(() => {
            document.documentElement.animate(
              { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
              { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
            );
          }).catch(() => {});
          return;
        }

        clearTimeout(themeFadeTimer);
        document.documentElement.classList.add('theme-transitioning');
        apply();
        themeFadeTimer = setTimeout(() => {
          document.documentElement.classList.remove('theme-transitioning');
        }, 550);
      }

      toggleThemeGlobal = toggleTheme;
      syncThemeUI(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
      if (themeToggleBtn) themeToggleBtn.addEventListener('click', () => toggleTheme(themeToggleBtn));
    } catch (err) {}

    /* ---------------------------------------------------------
       10. Quick Jump Command Palette (Ctrl+K)
       --------------------------------------------------------- */
    try {
      const quickJumpModal = document.getElementById('quickJumpModal');
      const jumpInput = document.getElementById('jumpInput');
      const jumpList = document.getElementById('jumpList');
      const projectModal = document.getElementById('projectModal');

      function openQuickJump() {
        if (!bootDismissed || !quickJumpModal) return;
        quickJumpModal.classList.add('is-open');
        quickJumpModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (jumpInput) jumpInput.value = '';
        if (jumpList) jumpList.querySelectorAll('li').forEach((li) => { li.style.display = ''; });
        setTimeout(() => { if (jumpInput) jumpInput.focus(); }, 40);
      }

      function closeQuickJump() {
        if (!quickJumpModal) return;
        quickJumpModal.classList.remove('is-open');
        quickJumpModal.setAttribute('aria-hidden', 'true');
        if (bootDismissed && !(projectModal && projectModal.classList.contains('is-open'))) {
          document.body.style.overflow = '';
        }
      }

      const qjBtn = document.getElementById('quickJumpBtn');
      const qjClose = document.getElementById('jumpCloseBtn');
      if (qjBtn) qjBtn.addEventListener('click', openQuickJump);
      if (qjClose) qjClose.addEventListener('click', closeQuickJump);
      if (quickJumpModal) quickJumpModal.addEventListener('click', (e) => { if (e.target === quickJumpModal) closeQuickJump(); });
      if (jumpInput && jumpList) {
        jumpInput.addEventListener('input', (e) => {
          const q = e.target.value.trim().toLowerCase();
          jumpList.querySelectorAll('li').forEach((li) => {
            li.style.display = li.textContent.toLowerCase().includes(q) ? '' : 'none';
          });
        });
      }
      if (jumpList) {
        jumpList.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn) return;
          const action = btn.getAttribute('data-action');
          const target = btn.getAttribute('data-target');
          closeQuickJump();
          if (action === 'scroll' && target) {
            const el = document.querySelector(target);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (action === 'project' && target) {
            openProjectModalGlobal(target);
          } else if (action === 'copy-email') {
            copyEmailGlobal();
          } else if (action === 'toggle-theme') {
            toggleThemeGlobal(document.getElementById('themeToggleBtn'));
          } else if (action === 'replay-loader') {
            replayLoaderGlobal();
          }
        });
      }

      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          if (!bootDismissed) return;
          e.preventDefault();
          if (quickJumpModal && quickJumpModal.classList.contains('is-open')) closeQuickJump();
          else {
            if (projectModal) {
              projectModal.classList.remove('is-open');
              projectModal.setAttribute('aria-hidden', 'true');
            }
            openQuickJump();
          }
        } else if (e.key === 'Escape' && bootDismissed) {
          if (projectModal) {
            projectModal.classList.remove('is-open');
            projectModal.setAttribute('aria-hidden', 'true');
          }
          closeQuickJump();
        }
      });
    } catch (err) {}
  