/* =============================================================
   Peluquería Isa — main.js
   IIFE pattern · sin import/export · sin type="module"
   Requiere: gsap.min.js + ScrollTrigger.min.js en lib/
   ============================================================= */

(function () {
  'use strict';

  /* ── Utilidades ───────────────────────────────────────── */

  function safe(fn, name) {
    try { fn(); }
    catch (e) { console.warn('[PelISA] ' + (name || '?') + ' falló:', e); }
  }

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  var DATA = window.__PELISA__ || {};

  /* ── 1. Splash ────────────────────────────────────────── */

  safe(function () {
    var splash = qs('#splash');
    if (!splash) return;

    var hidden = false;

    function hideSplash() {
      if (hidden) return;
      hidden = true;
      splash.classList.add('splash--hidden');
      setTimeout(function () {
        splash.style.display = 'none';
        document.dispatchEvent(new CustomEvent('pelisa:ready'));
      }, 800);
    }

    // Espera a que termine la animación CSS (~3s) + margen
    var timer = setTimeout(hideSplash, 4200);

    // Seguridad absoluta: 6s máximo
    setTimeout(hideSplash, 6000);

    // Si la página carga rápido, no espera más del necesario
    window.addEventListener('load', function () {
      clearTimeout(timer);
      setTimeout(hideSplash, 3200);
    }, { once: true });

  }, 'splash');

  /* ── 2. Navegación ────────────────────────────────────── */

  safe(function () {
    var nav     = qs('.nav');
    var burger  = qs('.nav-burger');
    var overlay = qs('.nav-overlay');
    if (!nav) return;

    // Scroll state
    function onScroll() {
      if (window.scrollY > 60) {
        nav.classList.add('nav--scrolled');
      } else {
        nav.classList.remove('nav--scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Burger toggle
    if (burger && overlay) {
      burger.addEventListener('click', function () {
        var open = overlay.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('nav-open', open);
        if (open) {
          var firstLink = qs('a', overlay);
          if (firstLink) setTimeout(function () { firstLink.focus(); }, 50);
        }
      });

      // Cerrar al hacer clic en un enlace del overlay
      qsa('a', overlay).forEach(function (a) {
        a.addEventListener('click', function () {
          overlay.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        });
      });

      // Escape + focus trap Tab
      document.addEventListener('keydown', function (e) {
        if (!overlay.classList.contains('is-open')) return;

        if (e.key === 'Escape') {
          overlay.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
          burger.focus();
          return;
        }

        if (e.key === 'Tab') {
          var focusable = Array.from(overlay.querySelectorAll('a[href], button'));
          if (!focusable.length) return;
          var first = focusable[0];
          var last  = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }
  }, 'nav');

  /* ── 3. Actualizar datos desde manifest ───────────────── */

  safe(function () {
    var services = DATA.services || [];
    if (!services.length) return;

    services.forEach(function (svc) {
      var card = qs('[data-service="' + svc.id + '"]');
      if (!card) return;

      var nameEl     = qs('.service-card-name',     card);
      var subtitleEl = qs('.service-card-subtitle', card);
      var descEl     = qs('.service-card-desc',     card);
      var accentEl   = qs('.service-card-accent',   card);

      if (nameEl)     nameEl.textContent          = svc.name;
      if (subtitleEl) subtitleEl.textContent      = svc.subtitle;
      if (descEl)     descEl.textContent          = svc.description;
      if (accentEl)   accentEl.style.background   = svc.accent;
    });
  }, 'services-from-manifest');

  safe(function () {
    if (!DATA.brand) return;

    var brand = DATA.brand;
    var phonePlain = brand.phonePlain || '34699141522';
    var waMsg = encodeURIComponent(brand.waMessage || 'Hola Isa, quería pedir cita.');

    // Actualizar todos los tel: links
    qsa('[data-tel]').forEach(function (el) {
      el.href = 'tel:+' + phonePlain;
      if (el.dataset.telDisplay) el.textContent = brand.phone;
    });

    // Actualizar todos los wa.me links
    qsa('[data-wa]').forEach(function (el) {
      el.href = 'https://wa.me/' + phonePlain + '?text=' + waMsg;
    });

    // Actualizar dirección donde aparezca
    qsa('[data-address]').forEach(function (el) {
      el.textContent = brand.address.street + ', ' + brand.address.town + ', ' + brand.address.province;
    });

    // Actualizar horario
    qsa('[data-schedule]').forEach(function (el) {
      el.textContent = brand.schedule.days + ' · ' + brand.schedule.hours;
    });

  }, 'manifest-update');

  /* ── 4. Galería marquee — inyectar imágenes ───────────── */

  safe(function () {
    var imgs = DATA.gallery || [];
    if (!imgs.length) return;

    // 3 carriles con distribución de imágenes
    var splits = [
      imgs.slice(0, 6),
      imgs.slice(5, 12),
      imgs.slice(10, 16).concat(imgs.slice(0, 2))
    ];

    qsa('.gallery-rail').forEach(function (rail, i) {
      var target = qs('.gallery-rail-inner', rail);
      if (!target || target.children.length > 0) return; // idempotente

      var set = splits[i] || imgs;
      // Duplicar para loop sin fin
      var full = set.concat(set);

      full.forEach(function (item) {
        var div = document.createElement('div');
        div.className = 'gallery-item';

        var img = document.createElement('img');
        img.src    = item.src;
        img.alt    = item.alt || '';
        img.loading = 'lazy';
        img.decoding = 'async';

        // Si la imagen no carga, muestra fondo de color en la tarjeta
        img.onerror = function () {
          div.style.background = 'linear-gradient(135deg,var(--cream-mid),var(--pink))';
          img.style.display = 'none';
        };

        div.appendChild(img);
        target.appendChild(div);
      });
    });

  }, 'gallery');

  /* ── 5. Carrusel móvil — funciona con o sin GSAP ─────── */

  if (window.innerWidth < 768) {
    safe(initMobileServices, 'mobile-services');
  }

  /* ── 6. GSAP + ScrollTrigger ──────────────────────────── */

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    safe(initFallbackReveal, 'fallback-reveal');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  safe(function () {
    // Reveal genérico: cualquier elemento con .reveal
    qsa('.reveal').forEach(function (el) {
      gsap.fromTo(el,
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
            onEnter: function () { el.classList.add('is-revealed'); }
          }
        }
      );
    });
  }, 'gsap-reveals');

  /* ── 7. Servicios: carrusel horizontal con pin (desktop) ── */

  safe(function () {
    if (window.innerWidth < 768) return; // ya inicializado arriba

    var section  = qs('.services-section');
    var inner    = qs('.services-inner');
    var track    = qs('.services-track');
    var counter  = qs('.services-counter');
    if (!section || !inner || !track) return;

    var cards = qsa('.service-card', track);
    var dots  = qsa('.services-dot');
    var n     = cards.length;
    if (n < 2) return;

    gsap.to(track, {
      x: function () { return -((n - 1) * window.innerWidth); },
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: function () { return '+=' + (n - 1) * window.innerWidth; },
        pin: inner,
        anticipatePin: 1,
        scrub: 1.2,
        invalidateOnRefresh: true,
        onUpdate: function (st) {
          var idx = Math.round(st.progress * (n - 1));
          if (counter) {
            counter.textContent = pad(idx + 1) + ' / ' + pad(n);
          }
          dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
          drawIcon(cards[idx]);
        }
      }
    });

    drawIcon(cards[0]);

    // En desktop los dots son indicadores visuales controlados por GSAP.
    // Los sacamos del tab order para no confundir a usuarios de teclado.
    dots.forEach(function (d) {
      d.setAttribute('tabindex', '-1');
      d.setAttribute('aria-hidden', 'true');
    });

  }, 'services-carousel');

  /* ── 8. Servicios en móvil (función, se llama en sección 5) */

  function initMobileServices() {
    var viewport = qs('.services-viewport');
    var track    = qs('.services-track');
    var counter  = qs('.services-counter');
    if (!viewport || !track) return;

    var cards   = qsa('.service-card');
    var dots    = qsa('.services-dot');
    var n       = cards.length;
    var current = 0;
    var startX  = 0;
    var startY  = 0;
    var vw      = window.innerWidth;

    function goTo(idx) {
      idx = Math.max(0, Math.min(idx, n - 1));
      current = idx;
      track.style.transform = 'translateX(' + (-idx * vw) + 'px)';
      if (counter) counter.textContent = pad(idx + 1) + ' / ' + pad(n);
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === idx);
        d.setAttribute('aria-current', i === idx ? 'true' : 'false');
      });
      drawIcon(cards[idx]);
    }

    // Swipe táctil
    viewport.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    viewport.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
        goTo(dx < 0 ? current + 1 : current - 1);
      }
    }, { passive: true });

    // Click en los puntos de navegación
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); });
    });

    // Navegación con teclado (flechas)
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') goTo(current + 1);
      else if (e.key === 'ArrowLeft') goTo(current - 1);
    });

    // Resize: recalcular vw y reposicionar
    window.addEventListener('resize', function () {
      vw = window.innerWidth;
      track.style.transition = 'none';
      track.style.transform  = 'translateX(' + (-current * vw) + 'px)';
      requestAnimationFrame(function () { track.style.transition = ''; });
    }, { passive: true });

    goTo(0);
  }

  /* ── 9. Dibujar icono SVG ─────────────────────────────── */

  function drawIcon(card) {
    if (!card) return;
    var icon = qs('.service-icon', card);
    if (!icon || icon.classList.contains('is-drawn')) return;
    icon.classList.add('is-drawn');
  }

  /* ── 10. Timeline reveal ──────────────────────────────── */

  safe(function () {
    qsa('.timeline-item').forEach(function (item, i) {
      gsap.fromTo(item,
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0,
          duration: 0.7,
          delay: i * 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            once: true
          }
        }
      );
    });
  }, 'timeline-reveal');

  /* ── 11. Hero animaciones — arranca tras el cierre del splash ── */

  safe(function () {
    var kicker  = qs('.hero-kicker');
    var lines   = qsa('.hero-title-line');
    var tagline = qs('.hero-tagline');
    var ctas    = qs('.hero-ctas');

    document.addEventListener('pelisa:ready', function () {
      var tl = gsap.timeline({ delay: 0.1 });
      if (kicker)  tl.from(kicker,  { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' });
      lines.forEach(function (l) {
        tl.from(l, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' }, '<0.12');
      });
      if (tagline) tl.from(tagline, { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' }, '<0.1');
      if (ctas)    tl.from(ctas,    { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' }, '<0.1');
    }, { once: true });

  }, 'hero-anim');

  /* ── 12. Salón: rotación de fotos al entrar ───────────── */

  safe(function () {
    qsa('.salon-photo').forEach(function (photo, i) {
      var rot = ['-2.5deg', '1.5deg', '-1deg'][i] || '0deg';
      gsap.fromTo(photo,
        { opacity: 0, scale: 0.92, rotate: 0 },
        {
          opacity: 1, scale: 1, rotate: rot,
          duration: 0.9,
          delay: i * 0.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: photo, start: 'top 88%', once: true }
        }
      );
    });
  }, 'salon-photos');

  /* ── 13. Número de teléfono — aparición suave ─────────── */

  safe(function () {
    var phoneEl = qs('.contact-phone-link');
    if (!phoneEl) return;
    gsap.fromTo(phoneEl,
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: phoneEl, start: 'top 85%', once: true }
      }
    );
  }, 'contact-phone');

  /* ── 14. Galería: pausar animaciones fuera del viewport ── */

  safe(function () {
    qsa('.gallery-rail').forEach(function (rail) {
      var inner = qs('.gallery-rail-inner', rail);
      if (!inner) return;

      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          inner.style.animationPlayState = e.isIntersecting ? 'running' : 'paused';
        });
      }, { threshold: 0 });

      io.observe(rail);
    });
  }, 'gallery-pause');

  /* ── 15. Red de seguridad: revelar todo después de 6s ──── */

  setTimeout(function () {
    qsa('.reveal:not(.is-revealed)').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.classList.add('is-revealed');
    });
  }, 6000);

  /* ── 16. IntersectionObserver fallback (sin GSAP) ─────── */

  function initFallbackReveal() {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });

    qsa('.reveal').forEach(function (el) { io.observe(el); });

    setTimeout(function () {
      qsa('.reveal').forEach(function (el) {
        el.classList.add('is-revealed');
      });
    }, 6000);
  }

  /* ── 17. Smooth scroll para anclas internas ───────────── */

  safe(function () {
    qsa('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id  = a.getAttribute('href');
        var target = qs(id);
        if (!target) return;
        e.preventDefault();

        // Cerrar nav overlay si está abierta
        var overlay = qs('.nav-overlay');
        if (overlay && overlay.classList.contains('is-open')) {
          overlay.classList.remove('is-open');
          var burger = qs('.nav-burger');
          if (burger) burger.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        }

        // Compensar los 64px del nav fijo para que la sección no quede tapada
        var navOffset = 64;
        var targetY = target.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    });
  }, 'smooth-scroll');

  /* ── Helpers ──────────────────────────────────────────── */

  function pad(n) { return String(n).padStart(2, '0'); }

})();
