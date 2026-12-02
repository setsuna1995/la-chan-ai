(function () {
  'use strict';

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let scrollAnimId = 0;

  function cancelScrollAnimation() {
    if (scrollAnimId) {
      cancelAnimationFrame(scrollAnimId);
      scrollAnimId = 0;
    }
  }

  window.addEventListener('wheel', cancelScrollAnimation, { passive: true });
  window.addEventListener('touchstart', cancelScrollAnimation, { passive: true });

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function smoothScrollToY(targetY, customDuration) {
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destY = Math.min(Math.max(0, Math.round(targetY)), maxY);

    if (prefersReducedMotion()) {
      cancelScrollAnimation();
      window.scrollTo(0, destY);
      return;
    }

    const startY = window.scrollY;
    const delta = destY - startY;
    if (Math.abs(delta) < 2) return;

    cancelScrollAnimation();
    const duration =
      typeof customDuration === 'number'
        ? customDuration
        : Math.min(900, Math.max(540, Math.abs(delta) * 0.42));

    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + delta * eased);
      if (progress < 1) {
        scrollAnimId = requestAnimationFrame(step);
      } else {
        scrollAnimId = 0;
      }
    }

    scrollAnimId = requestAnimationFrame(step);
  }

  function getHeaderOffset() {
    if (window.innerWidth < 768) return 12;
    const nav = document.querySelector('.site-nav');
    return nav ? nav.getBoundingClientRect().height + 14 : 84;
  }

  function pulseSectionArrival(target) {
    const section = target.closest('.page-section') || (target.classList.contains('page-section') ? target : null);
    if (!section || prefersReducedMotion()) return;
    section.classList.remove('is-arrived');
    void section.offsetWidth;
    section.classList.add('is-arrived');
    setTimeout(() => section.classList.remove('is-arrived'), 1500);
  }

  function smoothScrollToElement(target, options = {}) {
    if (!target) return;
    const rect = target.getBoundingClientRect();
    let targetY;
    if (options.block === 'center') {
      targetY = window.scrollY + rect.top - Math.max(24, (window.innerHeight - rect.height) / 2);
    } else {
      targetY = window.scrollY + rect.top - getHeaderOffset();
    }
    smoothScrollToY(targetY, options.duration);
    pulseSectionArrival(target);
  }

  function setupSmoothAnchors() {
    document.addEventListener('click', (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      smoothScrollToElement(target);
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', hash);
      }
    });

    const backTopBtn = document.getElementById('back-to-top');
    if (backTopBtn) {
      backTopBtn.addEventListener('click', () => {
        smoothScrollToY(0, 620);
      });
    }
  }

  function setupScrollChrome() {
    const progressEl = document.getElementById('scroll-progress');
    const navEl = document.querySelector('.site-nav');
    const backTopBtn = document.getElementById('back-to-top');
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl) {
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
        progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (navEl) {
        navEl.classList.toggle('is-scrolled', y > 12);
      }
      if (backTopBtn) {
        backTopBtn.classList.toggle('is-shown', y > 420);
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  function setupScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (sections.length === 0) return;

    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length === 0) return;
        const activeId = `#${visible[0].target.id}`;
        for (const link of navLinks) {
          link.classList.toggle('is-active', link.getAttribute('href') === activeId);
        }
      },
      { threshold: [0.15, 0.35], rootMargin: '-18% 0px -55% 0px' }
    );

    for (const sec of sections) {
      spyObserver.observe(sec);
    }
  }

  function applyAosAttributes() {
    const fadeUpSelectors = [
      '.section-head',
      '.section-desc',
      '.assistant-shell',
      '.qa-visual-banner',
      '.qa-shell',
      '.types-toolbar',
      '.card-panel',
      '.studio-step',
      '.hotline-box',
      '.hotline-visual-chip',
      '.ill-band',
      '.ill-stats',
      '.ab-card',
      '.ab-steps-wrap'
    ];
    for (const sel of fadeUpSelectors) {
      document.querySelectorAll(sel).forEach((el, idx) => {
        if (!el.hasAttribute('data-aos')) {
          el.setAttribute('data-aos', 'fade-up');
          if (sel === '.studio-step') {
            el.setAttribute('data-aos-delay', String((idx % 3) * 150));
          }
        }
      });
    }

    document.querySelectorAll('.poster-card').forEach((card, idx) => {
      if (!card.hasAttribute('data-aos')) {
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', String((idx % 3) * 150));
      }
    });

    document.querySelectorAll('.qa-item').forEach((item, idx) => {
      if (!item.classList.contains('is-entering') && !item.hasAttribute('data-aos')) {
        item.setAttribute('data-aos', 'fade-up');
        item.setAttribute('data-aos-delay', String(Math.min(idx, 5) * 100));
      }
    });

    document.querySelectorAll('.type-card').forEach((card, idx) => {
      if (!card.hasAttribute('data-aos')) {
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', String((idx % 3) * 150));
      }
    });
  }

  let aosInitialized = false;
  let mirrorObserver = null;

  function observeAosMirror() {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    if (mirrorObserver) mirrorObserver.disconnect();
    mirrorObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
            entry.target.classList.add('is-faded-past');
          } else {
            entry.target.classList.remove('is-faded-past');
          }
        }
      },
      { rootMargin: '-6% 0px -4% 0px', threshold: [0, 0.14] }
    );
    document.querySelectorAll('[data-aos]').forEach((el) => {
      mirrorObserver.observe(el);
    });
  }

  function refreshAOS() {
    applyAosAttributes();
    if (typeof window.AOS === 'undefined') return;

    if (!aosInitialized) {
      aosInitialized = true;
      window.AOS.init({
        duration: 1000,
        easing: 'ease-out-cubic',
        once: false,
        mirror: true,
        offset: 60,
        disable: prefersReducedMotion
      });
    } else if (typeof window.AOS.refreshHard === 'function') {
      window.AOS.refreshHard();
    } else if (typeof window.AOS.refresh === 'function') {
      window.AOS.refresh();
    }
    observeAosMirror();
  }

  let didCount = false;

  function animateCounters() {
    if (didCount || prefersReducedMotion()) return;
    const nodes = [...document.querySelectorAll('.hero-facts .stat-num')];
    if (nodes.length === 0) return;
    didCount = true;

    const targets = nodes
      .map((node) => {
        const text = (node.textContent || '').trim();
        const match = text.match(/^(\d+)(.*)$/);
        if (!match) return null;
        return { node, end: Number(match[1]), suffix: match[2] };
      })
      .filter(Boolean);

    if (targets.length === 0) return;
    const duration = 1100;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      for (const item of targets) {
        const current = progress >= 1 ? item.end : Math.max(1, Math.round(item.end * eased));
        item.node.textContent = `${current}${item.suffix}`;
      }
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  function burstConfetti(anchorEl) {
    if (prefersReducedMotion()) return true;
    if (typeof window.confetti !== 'function') return false;

    let origin = { x: 0.5, y: 0.6 };
    if (anchorEl && typeof anchorEl.getBoundingClientRect === 'function') {
      const rect = anchorEl.getBoundingClientRect();
      origin = {
        x: Math.min(0.95, Math.max(0.05, (rect.left + rect.width / 2) / window.innerWidth)),
        y: Math.min(0.95, Math.max(0.05, (rect.top + rect.height / 2) / window.innerHeight))
      };
    }

    const colors = ['#1D4ED8', '#0EA5E9', '#10B981', '#F59E0B', '#E11D48'];
    window.confetti({
      particleCount: 42,
      spread: 68,
      startVelocity: 32,
      origin,
      colors,
      disableForReducedMotion: true
    });
    setTimeout(() => {
      if (typeof window.confetti === 'function') {
        window.confetti({
          particleCount: 24,
          spread: 95,
          startVelocity: 24,
          decay: 0.92,
          origin,
          colors,
          disableForReducedMotion: true
        });
      }
    }, 160);
    return true;
  }

  function boot() {
    setupSmoothAnchors();
    setupScrollChrome();
    setupScrollSpy();
    refreshAOS();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.LTVMotion = {
    smoothScrollToY,
    smoothScrollToElement,
    refreshAOS,
    animateCounters,
    burstConfetti
  };
})();
