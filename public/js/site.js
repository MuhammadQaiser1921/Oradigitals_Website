// Site-wide behaviour: header, menus, forms, case study showcase, scroll reveals.
// Loaded by views/page.ejs on every page (kept out of the HTML so the security policy can forbid inline scripts).
(function() {
  // 0. Header over the hero: see-through at the top of the page, solid once the visitor scrolls
  if (document.body.classList.contains('has-hero')) {
    var header = document.querySelector('.site-header');
    var updateHeader = function() {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // 1. Mobile Menu Toggle (the stylesheet swaps the ☰ and × icons from aria-expanded)
  var toggle = document.getElementById('mobileNavToggle');
  var navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function() {
      var isOpen = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // 2. Sub-menu toggles: the arrow button opens a menu on tap, click or keyboard (one open at a time)
  var subWrappers = document.querySelectorAll('.nav-item-wrapper.has-submenu');
  var hoverMenus = window.matchMedia('(hover: hover) and (min-width: 1101px)');
  function closeSubmenus(except) {
    subWrappers.forEach(function(wrapper) {
      if (wrapper === except) return;
      wrapper.classList.remove('open');
      var button = wrapper.querySelector('.submenu-toggle');
      if (button) button.setAttribute('aria-expanded', 'false');
    });
  }
  subWrappers.forEach(function(wrapper) {
    var button = wrapper.querySelector('.submenu-toggle');
    if (!button) return;
    // The menu label (Services, Products, Customers) opens the same menu as the arrow
    var label = wrapper.querySelector('.nav-link-toggle');
    if (label) label.addEventListener('click', function(e) { e.stopPropagation(); button.click(); label.setAttribute('aria-expanded', button.getAttribute('aria-expanded')); });
    button.addEventListener('click', function(e) {
      e.stopPropagation();
      var isOpen = wrapper.classList.toggle('open');
      button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) {
        closeSubmenus(wrapper);
        // Closing a long menu above can push this one out of view in the mobile list
        wrapper.scrollIntoView({ block: 'nearest' });
      }
    });
    // Desktop only: hovering another item closes a menu opened by click. Phones fire a
    // synthetic mouseenter on tap, and collapsing menus there would shift the tap target.
    wrapper.addEventListener('mouseenter', function() {
      if (hoverMenus.matches) closeSubmenus(wrapper);
    });
  });
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav-item-wrapper.has-submenu')) closeSubmenus(null);
  });
  document.addEventListener('keydown', function(e) {
    if (e.key !== 'Escape') return;
    var openWrapper = document.querySelector('.nav-item-wrapper.has-submenu.open');
    if (!openWrapper) return;
    closeSubmenus(null);
    openWrapper.querySelector('.submenu-toggle').focus();
  });

  // 3. Mega-Menu Smooth Hover (desktop pointer only; CSS ignores show-mega elsewhere)
  var megaWrappers = document.querySelectorAll('.nav-item-wrapper.has-mega');
  megaWrappers.forEach(function(item) {
    var menu = item.querySelector('.mega-menu');
    if (!menu) return;
    var timeout = null;
    item.addEventListener('mouseenter', function() {
      if (timeout) clearTimeout(timeout);
      menu.classList.add('show-mega');
    });
    item.addEventListener('mouseleave', function() {
      timeout = setTimeout(function() {
        menu.classList.remove('show-mega');
      }, 150);
    });
    if (window.location.search.indexOf('test_mega=1') !== -1) {
      menu.classList.add('show-mega');
    }
  });

  // 4. Card carousels: arrows page through the cards, dim at either end, and hide when everything fits
  document.querySelectorAll('[data-carousel]').forEach(function(carousel) {
    var track = carousel.querySelector('[data-carousel-track]');
    var prev = carousel.querySelector('[data-carousel-prev]');
    var next = carousel.querySelector('[data-carousel-next]');
    if (!track || !prev || !next) return;
    function update() {
      var overflow = track.scrollWidth - track.clientWidth;
      prev.hidden = next.hidden = overflow <= 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= overflow - 2;
    }
    prev.addEventListener('click', function() {
      track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
    });
    next.addEventListener('click', function() {
      track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
    });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  // 5. Forms: messages under each field, a "Sending…" state that blocks double submits, and the
  // result shown in the form without leaving the page. Without JavaScript the form posts normally.
  document.querySelectorAll('[data-api-form]').forEach(function(form) {
    var status = form.querySelector('[data-form-status]');
    var button = form.querySelector('button[type="submit"]');
    form.noValidate = true;

    function showStatus(kind, text) {
      status.hidden = false;
      status.className = 'form-status form-status-' + kind;
      status.textContent = text;
    }
    function setFieldError(field, text) {
      var error = document.getElementById(field.id + '-error');
      if (text) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
      if (error) {
        error.textContent = text || '';
        error.hidden = !text;
      }
    }

    // Fields that only apply to one choice (e.g. university for interns) show only when it is selected
    form.querySelectorAll('[data-show-when]').forEach(function(label) {
      var control = form.elements[label.getAttribute('data-show-when')];
      if (!control) return;
      var sync = function() {
        label.hidden = control.value !== label.getAttribute('data-show-value');
      };
      control.addEventListener('change', sync);
      form.addEventListener('reset', function() { setTimeout(sync, 0); });
      sync();
    });

    // Step-by-step forms: one fieldset at a time; "Next" checks only the fields in the current step
    var stepSets = form.querySelectorAll('[data-form-step]');
    var stepBar = form.querySelector('[data-form-steps]');
    var showStep = function() {};
    if (stepSets.length > 1) {
      var stepIndex = 0;
      showStep = function(i, focus) {
        stepIndex = i;
        Array.prototype.forEach.call(stepSets, function(set, n) { set.hidden = n !== i; });
        Array.prototype.forEach.call(stepBar.children, function(li, n) {
          if (n === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
          li.classList.toggle('is-done', n < i);
        });
        button.hidden = i !== stepSets.length - 1;
        if (focus) {
          var first = stepSets[i].querySelector('input, select, textarea');
          if (first) first.focus();
        }
      };
      stepBar.hidden = false;
      form.querySelectorAll('[data-step-next], [data-step-back]').forEach(function(b) { b.hidden = false; });
      form.querySelectorAll('[data-step-next]').forEach(function(b) {
        b.addEventListener('click', function() {
          var bad = null;
          stepSets[stepIndex].querySelectorAll('input, select, textarea').forEach(function(field) {
            var ok = field.checkValidity();
            setFieldError(field, ok ? '' : field.validationMessage);
            if (!ok && !bad) bad = field;
          });
          if (bad) { bad.focus(); return; }
          showStep(stepIndex + 1, true);
        });
      });
      form.querySelectorAll('[data-step-back]').forEach(function(b) {
        b.addEventListener('click', function() { showStep(stepIndex - 1, true); });
      });
      showStep(0, false);
    }

    form.addEventListener('input', function(e) {
      if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) setFieldError(e.target, '');
    });

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      if (form.getAttribute('data-sending')) return;

      var invalid = [];
      Array.prototype.forEach.call(form.elements, function(field) {
        if (!field.id || !field.willValidate) return;
        var valid = field.checkValidity();
        setFieldError(field, valid ? '' : field.validationMessage);
        if (!valid) invalid.push(field);
      });
      if (invalid.length && stepSets.length > 1) {
        var set = invalid[0].closest('[data-form-step]');
        showStep(Array.prototype.indexOf.call(stepSets, set), false);
      }
      if (invalid.length) {
        showStatus('error', 'Please correct the highlighted fields.');
        invalid[0].focus();
        return;
      }

      form.setAttribute('data-sending', 'true');
      button.disabled = true;
      button.textContent = 'Sending…';
      fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)),
      })
        .then(function(res) {
          return res.json().then(function(data) { return { ok: res.ok, data: data }; });
        })
        .then(function(result) {
          var errors = result.data.errors || {};
          Object.keys(errors).forEach(function(name) {
            if (form.elements[name]) setFieldError(form.elements[name], errors[name]);
          });
          showStatus(result.ok ? 'success' : 'error', result.data.message);
          if (result.ok) { form.reset(); showStep(0, false); }
        })
        .catch(function() {
          showStatus('error', 'Your message could not be sent. Please check your connection and try again.');
        })
        .then(function() {
          form.removeAttribute('data-sending');
          button.disabled = false;
          button.textContent = button.getAttribute('data-label');
          status.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
    });
  });

  // 6. Case study showcase: moves to the next case study every few seconds while it is on screen. It pauses
  //    while the visitor hovers, focuses or touches it, and stays still for visitors who prefer reduced motion.
  //    Moving the cards never scrolls the page; visitors can swipe the cards or use the arrows at any time.
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-showcase]').forEach(function(showcase) {
    var track = showcase.querySelector('[data-showcase-track]');
    var cards = track.children;
    // Stacking cards (wide screens, motion allowed): each card sticks under the header and the next one slides
    // over it; covered cards shrink and dim a little. The slider controls are hidden in this mode.
    if (showcase.classList.contains('cs-can-stack') && !reduceMotion && window.matchMedia('(min-width: 1000px)').matches) {
      showcase.classList.add('cs-stacked');
      Array.prototype.forEach.call(cards, function(card, i) { card.style.setProperty('--i', i); });
      var stackTicking = false;
      var stackUpdate = function() {
        stackTicking = false;
        Array.prototype.forEach.call(cards, function(card, i) {
          var next = cards[i + 1];
          var cover = 0;
          if (next) {
            var gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
            cover = Math.min(Math.max(1 - gap / card.offsetHeight, 0), 1);
          }
          card.style.setProperty('--cover', cover.toFixed(3));
        });
      };
      var stackScroll = function() { if (!stackTicking) { stackTicking = true; requestAnimationFrame(stackUpdate); } };
      window.addEventListener('scroll', stackScroll, { passive: true });
      window.addEventListener('resize', stackScroll);
      stackUpdate();
      return;
    }
    var current = showcase.querySelector('[data-showcase-current]');
    var bar = showcase.querySelector('[data-showcase-bar]');
    if (!cards.length) return;
    var index = 0, hovering = false, touchedAt = 0, onScreen = false;
    var pad = function(n) { return (n < 10 ? '0' : '') + n; };
    var go = function(i) {
      index = (i + cards.length) % cards.length;
      track.scrollTo({ left: cards[index].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    track.addEventListener('scroll', function() {
      var nearest = 0;
      for (var i = 1; i < cards.length; i++) {
        if (Math.abs(cards[i].offsetLeft - track.scrollLeft) < Math.abs(cards[nearest].offsetLeft - track.scrollLeft)) nearest = i;
      }
      index = nearest;
      current.textContent = pad(index + 1);
      bar.style.width = ((index + 1) / cards.length * 100) + '%';
    }, { passive: true });
    showcase.querySelector('[data-showcase-prev]').addEventListener('click', function() { go(index - 1); });
    showcase.querySelector('[data-showcase-next]').addEventListener('click', function() { go(index + 1); });
    showcase.addEventListener('mouseenter', function() { hovering = true; });
    showcase.addEventListener('mouseleave', function() { hovering = false; });
    showcase.addEventListener('touchstart', function() { touchedAt = Date.now(); }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function(entries) { onScreen = entries[0].isIntersecting; }, { threshold: 0.4 }).observe(track);
    }
    if (reduceMotion) return;
    setInterval(function() {
      var focused = showcase.contains(document.activeElement);
      if (onScreen && !hovering && !focused && Date.now() - touchedAt > 8000) go(index + 1);
    }, 5500);
  });

  // 7. Scroll reveals: headings, cards, photos and text fade up as they come into view, cards in a grid one
  //    after another. Only for content still below the fold at load (nothing on screen ever blinks), and
  //    never for visitors who prefer reduced motion or browsers without IntersectionObserver.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealables = document.querySelectorAll('main .region-header, main .cards-grid > *, main .split-content, main .split-media, main .gallery-photo, main .process-steps > *, main .tech-group, main .credential, main .blog-card');
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function(el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      var parent = el.parentElement;
      if (parent && parent.classList.contains('cards-grid')) {
        var i = Array.prototype.indexOf.call(parent.children, el);
        el.style.setProperty('--reveal-delay', (i % 4) * 80 + 'ms');
      }
      // Section headings: each line of the heading slides up from behind a mask instead of fading
      if (el.classList.contains('region-header')) {
        el.querySelectorAll('.customer-heading > span').forEach(function(line, n) {
          var inner = document.createElement('span');
          inner.className = 'mr-inner';
          inner.style.setProperty('--mr-delay', n * 110 + 'ms');
          while (line.firstChild) inner.appendChild(line.firstChild);
          line.appendChild(inner);
        });
        el.classList.add('mask-reveal');
      }
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // 8. Figures count up from zero when they first come into view ("10+" counts 0 → 10, then shows "+").
  //    The real value is in the HTML, so screen readers, search engines and no-JS visitors see it unchanged.
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var counters = document.querySelectorAll('.hero-stat-value, .stat-card h3');
    var countIo = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        countIo.unobserve(entry.target);
        var el = entry.target, text = el.getAttribute('data-count-text');
        var m = text.match(/^(\D*)(\d+)(.*)$/);
        var target = +m[2], start = null, duration = 1400;
        var step = function(t) {
          if (start === null) start = t;
          var p = Math.min((t - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = m[1] + Math.round(target * eased) + (p === 1 ? m[3] : '');
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    counters.forEach(function(el) {
      var text = el.textContent.trim();
      if (!/^\D*\d+/.test(text)) return;
      el.setAttribute('data-count-text', text);
      el.setAttribute('aria-label', text);
      countIo.observe(el);
    });
  }

  // 9. "How we work": steps light up one after another as the visitor scrolls past them, and the line
  //    between two steps fills in once the next one is reached. Scrolling back up dims them again.
  document.querySelectorAll('.process-steps').forEach(function(list) {
    var steps = list.children;
    if (reduceMotion) {
      Array.prototype.forEach.call(steps, function(s) { s.classList.add('is-active'); });
      return;
    }
    list.classList.add('process-live');
    var ticking = false;
    var update = function() {
      ticking = false;
      var line = window.innerHeight * 0.72;
      var rect = list.getBoundingClientRect();
      var wide = steps.length > 1 && steps[1].getBoundingClientRect().top === steps[0].getBoundingClientRect().top;
      Array.prototype.forEach.call(steps, function(s, i) {
        // In a row, the steps share one top edge, so they switch on one by one across the scroll distance
        var top = wide ? rect.top + i * (rect.height * 0.35) : s.getBoundingClientRect().top + 40;
        s.classList.toggle('is-active', top < line);
      });
    };
    var onScroll = function() { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  });

  // 10. Main call-to-action buttons lean a little toward the mouse pointer (mouse and trackpad only)
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('main .btn-primary:not([type="submit"]), .header-cta').forEach(function(btn) {
      btn.classList.add('magnetic');
      btn.addEventListener('mousemove', function(e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.22;
        var y = (e.clientY - r.top - r.height / 2) * 0.35;
        btn.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      });
      btn.addEventListener('mouseleave', function() { btn.style.translate = ''; });
    });
  }

  // 11. Long articles (blog posts, case studies): an "On this page" list built from the h2 headings, the current
  //     section highlighted while reading, and a thin reading-progress bar under the header.
  document.querySelectorAll('[data-article]').forEach(function(article) {
    var layout = article.closest('.article-layout');
    var toc = layout && layout.querySelector('[data-toc]');
    var list = toc && toc.querySelector('[data-toc-list]');
    var headings = Array.prototype.filter.call(article.querySelectorAll('h2'), function(h) { return h.textContent.trim() && !h.closest('.cs-related-services, .blog-more'); });
    var links = [];
    if (list && headings.length >= 2) {
      var used = {};
      headings.forEach(function(h) {
        if (!h.id) {
          var base = h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
          var id = base, n = 2;
          while (used[id] || document.getElementById(id)) id = base + '-' + n++;
          h.id = id;
        }
        used[h.id] = true;
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent.trim().replace(/^\d+\.\s*/, '');
        li.appendChild(a);
        list.appendChild(li);
        links.push(a);
      });
      toc.hidden = false;
      // The current section is the last heading that has passed just under the fixed header
      var setActive = function() {
        var current = headings[0];
        headings.forEach(function(h) { if (h.getBoundingClientRect().top <= 130) current = h; });
        links.forEach(function(a) {
          if (a.getAttribute('href') === '#' + current.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      };
      var spyTicking = false;
      window.addEventListener('scroll', function() { if (!spyTicking) { spyTicking = true; requestAnimationFrame(function() { spyTicking = false; setActive(); }); } }, { passive: true });
      setActive();
    }
    var bar = layout && layout.parentElement.querySelector('[data-read-progress] span');
    if (bar) {
      var ticking = false;
      var update = function() {
        ticking = false;
        var r = article.getBoundingClientRect();
        var total = r.height - window.innerHeight * 0.6;
        var p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 1;
        bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      };
      window.addEventListener('scroll', function() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update);
      update();
    }
  });

  // 12. Service heroes: the system window (or invoice card) marks its steps done one after another, holds, then
  //     starts again. Runs only while on screen; visitors who prefer reduced motion see every step done.
  document.querySelectorAll('[data-hero-run]').forEach(function (box) {
    var steps = box.querySelectorAll('[data-run-step]');
    if (!steps.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      steps.forEach(function (step) { step.classList.add('is-complete'); });
      return;
    }
    var timer = null;
    var index = 0;
    function reset() {
      steps.forEach(function (step) { step.classList.remove('is-complete', 'is-active'); });
      index = 0;
    }
    function tick() {
      if (index > 0) { steps[index - 1].classList.remove('is-active'); steps[index - 1].classList.add('is-complete'); }
      if (index < steps.length) {
        steps[index].classList.add('is-active');
        index++;
        timer = setTimeout(tick, 1100);
      } else {
        timer = setTimeout(function () { reset(); tick(); }, 3200);
      }
    }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !timer) { reset(); timer = setTimeout(tick, 500); }
        if (!entry.isIntersecting && timer) { clearTimeout(timer); timer = null; }
      });
    }, { threshold: 0.3 }).observe(box);
  });
})();
