/**
 * ============================================================================
 * SAURABH JAIN — PORTFOLIO CONFIGURATION & INTERACTIONS
 * Update PORTFOLIO_CONFIG below to set your live GitHub profile URL.
 * ============================================================================
 */

const PORTFOLIO_CONFIG = {
  githubUrl: 'https://github.com/Saurabh-Jain-31',
  email: 'smhkrjain31@gmail.com',
};

document.addEventListener('DOMContentLoaded', () => {
  applyConfigurableLinks();
  initNavigation();
  initActiveSectionObserver();
  initHeroConsole();
  initProjectFilters();
  initScrollReveal();
  initCursorSpotlight();
  initPlaceholderGuards();
  initResumeCheck();
  initContactForm();
});

/**
 * Populates configurable links (such as GitHub) from PORTFOLIO_CONFIG.
 */
function applyConfigurableLinks() {
  const githubLinks = document.querySelectorAll('[data-config-link="github"]');
  githubLinks.forEach((link) => {
    link.setAttribute('href', PORTFOLIO_CONFIG.githubUrl);
  });

  const cleanLabel = PORTFOLIO_CONFIG.githubUrl.replace(/^https?:\/\//, '');
  document.querySelectorAll('[data-config-label="github"]').forEach((el) => {
    el.textContent = cleanLabel;
  });
}

/**
 * Sticky header scroll styling + accessible mobile navigation drawer.
 */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if (!menuToggle || !mobileDrawer) return;

  const setDrawerState = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !open;
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawerState(!isOpen);
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDrawerState(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) {
      setDrawerState(false);
    }
  });
}

/**
 * Highlights the active navigation link based on the section in view.
 */
function initActiveSectionObserver() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Interactive Hero Spec Console tabs.
 */
function initHeroConsole() {
  const tabs = document.querySelectorAll('.console-tab');
  const output = document.getElementById('console-output');
  if (!tabs.length || !output) return;

  const snippets = {
    stack: `<code><span class="code-dim">// Full-Stack &amp; Realtime Architecture</span>
<span class="code-key">frontend</span>: [<span class="code-str">"React.js"</span>, <span class="code-str">"HTML5"</span>, <span class="code-str">"CSS3"</span>, <span class="code-str">"Vite"</span>],
<span class="code-key">backend</span>:  [<span class="code-str">"Node.js"</span>, <span class="code-str">"Express"</span>, <span class="code-str">"WebSockets"</span>],
<span class="code-key">data</span>:     [<span class="code-str">"MongoDB"</span>, <span class="code-str">"Redis"</span>, <span class="code-str">"MySQL"</span>]</code>`,

    systems: `<code><span class="code-dim">// Computer Vision, AI &amp; Linux Systems</span>
<span class="code-key">vision</span>:  [<span class="code-str">"YOLOv8"</span>, <span class="code-str">"ByteTrack"</span>, <span class="code-str">"DeepFace"</span>],
<span class="code-key">gpuRun</span>:  <span class="code-str">"RTX 4050 · ~15-17 FPS"</span>,
<span class="code-key">systems</span>: [<span class="code-str">"C"</span>, <span class="code-str">"POSIX execvp"</span>, <span class="code-str">"Docker"</span>]</code>`,

    arena: `<code><span class="code-dim">// Verified Hackathon &amp; Competition Milestones</span>
<span class="code-key">quickQuest</span>:  <span class="code-str">"1st / 168 Teams (India Final)"</span>,
<span class="code-key">hackIgnite</span>:  <span class="code-str">"3rd / 50+ Teams (MITS)"</span>,
<span class="code-key">techZephyr</span>:  <span class="code-str">"Top 22 / 1,178 (IIT BBS)"</span></code>`,
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.console;
      if (!snippets[key]) return;

      tabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      output.innerHTML = snippets[key];
    });
  });
}

/**
 * Project category filter buttons.
 */
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      buttons.forEach((btn) => btn.classList.toggle('active', btn === button));

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const matches = filter === 'all' || categories.includes(filter);
        card.hidden = !matches;
      });
    });
  });
}

/**
 * Subtle intersection reveal for cards and timeline entries.
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Subtle cursor spotlight on fine-pointer desktop devices.
 */
function initCursorSpotlight() {
  const spotlight = document.getElementById('cursor-spotlight');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!spotlight || !finePointer || reducedMotion) return;

  document.body.classList.add('has-pointer');
  window.addEventListener(
    'pointermove',
    (event) => {
      spotlight.style.left = `${event.clientX}px`;
      spotlight.style.top = `${event.clientY}px`;
    },
    { passive: true }
  );
}

/**
 * Explains placeholder project repository/demo links cleanly until real URLs are added.
 */
function initPlaceholderGuards() {
  document.querySelectorAll('[data-placeholder-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('http')) return;
      event.preventDefault();
      const label = link.dataset.placeholderLink || 'this link';
      showToast(`Placeholder: add your actual ${label} in index.html when ready.`);
    });
  });

  document.querySelectorAll('[data-config-link="github"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (PORTFOLIO_CONFIG.githubUrl.includes('your-github-username')) {
        event.preventDefault();
        showToast('Configure your GitHub URL in script.js (PORTFOLIO_CONFIG.githubUrl).');
      }
    });
  });
}

/**
 * Checks whether assets/resume.pdf exists before triggering a broken download on Live Server.
 */
function initResumeCheck() {
  const resumeBtn = document.getElementById('resume-download-btn');
  if (!resumeBtn) return;

  resumeBtn.addEventListener('click', async (event) => {
    if (window.location.protocol === 'file:') return;

    try {
      const response = await fetch(resumeBtn.getAttribute('href'), { method: 'HEAD' });
      if (!response.ok) {
        event.preventDefault();
        showToast('Place your resume PDF at portfolio/assets/resume.pdf to enable direct downloads.');
      }
    } catch {
      // Allow browser default behavior if HEAD request is blocked locally
    }
  });
}

/**
 * Static Contact Form Handler:
 * Validates fields and provides honest mailto/clipboard options instead of pretending a server sent an email.
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('form-status');
  if (!form || !statusBox) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      statusBox.className = 'form-status form-status--error';
      statusBox.textContent = 'Please fill in your name, email, subject, and message before continuing.';
      statusBox.hidden = false;
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      statusBox.className = 'form-status form-status--error';
      statusBox.textContent = 'Please enter a valid email address.';
      statusBox.hidden = false;
      return;
    }

    const bodyText = `Hi Saurabh,\n\n${message}\n\nBest regards,\n${name} (${email})`;
    const mailtoHref =
      `mailto:${encodeURIComponent(PORTFOLIO_CONFIG.email)}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(bodyText)}`;

    statusBox.className = 'form-status';
    statusBox.innerHTML = '';

    const infoText = document.createElement('p');
    infoText.textContent =
      `This static site has no backend form service connected. Use the options below to send your message to ${PORTFOLIO_CONFIG.email}:`;

    const actions = document.createElement('div');
    actions.className = 'form-status-actions';

    const mailLink = document.createElement('a');
    mailLink.href = mailtoHref;
    mailLink.className = 'btn btn-primary btn-sm';
    mailLink.textContent = 'Open in Email Client';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-secondary btn-sm';
    copyBtn.textContent = 'Copy Message';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`Subject: ${subject}\n\n${bodyText}`);
        copyBtn.textContent = 'Copied';
      } catch {
        showToast('Unable to copy automatically — please copy your message manually.');
      }
    });

    actions.append(mailLink, copyBtn);
    statusBox.append(infoText, actions);
    statusBox.hidden = false;
  });
}

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}
