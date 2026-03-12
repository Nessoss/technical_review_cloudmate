/**
 * CloudMate — Technical Review Presentation
 * Slide navigation, keyboard controls
 */

(function () {
  'use strict';

  const slides = document.querySelectorAll('.slide');
  const progressFill = document.getElementById('progressFill');
  const slideCounter = document.getElementById('slideCounter');
  const keyboardHint = document.getElementById('keyboardHint');
  const navPrev = document.getElementById('navPrev');
  const navNext = document.getElementById('navNext');

  const totalSlides = slides.length;
  let currentSlide = 0;
  let isAnimating = false;

  // ---- Initialize ----
  function init() {
    slides.forEach((s, i) => {
      s.classList.remove('active', 'exit-left', 'enter-right', 'enter-left');
      if (i === 0) {
        s.classList.add('active');
      }
    });
    updateUI();

    setTimeout(() => {
      keyboardHint.classList.add('hidden');
    }, 5000);
  }

  // ---- Go to slide ----
  function goToSlide(index, direction) {
    if (isAnimating || index === currentSlide || index < 0 || index >= totalSlides) return;
    isAnimating = true;

    const prevSlide = slides[currentSlide];
    const nextSlide = slides[index];

    prevSlide.classList.remove('active');
    prevSlide.classList.add(direction === 'next' ? 'exit-left' : 'exit-right');

    nextSlide.classList.add(direction === 'next' ? 'enter-right' : 'enter-left');
    void nextSlide.offsetWidth;

    nextSlide.classList.remove('enter-right', 'enter-left');
    nextSlide.classList.add('active');

    currentSlide = index;
    updateUI();

    setTimeout(() => {
      prevSlide.classList.remove('exit-left', 'exit-right');
      isAnimating = false;
    }, 550);
  }

  // ---- Jump to slide (no animation) ----
  function jumpToSlide(index) {
    slides.forEach((s) => {
      s.classList.remove('active', 'exit-left', 'exit-right', 'enter-right', 'enter-left');
    });
    slides[index].classList.add('active');
    currentSlide = index;
    updateUI();
  }

  // ---- Update UI ----
  function updateUI() {
    progressFill.style.width = ((currentSlide + 1) / totalSlides) * 100 + '%';
    slideCounter.textContent = (currentSlide + 1) + ' / ' + totalSlides;
    navPrev.style.display = currentSlide === 0 ? 'none' : 'flex';
    navNext.style.display = currentSlide === totalSlides - 1 ? 'none' : 'flex';
  }

  // ---- Navigation ----
  function nextSlideAction() {
    if (currentSlide < totalSlides - 1) goToSlide(currentSlide + 1, 'next');
  }

  function prevSlideAction() {
    if (currentSlide > 0) goToSlide(currentSlide - 1, 'prev');
  }

  // ---- Keyboard ----
  document.addEventListener('keydown', function (e) {
    keyboardHint.classList.add('hidden');
    switch (e.key) {
      case 'ArrowRight':
      case ' ':
      case 'Enter':
        e.preventDefault();
        nextSlideAction();
        break;
      case 'ArrowLeft':
      case 'Backspace':
        e.preventDefault();
        prevSlideAction();
        break;
      case 'f':
      case 'F':
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen();
        }
        break;
    }
  });

  // ---- Touch / Swipe ----
  let touchStartX = 0;

  document.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 60) {
      if (diff > 0) nextSlideAction();
      else prevSlideAction();
    }
  }, { passive: true });

  // ---- Click handlers ----
  navNext.addEventListener('click', nextSlideAction);
  navPrev.addEventListener('click', prevSlideAction);

  // ---- Hash navigation ----
  function handleHash() {
    const hash = window.location.hash;
    if (hash) {
      const num = parseInt(hash.replace('#', ''), 10);
      if (num >= 1 && num <= totalSlides) jumpToSlide(num - 1);
    }
  }

  window.addEventListener('hashchange', handleHash);
  handleHash();
  init();
})();
