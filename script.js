// Mobile Navigation
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  if (!menuBtn || !navLinks) return;
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = '☰';
}

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

// Dynamic Copyright Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Cursor-Tracking Spotlight Glow on Boxes & Buttons
document.querySelectorAll('.glow-box, .glow-btn').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// Bounded Interactive Movement for Floating Hero Pills (±22px max)
const heroVisual = document.getElementById('heroVisual');
const floatTags = document.querySelectorAll('.float-tag');

if (heroVisual && floatTags.length) {
  heroVisual.addEventListener('pointermove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    floatTags.forEach((tag) => {
      const dir = Number(tag.dataset.floatSpeed || 1);
      const offsetX = Math.max(-22, Math.min(22, normX * 18 * dir));
      const offsetY = Math.max(-22, Math.min(22, normY * 16 * dir));
      tag.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
    });
  });

  heroVisual.addEventListener('pointerleave', () => {
    floatTags.forEach((tag) => {
      tag.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}

// Project Details Modal Data & Controls
const PROJECTS = {
  levelpage: {
    category: 'Web & Apps',
    title: 'LevelPage (AccessAble AI)',
    description:
      'Built during a 12-hour hackathon sprint to make dense academic PDFs and scanned handwritten notes accessible for neurodivergent readers. Combines server-side PDF extraction and Tesseract OCR with real-time browser typography controls and synchronized Web Speech synthesis.',
    highlights: [
      'Dual-language OCR pipeline supporting both English and Hindi scanned documents.',
      'Real-time Bionic Reading & OpenDyslexic font toggles without page reloads.',
      'Client-side Web Speech API narration with adjustable reading speed.'
    ],
    stack: ['Python', 'Flask', 'PyMuPDF', 'Tesseract OCR', 'JavaScript'],
    liveUrl: 'https://build-just-push-arb.onrender.com/',
    repoUrl: 'https://github.com/sakshamahj2007-ux'
  },
  fashionista: {
    category: 'Web & Apps',
    title: 'FASHIONISTA — Store UI',
    description:
      'Designed and built a responsive fashion e-commerce storefront focused on clean visual merchandising and effortless product discovery. Combines structured CSS Grid and Flexbox layouts with interactive category filtering, featured product showcases, and a streamlined newsletter signup flow.',
    highlights: [
      'Responsive multi-column product catalog with clean card hierarchy and pricing badges.',
      'Structured category browsing layout paired with a dedicated featured collection section.',
      'Mobile-first Flexbox and CSS Grid architecture with an interactive newsletter signup form.'
    ],
    stack: ['HTML5', 'CSS3', 'Flexbox & Grid', 'Responsive UI'],
    liveUrl: 'https://saksham-e-commerce.vercel.app',
    repoUrl: 'https://github.com/sakshamahj2007-ux'
  },
  vanisetu: {
    category: 'Web & Apps',
    title: 'VaniSetu — Live Translation Studio',
    description:
      'Universal real-time translation and accessibility studio built to bridge spoken, visual, and call communication across 496 languages. Combines live speech recognition, client-side Tesseract OCR, bidirectional call translation with a draggable Picture-in-Picture overlay, and a 180° flippable face-to-face split-screen mode.',
    highlights: [
      '4-module communication workspace featuring Live Mic speech-to-speech, Scan Lens OCR, Live Call Translator, and Stranger Bridge.',
      'Client-side camera and image OCR powered by Tesseract.js paired with Web Speech synthesis, speed/pitch controls, and RTL script support.',
      'Draggable floating Picture-in-Picture (PiP) call overlay and 180° top-card flip for across-the-table conversations.'
    ],
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Tesseract.js', 'Web Speech API'],
    liveUrl: '', // Add your deployed Vercel/Render URL here when live
    repoUrl: 'https://github.com/sakshamahj2007-ux'
  }
};

const projectModal = document.getElementById('projectModal');
const modalCat = document.getElementById('modalCat');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalHighlights = document.getElementById('modalHighlights');
const modalStack = document.getElementById('modalStack');
const modalLiveLink = document.getElementById('modalLiveLink');
const modalRepoLink = document.getElementById('modalRepoLink');
const modalCloseTop = document.getElementById('modalCloseTop');
const modalCloseBottom = document.getElementById('modalCloseBottom');

function openProjectModal(key) {
  const data = PROJECTS[key];
  if (!data || !projectModal) return;

  modalCat.textContent = data.category;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;

  modalHighlights.innerHTML = data.highlights
    .map((item) => `<li>${item}</li>`)
    .join('');

  modalStack.innerHTML = data.stack
    .map((tech) => `<span>${tech}</span>`)
    .join('');

  if (data.liveUrl && data.liveUrl !== '#') {
    modalLiveLink.href = data.liveUrl;
    modalLiveLink.style.display = 'inline-flex';
  } else {
    modalLiveLink.removeAttribute('href');
    modalLiveLink.style.display = 'none';
  }

  modalRepoLink.href = data.repoUrl;

  projectModal.classList.add('open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card[data-project]').forEach((card) => {
  card.addEventListener('click', () => openProjectModal(card.dataset.project));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

if (modalCloseTop) modalCloseTop.addEventListener('click', closeProjectModal);
if (modalCloseBottom) modalCloseBottom.addEventListener('click', closeProjectModal);
if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });
}

// Quick Jump Command Palette (Ctrl+K / Cmd+K)
const quickJumpBtn = document.getElementById('quickJumpBtn');
const quickJumpModal = document.getElementById('quickJumpModal');
const jumpCloseBtn = document.getElementById('jumpCloseBtn');
const jumpInput = document.getElementById('jumpInput');
const jumpList = document.getElementById('jumpList');

function openQuickJump() {
  if (!quickJumpModal) return;
  closeProjectModal();
  quickJumpModal.classList.add('open');
  quickJumpModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (jumpInput) {
    jumpInput.value = '';
    filterJumpItems('');
    setTimeout(() => jumpInput.focus(), 20);
  }
}

function closeQuickJump() {
  if (!quickJumpModal) return;
  quickJumpModal.classList.remove('open');
  quickJumpModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function filterJumpItems(query) {
  if (!jumpList) return;
  const q = query.trim().toLowerCase();
  jumpList.querySelectorAll('li').forEach((li) => {
    li.style.display = li.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

if (quickJumpBtn) quickJumpBtn.addEventListener('click', openQuickJump);
if (jumpCloseBtn) jumpCloseBtn.addEventListener('click', closeQuickJump);
if (quickJumpModal) {
  quickJumpModal.addEventListener('click', (e) => {
    if (e.target === quickJumpModal) closeQuickJump();
  });
}

if (jumpInput) {
  jumpInput.addEventListener('input', (e) => filterJumpItems(e.target.value));
}

function copyEmailFeedback(btn) {
  navigator.clipboard?.writeText('saksham.ahj2007@gmail.com');
  if (!btn) return;
  const original = btn.textContent;
  btn.textContent = 'Copied: saksham.ahj2007@gmail.com ✓';
  setTimeout(() => {
    btn.textContent = original;
  }, 2200);
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () => copyEmailFeedback(copyEmailBtn));
}

if (jumpList) {
  jumpList.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const target = btn.dataset.target;
      closeQuickJump();

      if (action === 'scroll' && target) {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      } else if (action === 'project' && target) {
        openProjectModal(target);
      } else if (action === 'copy-email') {
        copyEmailFeedback(copyEmailBtn);
      }
    });
  });
}

// Global Keyboard Shortcuts (Ctrl+K / Cmd+K & Escape)
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (quickJumpModal?.classList.contains('open')) {
      closeQuickJump();
    } else {
      openQuickJump();
    }
  } else if (e.key === 'Escape') {
    closeMenu();
    closeProjectModal();
    closeQuickJump();
  }
});

// Scroll Reveal Observer
const revealEls = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealEls.forEach((el) => observer.observe(el));
}
