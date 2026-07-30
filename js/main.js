/* ===================================
   稲空 DogCafe - Main JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===================================
  // HEADER SCROLL EFFECT
  // ===================================
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ===================================
  // HAMBURGER MENU
  // ===================================
  const hamburger = document.querySelector('.hamburger');
  const navMobile = document.querySelector('.nav-mobile');

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      navMobile.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMobile.contains(e.target)) {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // ===================================
  // MENU TABS & SLIDER
  // ===================================
  const tabBtns = document.querySelectorAll('.menu-tab-btn');
  const sliderWraps = document.querySelectorAll('.menu-slider-wrap');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      // Update active tab button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show corresponding slider
      sliderWraps.forEach(wrap => {
        wrap.classList.toggle('active', wrap.dataset.menu === target);
      });
    });
  });

  // Initialize each slider
  sliderWraps.forEach(wrap => {
    const slides = wrap.querySelectorAll('.menu-slide-img');
    const prevBtn = wrap.querySelector('.menu-arrow-prev');
    const nextBtn = wrap.querySelector('.menu-arrow-next');
    const pageInfo = wrap.querySelector('.menu-page-info');
    let current = 0;

    const showSlide = (index) => {
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      if (pageInfo) {
        pageInfo.textContent = `${index + 1} / ${slides.length}`;
      }
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === slides.length - 1;
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (current > 0) { current--; showSlide(current); }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (current < slides.length - 1) { current++; showSlide(current); }
      });
    }

    showSlide(0);
  });

  // ===================================
  // SCROLL FADE-IN ANIMATION
  // ===================================
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  }

  // ===================================
  // ACTIVE NAV LINK HIGHLIGHT
  // ===================================
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-desktop a, .nav-mobile a').forEach(link => {
    if (link.getAttribute('href') === currentPath.split('/').pop() ||
        (currentPath.endsWith('/') && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ===================================
  // RANDOM FOOTPRINT GENERATION SYSTEM
  // ===================================
  const sections = document.querySelectorAll('.section, .menu-section, .guide-section');
  const footer = document.querySelector('.site-footer');
  const pawImages = ['img/足跡.png', 'img/足跡2.png', 'img/足跡3.png'];

  // セクションにそれぞれ15個生成 (計150個)
  sections.forEach(section => {
    generatePaws(section, 15);
  });

  // フッターに20個生成
  if (footer) {
    generatePaws(footer, 20);
  }

  // 生成用共通関数
  function generatePaws(parent, count) {
    for (let i = 0; i < count; i++) {
      const paw = document.createElement('div');
      paw.className = 'paw-decor-generated';

      const randomImg = pawImages[Math.floor(Math.random() * pawImages.length)];
      paw.style.backgroundImage = `url('${randomImg}')`;

      const left = Math.random() * 90 + 5;
      const top = Math.random() * 90 + 5;

      const size = Math.floor(Math.random() * 30) + 30; // 30px〜60px
      const rotate = Math.floor(Math.random() * 360);
      const opacity = (Math.random() * 0.08 + 0.08).toFixed(3); // 8%〜16%

      paw.style.left = `${left}%`;
      paw.style.top = `${top}%`;
      paw.style.width = `${size}px`;
      paw.style.height = `${size}px`;
      paw.style.transform = `rotate(${rotate}deg)`;
      paw.style.opacity = opacity;

      // フッター（.site-footer）や bg-tiffany（青背景）の場合は、フィルターなし（白い足跡）
      // それ以外の白背景セクションは、CSSでフィルターをかけてロゴカラーにする
      if (parent.classList.contains('bg-tiffany') || parent.classList.contains('site-footer')) {
        paw.style.filter = 'none';
      } else {
        paw.style.filter = 'invert(59%) sepia(93%) saturate(1478%) hue-rotate(143deg) brightness(97%) contrast(101%)';
      }

      parent.appendChild(paw);
    }
  }

});
