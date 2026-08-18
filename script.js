const FORM_API_ENDPOINT = "";
/**
 * CASA ELITE CONSULTANCY FZE LLC — OFFICIAL JAVASCRIPT
 * Vanilla JS ES6+ — Lightweight, Robust, Accessible, and High-Performance
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DYNAMIC COPYRIGHT YEAR
     ------------------------------------------------------------------------ */
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. STICKY HEADER & SCROLL SPY
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id], main > section');

  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    // Header shadow transition
    if (siteHeader) {
      if (scrollY > 30) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollY > 450) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Scroll spy for navigation links
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${currentSectionId}`) {
          link.classList.add('active');
        } else if (href.startsWith('#')) {
          link.classList.remove('active');
        }
      });
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // Back to top smooth scroll
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. ADAPTIVE MOBILE DRAWER NAVIGATION
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileOverlay = document.getElementById('mobileOverlay');

  const openMobileMenu = () => {
    if (mobileNav && mobileOverlay && hamburgerBtn) {
      mobileNav.classList.add('open');
      mobileOverlay.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  };

  const closeMobileMenu = () => {
    if (mobileNav && mobileOverlay && hamburgerBtn) {
      mobileNav.classList.remove('open');
      mobileOverlay.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openMobileMenu);
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeMobileMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close mobile drawer when clicking any mobile nav link
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-footer a');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     4. ANIMATED METRICS COUNTERS
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll('.counter');
  let hasAnimatedCounters = false;

  const runCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1800; // ms
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing: easeOutExpo
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = Math.floor(ease * target);
        
        counter.textContent = currentVal;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target;
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const counterSection = document.querySelector('.trust-strip-section');
  if (counterSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimatedCounters) {
          hasAnimatedCounters = true;
          runCounters();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(counterSection);
  } else {
    runCounters();
  }

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other accordion items for clean UX
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherTrigger = otherItem.querySelector('.faq-trigger');
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
          trigger.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  /* ------------------------------------------------------------------------
     6. CONSULTATION ENQUIRY FORM VALIDATION & HANDLING
     ------------------------------------------------------------------------ */
  const form = document.getElementById('consultationForm');
  const submitBtn = document.getElementById('submitBtn');
  const successAlert = document.getElementById('formSuccessAlert');
  const errorAlert = document.getElementById('formErrorAlert');

  if (form) {
    const inputs = form.querySelectorAll('input, select, textarea');

    // Clear error on input change
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group') || input.closest('.checkbox-group');
        if (group) group.classList.remove('has-error');
        if (errorAlert) errorAlert.classList.add('d-none');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate required fields
      const fullName = document.getElementById('fullName');
      const companyName = document.getElementById('companyName');
      const businessEmail = document.getElementById('businessEmail');
      const phoneNumber = document.getElementById('phoneNumber');
      const serviceInterest = document.getElementById('serviceInterest');
      const challengeDesc = document.getElementById('challengeDescription');
      const consentCheck = document.getElementById('consentCheck');

      // Helper validation function
      const validateField = (element, condition) => {
        const group = element.closest('.form-group') || element.closest('.checkbox-group');
        if (!condition) {
          if (group) group.classList.add('has-error');
          isValid = false;
        } else {
          if (group) group.classList.remove('has-error');
        }
      };

      // Full Name Check
      validateField(fullName, fullName && fullName.value.trim().length >= 2);

      // Company Name Check
      validateField(companyName, companyName && companyName.value.trim().length >= 2);

      // Email Check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      validateField(businessEmail, businessEmail && emailRegex.test(businessEmail.value.trim()));

      // Phone Check
      const phoneRegex = /^[\d\s\+\-\(\)]{7,20}$/;
      validateField(phoneNumber, phoneNumber && phoneRegex.test(phoneNumber.value.trim()));

      // Service Select Check
      validateField(serviceInterest, serviceInterest && serviceInterest.value !== '');

      // Challenge Desc Check
      validateField(challengeDesc, challengeDesc && challengeDesc.value.trim().length >= 5);

      // Consent Checkbox
      validateField(consentCheck, consentCheck && consentCheck.checked);

      if (!isValid) {
        if (errorAlert) {
          errorAlert.classList.remove('d-none');
          errorAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }

      // Simulate submission state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Processing Consultation...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
      }

      // Smooth simulated network response
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Send My Enquiry</span> <i class="fa-solid fa-paper-plane"></i>`;
        }

        if (successAlert) {
          successAlert.classList.remove('d-none');
          form.reset();
          successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 1200);
    });
  }

  /* ------------------------------------------------------------------------
     7. LEGAL POLICY MODALS
     ------------------------------------------------------------------------ */
  const legalButtons = document.querySelectorAll('[data-modal]');
  const modals = document.querySelectorAll('.modal');
  const closeButtons = document.querySelectorAll('[data-close-modal]');

  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeModal = (modal) => {
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  };

  legalButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-modal');
      openModal(modalId);
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      closeModal(modal);
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        if (modal.classList.contains('open')) {
          closeModal(modal);
        }
      });
    }
  });

});

/* CASA ELITE PREMIUM MOTION ENGINE */
(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function split(){document.querySelectorAll('.hero h1,.home-hero h1,.hero-title,.home-hero .hero-title').forEach(t=>{if(t.dataset.ceSplit)return;let a=t.textContent.trim().split(/\s+/);if(!a.length)return;t.innerHTML=a.map((w,i)=>`<span class="ce-word" style="--i:${i}">${w}</span>`).join(' ');t.dataset.ceSplit=1})}
function setup(){document.querySelectorAll('main>section,.section,.service-card,.service-item,.industry-card,.industry-item,.why-us-item,.value-card,.case-study,.testimonial,.team-card,.about-card').forEach(e=>e.classList.add('ce-reveal'));
document.querySelectorAll('.services-grid,.industries-grid,.team-grid,.values-grid,.why-us-list,.stats,.hero-stats,.trust-strip').forEach(e=>e.classList.add('ce-stagger'));
document.querySelectorAll('a,button').forEach(e=>{if(/learn more|talk to|explore|contact|start|read case|view all|send/i.test(e.textContent))e.classList.add('ce-motion-button')});
document.querySelectorAll('a,button').forEach(e=>{let s=e.querySelector('span');if(s&&/[→›]/.test(s.textContent))s.classList.add('ce-arrow')});
document.querySelectorAll('img').forEach(i=>{if(!i.closest('.hero,.home-hero')&&i.parentElement)i.parentElement.classList.add('ce-image-reveal')});
document.querySelectorAll('.stats strong,.hero-stats strong,.trust-strip strong,.stat-number').forEach(e=>e.classList.add('ce-stat-number'))}
function reveal(){let es=document.querySelectorAll('.ce-reveal,.ce-stagger');if(reduce){es.forEach(e=>e.classList.add('ce-visible'));return}if(!('IntersectionObserver'in window)){es.forEach(e=>e.classList.add('ce-visible'));return}let io=new IntersectionObserver(x=>x.forEach(a=>{if(a.isIntersecting){a.target.classList.add('ce-visible');io.unobserve(a.target)}}),{threshold:.14,rootMargin:'0px 0px -8% 0px'});es.forEach(e=>io.observe(e))}
function count(){if(reduce||!('IntersectionObserver'in window))return;document.querySelectorAll('.ce-stat-number').forEach(e=>{let m=e.textContent.trim().match(/^(\d+)(.*)$/);if(!m||e.dataset.counted)return;e.dataset.counted=1;let n=+m[1],s=m[2],io=new IntersectionObserver(x=>{if(!x[0].isIntersecting)return;let st=performance.now();let tick=now=>{let p=Math.min(1,(now-st)/750),q=1-Math.pow(1-p,3);e.textContent=Math.round(n*q)+s;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);io.disconnect()},{threshold:.7});io.observe(e)})}
addEventListener('DOMContentLoaded',()=>{split();setup();reveal();count()})})();


/* =========================================================
   BATCH 08 — REPLAYABLE SCROLL MOTION ENGINE
   ========================================================= */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function prepareWordPopHeadings() {
    const headings = document.querySelectorAll(
      '.hero-section.hero-fullbleed h1, main h2, main h3'
    );

    headings.forEach((heading) => {
      if (heading.dataset.ceWordsPrepared === '1') return;

      const text = heading.textContent.trim();
      if (!text || text.length > 160) return;

      const words = text.split(/\s+/);
      heading.innerHTML = words.map((word, index) =>
        `<span class="ce-pop-word" style="--ce-word-index:${index}">${word}</span>`
      ).join(' ');

      heading.classList.add('ce-pop-heading');
      heading.dataset.ceWordsPrepared = '1';
    });
  }

  function prepareElements() {
    const revealSelectors = [
      '.intro-section',
      '.about-section',
      '.services-section',
      '.industries-section',
      '.why-section',
      '.values-section',
      '.case-studies-section',
      '.faq-section',
      '.contact-section',
      'main > section'
    ];

    const seen = new Set();

    revealSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add('ce-scroll-reveal');
      });
    });

    /* Cards — use the existing common card classes where present. */
    document.querySelectorAll(
      '.service-card, .service-item, .industry-card, .industry-item, ' +
      '.value-card, .why-card, .case-study-card, .team-card, ' +
      '.testimonial-card, .faq-item'
    ).forEach((el) => {
      el.classList.add('ce-hover-card');
      el.classList.add('ce-scroll-reveal');
    });

    /* Grid/list stagger. */
    document.querySelectorAll(
      '.services-grid, .industries-grid, .values-grid, .team-grid, ' +
      '.why-grid, .case-studies-grid, .stats-grid'
    ).forEach((grid) => {
      grid.classList.add('ce-stagger-children');
      Array.from(grid.children).forEach((child, index) => {
        child.style.setProperty('--ce-child-index', index);
      });
    });

    /* Buttons and text links. */
    document.querySelectorAll('a, button').forEach((el) => {
      const text = (el.textContent || '').trim();
      if (/explore|talk to|learn more|view|contact|start|send|choose/i.test(text)) {
        el.classList.add('ce-hover-button');
      }

      const arrow = el.querySelector('span, i');
      if (arrow && /[→›➜]/.test(arrow.textContent || '')) {
        arrow.classList.add('ce-motion-arrow');
      }
    });

    /* Images, excluding the full hero background. */
    document.querySelectorAll('main img').forEach((img) => {
      if (img.closest('.hero-section.hero-fullbleed')) return;
      const parent = img.parentElement;
      if (parent) {
        parent.classList.add('ce-image-motion');
        parent.classList.add('ce-scroll-reveal');
      }
    });
  }

  function observeReplayableMotion() {
    const targets = document.querySelectorAll(
      '.ce-scroll-reveal, .ce-pop-heading, .ce-stagger-children'
    );

    if (!targets.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('ce-in-view'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        /*
          IMPORTANT:
          We deliberately REMOVE ce-in-view when the element leaves
          the viewport. When it enters again, the class is added again,
          replaying the animation without a page refresh.
        */
        if (entry.isIntersecting) {
          entry.target.classList.remove('ce-in-view');

          /*
            Force a clean animation cycle before re-adding the class.
            requestAnimationFrame ensures the browser registers the
            class removal first.
          */
          requestAnimationFrame(() => {
            entry.target.classList.add('ce-in-view');
          });
        } else {
          entry.target.classList.remove('ce-in-view');
        }
      });
    }, {
      threshold: 0.14,
      rootMargin: '0px 0px -8% 0px'
    });

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    prepareWordPopHeadings();
    prepareElements();
    observeReplayableMotion();
  });
})();


/* =========================================================
   BATCH 09 — REPLAYABLE HEADING + PARAGRAPH ENGINE
   ========================================================= */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function prepareTypographyMotion() {
    const headings = document.querySelectorAll(
      'main h1, main h2, main h3'
    );

    headings.forEach((heading) => {
      if (heading.dataset.ceTypographyPrepared === '1') return;

      /* Don't touch empty headings or very long text blocks. */
      const text = heading.textContent.trim();
      if (!text || text.length > 180) return;

      const words = text.split(/\s+/);

      heading.innerHTML = words.map((word, index) =>
        `<span class="ce-pop-word" style="--ce-word-index:${index}">${word}</span>`
      ).join(' ');

      heading.classList.add('ce-heading-reveal', 'ce-pop-heading');
      heading.dataset.ceTypographyPrepared = '1';
    });

    /*
      Paragraphs are intentionally animated separately from their
      headings so the heading lands first and the copy follows.
    */
    document.querySelectorAll('main p').forEach((paragraph) => {
      if (paragraph.dataset.ceTypographyPrepared === '1') return;

      if (!paragraph.textContent.trim()) return;

      paragraph.classList.add('ce-paragraph-reveal');
      paragraph.dataset.ceTypographyPrepared = '1';
    });
  }

  function observeTypographyMotion() {
    const targets = document.querySelectorAll(
      '.ce-heading-reveal, .ce-paragraph-reveal'
    );

    if (!targets.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('ce-text-in-view'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          /*
            Remove first so the browser can replay the transition
            when the user scrolls back to the same section.
          */
          entry.target.classList.remove('ce-text-in-view');

          requestAnimationFrame(() => {
            entry.target.classList.add('ce-text-in-view');
          });
        } else {
          entry.target.classList.remove('ce-text-in-view');
        }
      });
    }, {
      threshold: 0.18,
      rootMargin: '0px 0px -10% 0px'
    });

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    prepareTypographyMotion();
    observeTypographyMotion();
  });
})();



/* =========================================================
   BATCH 14 — ROBUST REPLAYABLE TYPOGRAPHY MOTION
   ========================================================= */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function wrapTextNodes(element) {
    const walker = document.createTreeWalker(
      element,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          if (node.parentElement && node.parentElement.classList.contains('ce-scroll-word')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    let wordIndex = 0;
    nodes.forEach(node => {
      const frag = document.createDocumentFragment();
      const parts = node.nodeValue.split(/(\s+)/);

      parts.forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'ce-scroll-word';
          span.style.setProperty('--ce-word', wordIndex++);
          span.textContent = part;
          frag.appendChild(span);
        }
      });

      node.parentNode.replaceChild(frag, node);
    });
  }

  function prepare() {
    document.querySelectorAll('main h1, main h2, main h3').forEach(el => {
      if (el.dataset.ceBatch14 === '1') return;
      el.classList.add('ce-scroll-heading');
      wrapTextNodes(el);
      el.dataset.ceBatch14 = '1';
    });

    document.querySelectorAll('main p').forEach(el => {
      if (el.dataset.ceBatch14 === '1') return;
      if (!el.textContent.trim()) return;
      el.classList.add('ce-scroll-paragraph');
      el.dataset.ceBatch14 = '1';
    });

    document.querySelectorAll(
      'main .service-card, main .service-item, main .industry-card, ' +
      'main .industry-item, main .value-card, main .why-card, ' +
      'main .case-study-card, main .faq-item, main .team-card'
    ).forEach(el => {
      if (el.dataset.ceBatch14 === '1') return;
      el.classList.add('ce-scroll-fade');
      el.dataset.ceBatch14 = '1';
    });
  }

  function observe() {
    const items = document.querySelectorAll(
      '.ce-scroll-heading, .ce-scroll-paragraph, .ce-scroll-fade'
    );

    if (!items.length) return;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('ce-visible'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          /* Reset, then replay on the next paint. */
          entry.target.classList.remove('ce-visible');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              entry.target.classList.add('ce-visible');
            });
          });
        } else {
          entry.target.classList.remove('ce-visible');
        }
      });
    }, {
      threshold: 0.16,
      rootMargin: '0px 0px -10% 0px'
    });

    items.forEach(el => io.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    prepare();
    observe();
  });
})();
