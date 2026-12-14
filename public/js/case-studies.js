// Case study cards (components/case-studies.ejs): category filter, detail popup, highlight of a linked card.
document.querySelectorAll('.case-studies-section').forEach(function(section) {

  // 1. Category Filtering
  var filterBtns = section.querySelectorAll('.cs-filter-btn');
  var cards = section.querySelectorAll('.case-study-card');

  if (filterBtns.length && cards.length) {
    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');

        var targetCat = btn.getAttribute('data-category');
        cards.forEach(function(card) {
          var cardCat = card.getAttribute('data-category');
          if (targetCat === 'all' || targetCat === cardCat) {
            card.style.display = 'flex';
            card.style.opacity = '1';
          } else {
            card.style.display = 'none';
            card.style.opacity = '0';
          }
        });
      });
    });
  }

  // 2. Interactive Modal Handling for Compact Mode
  var modalOverlay = document.getElementById('cs-modal-overlay');
  var modalClose = document.getElementById('cs-modal-close');
  var modalContent = document.getElementById('cs-modal-content');
  var dataEl = document.getElementById('cs-raw-items');
  var itemsData = [];

  if (dataEl) {
    try {
      itemsData = JSON.parse(dataEl.textContent);
    } catch (err) {
      itemsData = [];
    }
  }

  function openModal(slug) {
    if (!modalOverlay || !modalContent) return;
    var item = itemsData.find(function(it) {
      return (it.slug === slug) || (it.categoryKey === slug);
    });
    if (!item) return;

    var challengeLabel = 'Challenge';
    var solutionLabel = 'Solution';
    var fullPageLabel = 'Open in Dedicated Full Page';
    var contactLabel = 'Schedule Solution Audit';

    var metricsHtml = '';
    if (Array.isArray(item.metrics) && item.metrics.length) {
      metricsHtml = '<div class="cs-metrics-grid">' +
        item.metrics.map(function(m) {
          return '<div class="cs-metric-box"><div class="cs-metric-value">' + m.value + '</div><div class="cs-metric-label">' + m.label + '</div></div>';
        }).join('') +
      '</div>';
    }

    var tagsHtml = '';
    if (Array.isArray(item.techStack) && item.techStack.length) {
      tagsHtml = '<div class="cs-tags">' +
        item.techStack.map(function(t) {
          return '<span class="cs-tag">' + t + '</span>';
        }).join('') +
      '</div>';
    }

    var fullPageHref = '/customers/case-studies/' + (item.slug || '');
    var contactHref = '/contact';

    var html = [
      '<div class="cs-modal-header">',
        '<div class="cs-client-badge">',
          (item.clientLogo ? '<img src="' + item.clientLogo + '" alt="' + item.client + '" class="cs-client-logo" />' : ''),
          '<span class="cs-client-name">' + item.client + '</span>',
        '</div>',
        (item.category ? '<span class="cs-category-tag">' + item.category + '</span>' : ''),
      '</div>',
      '<h2 class="cs-modal-title" id="cs-modal-title">' + item.title + '</h2>',
      '<div class="cs-narrative">',
        '<div class="cs-point cs-challenge">',
          '<span class="cs-point-label">',
            challengeLabel,
          '</span>',
          '<p>' + (item.challenge || '') + '</p>',
        '</div>',
        '<div class="cs-point cs-solution">',
          '<span class="cs-point-label">',
            solutionLabel,
          '</span>',
          '<p>' + (item.solution || '') + '</p>',
        '</div>',
      '</div>',
      metricsHtml,
      tagsHtml,
      '<div class="cs-modal-actions">',
        '<a href="' + fullPageHref + '" class="btn btn-primary cs-modal-action-btn">',
          '<span>' + fullPageLabel + '</span>',
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>',
        '</a>',
        '<a href="' + contactHref + '" class="btn btn-outline cs-modal-action-btn">' + contactLabel + '</a>',
      '</div>'
    ].join('');

    modalContent.innerHTML = html;
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    modalOverlay.removeAttribute('inert');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    modalOverlay.setAttribute('inert', '');
    document.body.style.overflow = '';
  }

  if (modalOverlay) {
    section.addEventListener('click', function(e) {
      var btn = e.target.closest('[data-open-modal]');
      if (btn) {
        e.preventDefault();
        var slug = btn.getAttribute('data-open-modal');
        openModal(slug);
      }
    });

    if (modalClose) {
      modalClose.addEventListener('click', closeModal);
    }

    modalOverlay.addEventListener('click', function(e) {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // 3. Anchor Hash Highlighting on Full Page
  if (window.location.hash) {
    var hashTarget = document.querySelector(window.location.hash);
    if (hashTarget && hashTarget.classList.contains('case-study-card')) {
      setTimeout(function() {
        hashTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
        hashTarget.classList.add('cs-card-highlighted');
        setTimeout(function() {
          hashTarget.classList.remove('cs-card-highlighted');
        }, 3000);
      }, 200);
    }
  }
});
