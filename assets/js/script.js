/* ===================================================
   THIRUNAGARI SRIMEHAR — AUTOMOTIVE AI COMMAND CENTER JS
   Cockpit Boot | HUD Grid | Skills Filter | Project Modal | WhatsApp Form
   =================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===== TYPED.JS =====
if (typeof Typed !== 'undefined' && document.querySelector('.typing-text')) {
  new Typed('.typing-text', {
    strings: [
      'Automotive AI Systems',
      'Generative AI & RAG',
      'Agentic AI & MCP Workflows',
      'Android Automotive OS (AAOS)',
      'Computer Vision & DIMS',
      'On-Device Predictive Maintenance'
    ],
    loop: !prefersReducedMotion,
    typeSpeed: prefersReducedMotion ? 0 : 55,
    backSpeed: 28,
    backDelay: 1800
  });
}

// ===== JQUERY READY =====
$(document).ready(function () {

  function closeMobileNav() {
    $('#menu').removeClass('fa-times');
    $('.navbar').removeClass('nav-toggle');
    document.body.classList.remove('nav-open');
  }

  // Mobile menu toggle
  $('#menu').on('click keydown', function (e) {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    $(this).toggleClass('fa-times');
    $('.navbar').toggleClass('nav-toggle');
    document.body.classList.toggle('nav-open', $('.navbar').hasClass('nav-toggle'));
  });

  // Close mobile menu on Escape
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $('.navbar').hasClass('nav-toggle')) {
      closeMobileNav();
    }
  });

  // Throttled scroll handler
  let scrollTicking = false;
  function handleScroll() {
    scrollTicking = false;

    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scroll-top');

    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 60);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('active', window.scrollY > 300);
    }

    const scrollPos = $(window).scrollTop();
    $('section[id]').each(function () {
      const height = $(this).outerHeight();
      const offset = $(this).offset().top - 180;
      const id = $(this).attr('id');
      if (scrollPos >= offset && scrollPos < offset + height) {
        $('.navbar ul li a').removeClass('active');
        $('.navbar').find(`[href="#${id}"]`).addClass('active');
      }
    });

    triggerCounters();
  }

  $(window).on('scroll load', function () {
    if (!scrollTicking) {
      window.requestAnimationFrame(handleScroll);
      scrollTicking = true;
    }
  });

  // Smooth scroll & close mobile nav
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this).attr('href');
    if (target && target !== '#' && $(target).length) {
      e.preventDefault();
      closeMobileNav();
      $('html, body').animate(
        { scrollTop: $(target).offset().top - 70 },
        prefersReducedMotion ? 0 : 550,
        'swing'
      );
    }
  });

  // ===== SKILLS ECOSYSTEM FILTER =====
  const filterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCategories = document.querySelectorAll('.skill-category');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      skillCategories.forEach(cat => {
        const match = filter === 'all' || cat.getAttribute('data-category') === filter;
        cat.classList.toggle('is-hidden', !match);
      });
    });
  });

  // ===== PROJECT DETAILS MODAL =====
  const projectDetailsData = {
    uigenie: {
      code: 'PRJ-01 // AUTOMOTIVE HMI DESIGN INTELLIGENCE',
      title: 'UI-Genie – RAG-Based Generative AI System for Automotive HMI Design Understanding',
      overview:
        'A RAG-based Generative AI system that ingests automotive HMI designs from Figma, parses UI structures into structured JSON metadata, and enables context-aware discovery of reusable UI components across multiple screens.',
      problem:
        'Automotive HMI design teams manage complex multi-screen Figma hierarchies where identifying, classifying, and reusing UI components across screens requires manual inspection without semantic structure.',
      architecture:
        'Figma-integrated ingestion pipeline -> Hierarchical & component-level semantic parsing -> Structured JSON metadata (preserving screen-level IDs & hierarchies) -> Qwen3-30B-A3B semantic understanding -> Embedding generation & Vector Database indexing -> Similarity-based RAG retrieval.',
      technologies: ['Qwen3-30B-A3B', 'RAG', 'Embeddings', 'Vector Database', 'Semantic Search', 'Figma Ingestion', 'Python'],
      contributions: [
        'Built a Figma-integrated ingestion pipeline to extract multiple automotive HMI screens and convert their UI structures into structured JSON metadata through hierarchical and semantic parsing.',
        'Implemented component-level semantic parsing to identify, classify, and organize UI elements while preserving screen-level IDs, component hierarchies, and metadata.',
        'Integrated Qwen3-30B-A3B for AI-powered semantic understanding, UI component identification, descriptive naming, and contextual classification.',
        'Created a RAG pipeline using Qwen3-30B-A3B, embedding generation, vector database storage, and similarity-based retrieval for intelligent discovery of reusable UI components.'
      ]
    },
    personalization: {
      code: 'PRJ-02 // IN-CABIN PERSONALIZATION & AGENTIC AI',
      title: 'AI-Powered Hyper-Personalization & Intelligent Automotive Assistant',
      overview:
        'An identity-aware automotive personalization and agentic assistance platform integrating MediaPipe multi-driver recognition, Android Automotive OS (AAOS) profile switching, and LangChain/LangGraph + MCP tool orchestration.',
      problem:
        'Shared vehicles require automatic driver identification and restoration of personalized cabin/infotainment settings, alongside secure, context-aware voice/assistant automation across external productivity tools.',
      architecture:
        'MediaPipe Multi-Driver Recognition (DIMS) -> AAOS Profile Switching & Preference Restoration -> Adaptive Personalization Workflows -> LangChain & LangGraph Agentic Orchestration -> MCP Servers (100+ User-Assistance Tools) with OAuth 2.0 -> Python, REST APIs, WebSockets & Android System Services.',
      technologies: ['Android Automotive OS (AAOS)', 'MediaPipe', 'DIMS', 'LangChain', 'LangGraph', 'MCP Servers', 'OAuth 2.0', 'Python', 'REST APIs', 'WebSockets', 'Android System Services'],
      contributions: [
        'Designed an Identity-Aware Automotive Personalization System combining driver recognition, profile management, automatic restoration of vehicle configurations (including seat and cabin preferences), and adaptive recommendations for cabin settings, application usage, frequently visited locations, and music.',
        'Incorporated DIMS into Android Automotive using MediaPipe-based Multi-Driver Recognition.',
        'Architected Agentic AI Workflows using LangChain, LangGraph, and Model Context Protocol (MCP) for tool orchestration, automated user assistance, and context-aware interactions across automotive services.',
        'Engineered 100+ User-Assistance Tools for email management, meeting scheduling, rescheduling, and task automation using MCP Servers with OAuth 2.0 Authentication and Authorization.'
      ]
    },
    maintenance: {
      code: 'PRJ-03 // ON-DEVICE PREDICTIVE VEHICLE MAINTENANCE',
      title: 'Predictive Vehicle Maintenance – ONNX On-Device Inference & DealerGenie',
      overview:
        'A machine learning-based predictive vehicle maintenance solution trained on CAN-derived telemetry across five vehicle health parameters and deployed directly on Android using ONNX Runtime.',
      problem:
        'Detecting vehicle health issues proactively requires analyzing multi-parameter CAN telemetry with low latency on-device and connecting actionable maintenance insights to service platforms.',
      architecture:
        'CAN-Derived Telemetry (5 Vehicle Health Parameters) -> Random Forest Predictive Maintenance Model -> ONNX Model Export -> Android Application (ONNX Runtime On-Device Inference) -> DealerGenie Platform Connectivity.',
      technologies: ['Random Forest', 'CAN-Derived Telemetry', 'ONNX Runtime', 'Android', 'On-Device Inference', 'DealerGenie Platform', 'Python'],
      contributions: [
        'Trained a Random Forest-based Predictive Vehicle Maintenance Model using CAN-derived telemetry across five vehicle health parameters.',
        'Deployed the trained model inside an Android application using ONNX Runtime for On-Device Inference.',
        'Enabled predictive maintenance insights and connectivity with the DealerGenie Platform.'
      ]
    }
  };

  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalCode = document.getElementById('modal-code');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');

  function openProjectModal(key) {
    const data = projectDetailsData[key];
    if (!data || !modal) return;
    modalCode.textContent = data.code;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <div class="modal-section">
        <h4>Project Overview</h4>
        <p>${data.overview}</p>
      </div>
      <div class="modal-section">
        <h4>Problem Statement</h4>
        <p>${data.problem}</p>
      </div>
      <div class="modal-section">
        <h4>Technical Architecture</h4>
        <p>${data.architecture}</p>
      </div>
      <div class="modal-section">
        <h4>Engineering Contribution &amp; Implementation Details</h4>
        <ul>${data.contributions.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
      <div class="modal-section">
        <h4>Technologies Used</h4>
        <div class="project-tech">${data.technologies.map(t => `<span>${t}</span>`).join('')}</div>
      </div>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  // ===== WHATSAPP CONTACT FORM =====
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');
  const statusDiv = document.getElementById('form-status');

  const fields = {
    name: {
      el: document.getElementById('form-name'),
      errorEl: document.getElementById('error-name'),
      validate: (val) => (!val.trim() ? 'Name is required' : '')
    },
    email: {
      el: document.getElementById('form-email'),
      errorEl: document.getElementById('error-email'),
      validate: (val) => {
        if (!val.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val.trim())) return 'Please enter a valid email address';
        return '';
      }
    },
    company: {
      el: document.getElementById('form-company'),
      errorEl: document.getElementById('error-company'),
      validate: (val) => (!val.trim() ? 'Company is required' : '')
    },
    role: {
      el: document.getElementById('form-role'),
      errorEl: document.getElementById('error-role'),
      validate: () => ''
    },
    phone: {
      el: document.getElementById('form-phone'),
      errorEl: document.getElementById('error-phone'),
      validate: () => ''
    },
    subject: {
      el: document.getElementById('form-subject'),
      errorEl: document.getElementById('error-subject'),
      validate: (val) => (!val.trim() ? 'Subject is required' : '')
    },
    message: {
      el: document.getElementById('form-message'),
      errorEl: document.getElementById('error-message'),
      validate: (val) => {
        if (!val.trim()) return 'Message is required';
        if (val.trim().length < 10) return 'Message must be at least 10 characters long';
        return '';
      }
    }
  };

  let hasSubmitted = false;

  const validateField = (key, showErrors = false) => {
    const field = fields[key];
    const errorMsg = field.validate(field.el.value);
    if (errorMsg && showErrors) {
      field.errorEl.textContent = errorMsg;
      field.el.parentElement.classList.add('invalid');
    } else {
      field.errorEl.textContent = '';
      field.el.parentElement.classList.remove('invalid');
    }
    return !errorMsg;
  };

  const validateForm = (showErrors = false) => {
    let isValid = true;
    Object.keys(fields).forEach(key => {
      if (!validateField(key, showErrors)) isValid = false;
    });
    submitBtn.disabled = !isValid;
    return isValid;
  };

  const buildWhatsAppMessage = (data) => {
    return `New Portfolio Contact\n--------------------\nName: ${data.name}\nCompany: ${data.company}\nJob Role: ${data.role || 'Not Specified'}\nEmail: ${data.email}\nPhone: ${data.phone || 'Not Specified'}\nSubject: ${data.subject}\n\nMessage:\n${data.message}\n--------------------\nSent from Thirunagari Srimehar's Automotive AI Portfolio`;
  };

  const redirectToWhatsApp = (encodedText) => {
    return new Promise((resolve) => {
      const waUrl = `https://wa.me/918688934220?text=${encodedText}`;
      try {
        const newTab = window.open(waUrl, '_blank');
        if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
          window.location.href = waUrl;
        }
        resolve(true);
      } catch (e) {
        console.error('Failed to open WhatsApp window:', e);
        resolve(false);
      }
    });
  };

  const resetForm = () => {
    form.reset();
    Object.keys(fields).forEach(key => {
      fields[key].errorEl.textContent = '';
      fields[key].el.parentElement.classList.remove('invalid');
    });
    submitBtn.disabled = true;
  };

  if (form) {
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      field.el.addEventListener('input', () => validateForm(hasSubmitted));
      field.el.addEventListener('blur', () => {
        validateField(key, true);
        validateForm(hasSubmitted);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      hasSubmitted = true;
      if (!validateForm(true)) return;

      const data = {
        name: fields.name.el.value,
        email: fields.email.el.value,
        company: fields.company.el.value,
        role: fields.role.el.value,
        phone: fields.phone.el.value,
        subject: fields.subject.el.value,
        message: fields.message.el.value
      };

      statusDiv.className = 'form-status loading';
      statusDiv.innerHTML = '<span class="spinner"></span> Processing your request...';
      statusDiv.style.display = 'flex';
      submitBtn.disabled = true;

      const encodedMsg = encodeURIComponent(buildWhatsAppMessage(data));

      setTimeout(() => {
        statusDiv.innerHTML = '<span class="spinner"></span> Redirecting you to WhatsApp...';
        redirectToWhatsApp(encodedMsg).then((success) => {
          if (success) {
            statusDiv.className = 'form-status success';
            statusDiv.textContent = 'Redirecting to WhatsApp...';
            resetForm();
            hasSubmitted = false;
            setTimeout(() => { statusDiv.style.display = 'none'; }, 4000);
          } else {
            statusDiv.className = 'form-status error';
            statusDiv.textContent = 'Unable to open WhatsApp. Please ensure WhatsApp is installed or WhatsApp Web is accessible.';
            submitBtn.disabled = false;
          }
        });
      }, 600);
    });
  }
  // ===== INTERACTIVE DIMS PERSONALIZATION PANEL =====
  const vehicleStage = document.getElementById('vehicle-interactive-stage');
  const dimsBadge = document.getElementById('dims-profile-badge');
  const dimsApplied = document.getElementById('dims-applied-bar');
  const profileBtns = document.querySelectorAll('.dims-profile-btn');

  if (vehicleStage) {
    vehicleStage.addEventListener('click', (e) => {
      if (e.target.closest('.dims-profile-btn')) return;
      vehicleStage.classList.toggle('panel-open');
    });
    vehicleStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        vehicleStage.classList.toggle('panel-open');
      }
    });
  }

  profileBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const profile = btn.getAttribute('data-profile');
      profileBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (dimsBadge) dimsBadge.textContent = `PROFILE ${profile} // ACTIVE`;
      if (dimsApplied) {
        dimsApplied.classList.add('switching');
        dimsApplied.textContent = `Applying Driver Profile ${profile} preferences...`;
        setTimeout(() => {
          dimsApplied.classList.remove('switching');
          dimsApplied.textContent =
            profile === 'A'
              ? 'DIMS + AAOS: Seat, Cabin & App Preferences Restored'
              : 'DIMS + AAOS: Adaptive Navigation, Music & Cabin Applied';
        }, 320);
      }
    });
  });

  // ===== INTERSECTION OBSERVER FOR PROJECT ANIMATIONS =====
  const animTargets = document.querySelectorAll('.observe-anim');
  if ('IntersectionObserver' in window && animTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          entry.target.classList.toggle('in-view', entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    animTargets.forEach(el => observer.observe(el));
  } else {
    animTargets.forEach(el => el.classList.add('in-view'));
  }
});

// ===== TAB VISIBILITY =====
document.addEventListener('visibilitychange', function () {
  document.body.classList.toggle('page-hidden', document.hidden);
  if (document.visibilityState === 'visible') {
    document.title = 'Thirunagari Srimehar | Automotive AI Engineer';
    $('#favicon').attr('href', './assets/images/favicon.png');
  } else {
    document.title = 'Automotive AI Command Center | Srimehar';
    $('#favicon').attr('href', './assets/images/favhand.png');
  }
});

// ===== ANIMATED COUNTER =====
let countersTriggered = false;

function triggerCounters() {
  if (countersTriggered) return;
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;

  const sectionTop = statsSection.getBoundingClientRect().top;
  if (sectionTop < window.innerHeight * 0.9) {
    countersTriggered = true;
    document.querySelectorAll('.stat-card').forEach(card => {
      const target = parseInt(card.getAttribute('data-target'), 10);
      const counter = card.querySelector('.counter');
      if (prefersReducedMotion) {
        counter.textContent = target;
        return;
      }
      let current = 0;
      const duration = 1400;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current);
        }
      }, 16);
    });
  }
}

// ===== LIGHTWEIGHT COCKPIT TELEMETRY GRID CANVAS =====
(function () {
  const canvas = document.getElementById('cockpit-grid-canvas');
  if (!canvas || prefersReducedMotion || window.innerWidth <= 767) return;
  const ctx = canvas.getContext('2d');
  let rafId = null;

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const NODES = 28;
  const nodes = Array.from({ length: NODES }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.8 + 0.8
  }));

  function render() {
    if (document.hidden || window.scrollY > window.innerHeight) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle HUD grid lines
    ctx.strokeStyle = 'rgba(154, 116, 72, 0.06)';
    ctx.lineWidth = 1;
    const step = 64;
    for (let x = 0; x < canvas.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Telemetry nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(184, 142, 86, 0.28)';
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  }

  function ensureRunning() {
    if (!rafId && !document.hidden && window.scrollY <= window.innerHeight) {
      rafId = requestAnimationFrame(render);
    }
  }

  document.addEventListener('visibilitychange', ensureRunning);
  window.addEventListener('scroll', ensureRunning, { passive: true });
  ensureRunning();
})();

// ===== SCROLL REVEAL =====
if (typeof ScrollReveal !== 'undefined' && !prefersReducedMotion) {
  const sr = ScrollReveal({
    origin: 'bottom',
    distance: '24px',
    duration: 650,
    reset: false,
    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
  });

  sr.reveal('.stat-card', { interval: 80 });
  sr.reveal('.skill-category', { interval: 90 });
  sr.reveal('.exp-card', { interval: 120 });
  sr.reveal('.project-card', { interval: 100 });
  sr.reveal('.auto-card', { interval: 80 });
  sr.reveal('.edu-card, .achievement-card', { interval: 100 });
}

// ===== VANILLA TILT (Desktop Only) =====
if (typeof VanillaTilt !== 'undefined' && !prefersReducedMotion && window.innerWidth > 768) {
  VanillaTilt.init(document.querySelectorAll('.project-card'), {
    max: 4,
    speed: 400,
    glare: true,
    'max-glare': 0.06
  });
}

window.dispatchEvent(new Event('scroll'));
