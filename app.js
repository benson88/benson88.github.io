/**
 * Beckham Motel — Progressive Enhancement UI Interactions
 * Accessible mobile navigation, room gallery switcher, and native <dialog> lightbox.
 */
(() => {
  'use strict';

  // 1. Mobile Navigation Drawer
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.querySelector('#primary-nav');

  if (navToggle && primaryNav) {
    const closeNav = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', '開啟主選單');
      primaryNav.classList.remove('is-open');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.setAttribute('aria-label', !isOpen ? '關閉主選單' : '開啟主選單');
      primaryNav.classList.toggle('is-open', !isOpen);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        primaryNav.classList.contains('is-open') &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav();
      }
    });
  }

  // 2. Room Photo Gallery Switcher (click, keyboard, and pointer-friendly)
  const galleries = document.querySelectorAll('[data-gallery]');
  galleries.forEach((gallery) => {
    const mainImg = gallery.querySelector('[data-gallery-main]');
    const thumbButtons = gallery.querySelectorAll('[data-gallery-thumb]');
    if (!mainImg || thumbButtons.length === 0) return;

    const activateThumb = (btn) => {
      const nextSrc = btn.getAttribute('data-src');
      const nextAlt = btn.getAttribute('data-alt');
      if (nextSrc) {
        mainImg.src = nextSrc;
      }
      if (nextAlt) {
        mainImg.alt = nextAlt;
      }
      thumbButtons.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle('is-active', isCurrent);
        item.setAttribute('aria-pressed', String(isCurrent));
      });
    };

    thumbButtons.forEach((btn) => {
      btn.addEventListener('click', () => activateThumb(btn));
    });
  });

  // 3. Native <dialog> Image Lightbox
  const lightbox = document.querySelector('#image-lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    document.querySelectorAll('[data-lightbox-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const targetImg =
          trigger.querySelector('img') ||
          trigger.closest('[data-gallery]')?.querySelector('[data-gallery-main]');
        const src = trigger.getAttribute('data-lightbox-src') || targetImg?.src;
        const alt = trigger.getAttribute('data-lightbox-alt') || targetImg?.alt || '圖片預覽';

        if (!src || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        if (lightboxCaption) {
          lightboxCaption.textContent = alt;
        }
        lightbox.showModal();
      });
    });

    closeBtn?.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }
})();
