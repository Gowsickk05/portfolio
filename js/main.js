/**
 * FUTURISTIC LUXURY DIGITAL MARKETING PORTFOLIO - GOWSICK K
 * Interactive Logic: Particles, 3D Tilt, ScrollSpy, SVG Gauges, Modals & Toast
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DYNAMIC YEAR
  // --------------------------------------------------------------------------
  const currentYearEl = document.getElementById('current-year');
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 2. AMBIENT PARTICLE CONSTELLATION CANVAS
  // --------------------------------------------------------------------------
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let particles = [];
    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 65);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 1.8 + 0.6;
        this.alpha = Math.random() * 0.5 + 0.2;
        this.gold = Math.random() > 0.4;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        if (this.gold) {
          ctx.fillStyle = `rgba(255, 193, 7, ${this.alpha})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#FFC107';
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha * 0.6})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function connectParticles() {
      const maxDist = 120;
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.15;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 193, 7, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    let animationFrameId;
    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      connectParticles();
      animationFrameId = requestAnimationFrame(animateParticles);
    }

    animateParticles();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }

  // --------------------------------------------------------------------------
  // 3. MOUSE SPOTLIGHT GLOW TRACKER
  // --------------------------------------------------------------------------
  const cursorGlow = document.getElementById('cursor-glow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function renderCursorGlow() {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;
      cursorGlow.style.left = `${currentX}px`;
      cursorGlow.style.top = `${currentY}px`;
      requestAnimationFrame(renderCursorGlow);
    }
    renderCursorGlow();
  }

  // --------------------------------------------------------------------------
  // 4. INTERACTIVE 3D TILT EFFECT
  // --------------------------------------------------------------------------
  const tiltElements = document.querySelectorAll('.tilt-element');
  tiltElements.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  // --------------------------------------------------------------------------
  // 5. SCROLL REVEAL OBSERVER
  // --------------------------------------------------------------------------
  const revealItems = document.querySelectorAll('.reveal-item');
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  // --------------------------------------------------------------------------
  // 6. SCROLLSPY & SIDEBAR NAVIGATION SYNC
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.sidebar-nav .nav-link, .drawer-nav .drawer-link');

  function updateActiveNavLink() {
    let scrollY = window.pageYOffset;
    let currentSectionId = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 180;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href').substring(1);
        if (href === currentSectionId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // --------------------------------------------------------------------------
  // 7. COUNTER ANIMATION FOR NUMBERS
  // --------------------------------------------------------------------------
  const counters = document.querySelectorAll('[data-counter]');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          counters.forEach((counter) => {
            const target = parseInt(counter.getAttribute('data-counter'), 10);
            const duration = 1600;
            const startTime = performance.now();

            function updateCount(currentTime) {
              const elapsed = currentTime - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeProgress = 1 - Math.pow(1 - progress, 3);
              const currentVal = Math.floor(easeProgress * target);

              counter.textContent = `${currentVal}+`;

              if (progress < 1) {
                requestAnimationFrame(updateCount);
              } else {
                counter.textContent = `${target}+`;
              }
            }

            requestAnimationFrame(updateCount);
          });
        }
      });
    },
    { threshold: 0.2 }
  );

  const heroStatsStrip = document.querySelector('.hero-stats-strip');
  if (heroStatsStrip) counterObserver.observe(heroStatsStrip);

  // --------------------------------------------------------------------------
  // 8. SKILLS PROGRESS BARS & CIRCULAR SVG GAUGES ANIMATION
  // --------------------------------------------------------------------------
  const expertiseSection = document.getElementById('expertise');
  if (expertiseSection) {
    const expertiseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate linear progress bars
            const progressBars = document.querySelectorAll('.skill-bar-progress');
            progressBars.forEach((bar) => bar.classList.add('animated'));

            // Animate circular SVG gauges
            const circleEnglish = document.getElementById('circle-english');
            const circleTamil = document.getElementById('circle-tamil');

            // Circumference for r=50 is 2 * PI * 50 = 314.159
            const circumference = 314.16;

            if (circleEnglish) {
              // 90% -> strokeDashoffset = circumference * (1 - 0.90) = 31.416
              circleEnglish.style.strokeDashoffset = (circumference * (1 - 0.9)).toString();
            }

            if (circleTamil) {
              // 95% -> strokeDashoffset = circumference * (1 - 0.95) = 15.708
              circleTamil.style.strokeDashoffset = (circumference * (1 - 0.95)).toString();
            }

            expertiseObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    expertiseObserver.observe(expertiseSection);
  }

  // --------------------------------------------------------------------------
  // 9. MOBILE DRAWER NAVIGATION
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);

  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // --------------------------------------------------------------------------
  // 10. RESUME MODAL HANDLER
  // --------------------------------------------------------------------------
  const resumeModal = document.getElementById('resume-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCloseFooterBtn = document.getElementById('modal-close-footer-btn');
  const previewButtons = [
    document.getElementById('hero-preview-resume-btn'),
    document.getElementById('btn-preview-resume-sidebar'),
  ];

  function openResumeModal() {
    if (resumeModal) {
      resumeModal.classList.add('open');
      resumeModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeResumeModal() {
    if (resumeModal) {
      resumeModal.classList.remove('open');
      resumeModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  previewButtons.forEach((btn) => {
    if (btn) btn.addEventListener('click', openResumeModal);
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeResumeModal);
  if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', closeResumeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeResumeModal);

  // --------------------------------------------------------------------------
  // 11. CASE STUDY MODAL & DYNAMIC DETAILS
  // --------------------------------------------------------------------------
  const caseStudiesData = {
    seo: {
      title: 'E-Commerce SEO Growth Campaign',
      category: 'Organic Search Engine Optimization',
      image: 'assets/project-seo.jpg',
      overview:
        'Engineered a comprehensive organic ranking turnaround for an e-commerce retail store struggling with flat organic search traffic and crawl inefficiencies.',
      metrics: [
        { val: '+152%', label: 'Organic Traffic Increase' },
        { val: '+89%', label: 'Top 3 Keyword Rankings' },
        { val: '24.1%', label: 'Revenue Growth (Q3)' },
        { val: '78.5', label: 'Visibility Score' },
      ],
      strategy: [
        'Executed in-depth technical audit eliminating 400+ redirect chains and 404 indexing errors.',
        'Overhauled commercial search intent pages with optimized schema structured data and topic clusters.',
        'Built 45+ high-authority domain editorial backlinks in the lifestyle and luxury retail niche.',
        'Accelerated Core Web Vitals resulting in 0.8s Faster Largest Contentful Paint (LCP).',
      ],
    },
    googleads: {
      title: 'Google Ads Lead Generation Campaign',
      category: 'PPC & Performance Marketing',
      image: 'assets/project-googleads.jpg',
      overview:
        'Architected high-intent Google Search and Performance Max campaigns targeting qualified corporate leads while reducing wasted spend.',
      metrics: [
        { val: '+214%', label: 'Lead Conversion Rate' },
        { val: '-32%', label: 'Cost Per Acquisition (CPA)' },
        { val: '14.2K', label: 'Qualified Leads Generated' },
        { val: '4.9%', label: 'Average CTR' },
      ],
      strategy: [
        'Deployed strict single-theme ad groups (STAGs) and sculpted extensive negative keyword lists.',
        'Created custom mobile-optimized landing pages with dynamic headline insertion.',
        'Implemented value-based smart bidding using offline conversion tracking integration.',
        'Scaled budget selectively into peak-converting geo-locations and search hour windows.',
      ],
    },
    brand: {
      title: 'Brand Awareness & Engagement Campaign',
      category: 'Meta & Multi-Channel Social Growth',
      image: 'assets/project-brand.jpg',
      overview:
        'Spearheaded a dynamic social media brand awareness drive combining high-velocity video reels, influencer collaborations, and precision audience retargeting.',
      metrics: [
        { val: '+180%', label: 'Total Reach Expansion' },
        { val: '+95%', label: 'Engagement Rate Surge' },
        { val: '21.8M', label: 'Organic Impressions' },
        { val: '1.4M', label: 'New Brand Followers' },
      ],
      strategy: [
        'Produced short-form narrative videos tailored for Instagram Reels and TikTok algorithms.',
        'Tested 30+ creative variations weekly with automated budget reallocation to top performers.',
        'Created high-conversion custom retargeting sequences for video viewers and profile engagers.',
        'Partnered with niche industry creators to drive authentic brand endorsements.',
      ],
    },
  };

  const caseStudyModal = document.getElementById('case-study-modal');
  const csModalBackdrop = document.getElementById('cs-modal-backdrop');
  const csModalCloseBtn = document.getElementById('cs-modal-close-btn');
  const csTitle = document.getElementById('cs-title');
  const csCategory = document.getElementById('cs-category');
  const csContent = document.getElementById('cs-content');
  const viewProjectButtons = document.querySelectorAll('.view-project-btn');

  function openCaseStudy(projectId) {
    const data = caseStudiesData[projectId];
    if (!data) return;

    csTitle.textContent = data.title;
    csCategory.textContent = data.category;

    let metricsHtml = data.metrics
      .map(
        (m) => `
      <div class="metric-item">
        <span class="metric-val text-gold">${m.val}</span>
        <span class="metric-label">${m.label}</span>
      </div>
    `
      )
      .join('');

    let strategyHtml = data.strategy
      .map(
        (s) => `
      <li style="display: flex; gap: 10px; margin-bottom: 8px; color: #CBD5E1; font-size: 0.9rem;">
        <i class="fa-solid fa-circle-check text-gold" style="margin-top: 4px;"></i>
        <span>${s}</span>
      </li>
    `
      )
      .join('');

    csContent.innerHTML = `
      <div style="padding: 10px 14px;">
        <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 20px; border: 1px solid rgba(255,193,7,0.2);">
        
        <h4 style="color: #fff; font-size: 1.15rem; margin-bottom: 8px;">Executive Summary</h4>
        <p style="color: #94A3B8; font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px;">${data.overview}</p>
        
        <h4 style="color: #fff; font-size: 1.15rem; margin-bottom: 12px;">Key Growth Metrics</h4>
        <div class="project-metrics" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 24px;">
          ${metricsHtml}
        </div>
        
        <h4 style="color: #fff; font-size: 1.15rem; margin-bottom: 12px;">Strategic Execution</h4>
        <ul style="list-style: none; padding: 0; margin-bottom: 24px;">
          ${strategyHtml}
        </ul>

        <div style="text-align: right;">
          <a href="#contact" class="btn btn-gold btn-sm" onclick="document.getElementById('case-study-modal').classList.remove('open'); document.body.style.overflow='';">
            <span>Inquire About Similar Campaign</span> <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    `;

    caseStudyModal.classList.add('open');
    caseStudyModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseStudy() {
    if (caseStudyModal) {
      caseStudyModal.classList.remove('open');
      caseStudyModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  viewProjectButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const proj = btn.getAttribute('data-project');
      openCaseStudy(proj);
    });
  });

  if (csModalCloseBtn) csModalCloseBtn.addEventListener('click', closeCaseStudy);
  if (csModalBackdrop) csModalBackdrop.addEventListener('click', closeCaseStudy);

  // Close modals on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResumeModal();
      closeCaseStudy();
    }
  });

  // --------------------------------------------------------------------------
  // 12. TOAST NOTIFICATION UTILITY
  // --------------------------------------------------------------------------
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, icon = 'fa-solid fa-circle-check') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideInToast 0.35s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards';
      setTimeout(() => toast.remove(), 350);
    }, 3800);
  }

  // --------------------------------------------------------------------------
  // 13. COPY TO CLIPBOARD BUTTONS
  // --------------------------------------------------------------------------
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard
          .writeText(textToCopy)
          .then(() => {
            showToast(`Copied to clipboard: ${textToCopy}`, 'fa-solid fa-copy');
          })
          .catch(() => {
            showToast(`Unable to copy automatically. Text: ${textToCopy}`, 'fa-solid fa-triangle-exclamation');
          });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 14. CONTACT FORM VALIDATION & SUBMISSION
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-form-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const subjectInput = document.getElementById('form-subject');
      const messageInput = document.getElementById('form-message');

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        nameInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        emailInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Subject
      if (!subjectInput.value) {
        subjectInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        subjectInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Message
      if (messageInput.value.trim().length < 10) {
        messageInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        messageInput.closest('.form-group').classList.remove('has-error');
      }

      if (!isValid) return;

      // Simulate sending state
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Sending Message...</span>`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();

        showToast(
          `Thank you ${nameInput.value.trim()}! Your message has been sent successfully. Gowsick will get back to you shortly.`,
          'fa-solid fa-paper-plane'
        );
      }, 1200);
    });
  }
});
