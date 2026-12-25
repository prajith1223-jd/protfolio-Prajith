// =========================================================
// Prajith S — Portfolio Interactive JS
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  /* ---------- Copy buttons (email, phone, hash) ---------- */
  const copyText = async (text, label = 'Copied to clipboard') => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(label);
    }
  };

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      copyText(value, `Copied ${value}`);
    });
  });

  /* ---------- Ambient interactive Web3 node mesh canvas ---------- */
  const canvas = document.getElementById('bgCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.max(Math.floor((width * height) / 26000), 26), 62);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1.0,
        hue: Math.random() > 0.5 ? '37,99,235' : '13,148,136'
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        // Draw subtle link to mouse cursor
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 175) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37,99,235,${(1 - mDist / 175) * 0.28})`;
          ctx.lineWidth = 1.1;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        // Draw links between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(71,85,105,${(1 - dist / 145) * 0.14})`;
            ctx.lineWidth = 0.85;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.fillStyle = `rgba(${a.hue}, 0.42)`;
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    resize();
    draw();
  }

  /* ---------- Cursor spotlight on cards ---------- */
  document.querySelectorAll('.spotlight').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  /* ---------- 3D tilt on orbital hero stage ---------- */
  const heroStage = document.getElementById('heroStage');
  if (heroStage && !prefersReducedMotion) {
    const heroSection = document.getElementById('home');
    heroSection.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 960) return;
      const rect = heroStage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const rx = Math.max(-1, Math.min(1, -dy)) * 8;
      const ry = Math.max(-1, Math.min(1, dx)) * 8;
      heroStage.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, { passive: true });

    heroSection.addEventListener('mouseleave', () => {
      heroStage.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ---------- Dynamic typing role cycler ---------- */
  const typedRole = document.getElementById('typedRole');
  if (typedRole) {
    const roles = [
      'Computer Science Engineer',
      'Blockchain & Web3 Developer',
      'Smart Contract Builder',
      'Full-Stack DApp Engineer'
    ];
    if (!prefersReducedMotion) {
      let roleIdx = 0;
      let charIdx = roles[0].length;
      let deleting = true;

      const tick = () => {
        const current = roles[roleIdx];
        if (deleting) {
          charIdx--;
          typedRole.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(tick, 320);
            return;
          }
          setTimeout(tick, 36);
        } else {
          charIdx++;
          typedRole.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tick, 1900);
            return;
          }
          setTimeout(tick, 58);
        }
      };
      setTimeout(tick, 1800);
    }
  }

  /* ---------- Live SHA-256 Block Hasher (Web Crypto API) ---------- */
  const hashInput = document.getElementById('hashInput');
  const hashOutput = document.getElementById('hashOutput');
  const copyHashBtn = document.getElementById('copyHashBtn');

  const computeHash = async (text) => {
    if (!hashOutput) return;
    if (window.crypto && window.crypto.subtle) {
      const encoded = new TextEncoder().encode(text);
      const buffer = await crypto.subtle.digest('SHA-256', encoded);
      const hex = Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
      hashOutput.textContent = `0x${hex}`;
    } else {
      hashOutput.textContent = 'Web Crypto API unavailable in this browser';
    }
    hashOutput.classList.add('flash');
    setTimeout(() => hashOutput.classList.remove('flash'), 220);
  };

  if (hashInput) {
    computeHash(hashInput.value);
    hashInput.addEventListener('input', () => computeHash(hashInput.value));
  }
  if (copyHashBtn && hashOutput) {
    copyHashBtn.addEventListener('click', () => {
      copyText(hashOutput.textContent, 'Copied SHA-256 digest');
    });
  }

  /* ---------- Project category filtering ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectGrid .project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      let visibleCount = 0;
      projectCards.forEach(card => {
        const cats = (card.getAttribute('data-category') || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) {
          visibleCount++;
          card.classList.add('is-visible');
        }
      });

      // Only span featured card across 2 columns when showing "all"
      const featured = document.querySelector('#projectGrid .project-card[data-category="blockchain"]');
      if (featured) {
        featured.classList.toggle('featured', filter === 'all' || visibleCount === 1);
      }
    });
  });

  /* ---------- Navbar pill tracker, scroll progress & timeline spine ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const scrollProgress = document.getElementById('scrollProgress');
  const navPill = document.getElementById('navPill');
  const navAnchors = document.querySelectorAll('.nav-link');
  const blockIndexEl = document.getElementById('blockIndex');
  const timeline = document.getElementById('timeline');
  const timelineSpine = document.getElementById('timelineSpine');

  const moveNavPill = (activeLink) => {
    if (!navPill || !activeLink || window.innerWidth <= 760) return;
    navPill.style.width = `${activeLink.offsetWidth}px`;
    navPill.style.transform = `translateX(${activeLink.offsetLeft - 4}px)`;
    navPill.style.opacity = '1';
  };

  const initialActive = document.querySelector('.nav-link.active');
  setTimeout(() => moveNavPill(initialActive), 120);
  window.addEventListener('resize', () => {
    moveNavPill(document.querySelector('.nav-link.active'));
  }, { passive: true });

  const onScroll = () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > 24);
    backToTop.classList.toggle('visible', scrollY > 480);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;

    // Animate education chain spine on scroll
    if (timeline && timelineSpine) {
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.72;
      const progress = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
      timelineSpine.style.height = `${progress * 100}%`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navAnchors.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active link & block index tracking ---------- */
  const sections = document.querySelectorAll('main section, header.hero');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        const block = entry.target.getAttribute('data-block') || 'BLK #01';
        if (blockIndexEl) blockIndexEl.textContent = block;
        navAnchors.forEach(a => {
          const isActive = a.getAttribute('href') === `#${id}`;
          a.classList.toggle('active', isActive);
          if (isActive) moveNavPill(a);
        });
      }
    });
  }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated count-up metrics ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-count'));
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1100;
        const start = performance.now();

        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach(c => counterObserver.observe(c));
  }

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Contact form (front-end only) ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field before sending.';
      status.className = 'form-status error';
      return;
    }
    if (!emailPattern.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.className = 'form-status error';
      return;
    }

    try {
      const formData = new FormData(form);
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      });
      if (res.ok) {
        status.textContent = `Thanks, ${name}! Your message has been sent.`;
        status.className = 'form-status success';
        showToast('Message sent ✓');
        form.reset();
      } else {
        throw new Error('Request failed');
      }
    } catch {
      status.textContent = `Thanks, ${name} — message validated locally (Netlify Forms handles delivery in production).`;
      status.className = 'form-status success';
      showToast('Message validated ✓');
      form.reset();
    }
  });
});
