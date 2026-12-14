(function () {
  'use strict';

  var L = window.AsrithaLogic || window.NoolamLogic;
  if (!L) return;

  var WISH_KEY = 'asritha_wishlist_v1';

  /* ========================================================================
     Persistence Helpers (Cart via window.Asritha.Cart + Wishlist localStorage)
     ======================================================================== */
  function getWishlist() {
    try {
      var raw = localStorage.getItem(WISH_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveWishlist(list) {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(list));
    } catch (e) {}
    syncWishlistUI();
  }

  function isWishlisted(id) {
    return getWishlist().some(function (x) { return x.id === id; });
  }

  function toggleWishlistItem(item) {
    var list = getWishlist();
    var idx = list.findIndex(function (x) { return x.id === item.id; });
    var added = false;
    if (idx !== -1) {
      list.splice(idx, 1);
      showToast('Removed "' + item.name + '" from wishlist');
    } else {
      list.push(item);
      added = true;
      showToast('Saved "' + item.name + '" to wishlist');
    }
    saveWishlist(list);
    return added;
  }

  function addToBag(item) {
    if (window.Asritha && window.Asritha.Cart) {
      window.Asritha.Cart.add(item.slug || 'rose-gold-lehenga-saree', {
        itemKey: item.id || ('asritha-' + Date.now()),
        name: item.name,
        price: Number(item.price || 0),
        oldPrice: Number(item.oldPrice || item.price || 0),
        img: item.img || 'assets/img/wedding.jpg',
        size: item.size || 'M',
        color: item.color || 'Asritha Collection',
        qty: item.qty || 1,
      });
    }
    syncBagUI();
    showToast('Added "' + item.name + '" to bag');
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('noolamToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-shown');
    }, 2600);
  }

  function syncBagUI() {
    var cart = window.Asritha && window.Asritha.Cart ? window.Asritha.Cart : null;
    var items = cart ? cart.get() : [];
    var count = cart ? cart.count() : 0;
    var subtotal = cart ? cart.subtotal() : 0;

    document.querySelectorAll('.bag-cnt').forEach(function (el) {
      el.textContent = String(count);
    });
    var cntEl = document.getElementById('bagDrawerCount');
    if (cntEl) cntEl.textContent = '(' + count + ')';
    var totEl = document.getElementById('bagDrawerTotal');
    if (totEl) totEl.textContent = L.formatINR(subtotal);

    var body = document.getElementById('bagDrawerBody');
    if (!body) return;
    if (!items.length) {
      body.innerHTML = '<div class="drawer-empty">Your Asritha Fashion Mall bag is empty.<br>Explore Try the Look, Pick a Style, or The Rack.</div>';
      return;
    }
    body.innerHTML = items.map(function (it) {
      return (
        '<div class="drawer-item">' +
          '<img src="' + it.img + '" alt="' + escapeHtml(it.name) + '">' +
          '<div>' +
            '<div class="di-name">' + escapeHtml(it.name) + '</div>' +
            '<div class="di-meta">' + escapeHtml(it.size) + ' · ' + escapeHtml(it.color) + '</div>' +
            '<div class="di-price">' + L.formatINR(it.price * it.qty) + '</div>' +
          '</div>' +
          '<div class="di-qty">' +
            '<button type="button" data-bag-dec="' + escapeAttr(it.key) + '" aria-label="Decrease quantity">−</button>' +
            '<span>' + it.qty + '</span>' +
            '<button type="button" data-bag-inc="' + escapeAttr(it.key) + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function syncWishlistUI() {
    var list = getWishlist();
    var badge = document.getElementById('wishCount');
    if (badge) badge.textContent = String(list.length);
    var cntEl = document.getElementById('wishDrawerCount');
    if (cntEl) cntEl.textContent = '(' + list.length + ')';

    var body = document.getElementById('wishDrawerBody');
    if (body) {
      if (!list.length) {
        body.innerHTML = '<div class="drawer-empty">No saved styles yet.<br>Tap ♡ on any look, style card, or hanger to save it here.</div>';
      } else {
        body.innerHTML = list.map(function (it) {
          return (
            '<div class="drawer-item">' +
              '<img src="' + it.img + '" alt="' + escapeHtml(it.name) + '">' +
              '<div>' +
                '<div class="di-name">' + escapeHtml(it.name) + '</div>' +
                '<div class="di-price">' + L.formatINR(it.price) + '</div>' +
              '</div>' +
              '<div style="display:flex;gap:6px">' +
                '<button type="button" class="btn-maroon-sm" style="padding:7px 12px;font-size:11px" data-wish-to-bag="' + escapeAttr(it.id) + '">Add</button>' +
                '<button type="button" class="piece-btn" data-wish-del="' + escapeAttr(it.id) + '" aria-label="Remove">×</button>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      }
    }

    // Refresh heart button states across sections
    document.querySelectorAll('[data-wish-id]').forEach(function (btn) {
      var liked = isWishlisted(btn.getAttribute('data-wish-id'));
      btn.classList.toggle('is-liked', liked);
      btn.textContent = liked ? '♥' : '♡';
    });
  }

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function escapeAttr(s) {
    return escapeHtml(s);
  }

  /* ========================================================================
     0. Opening Velvet/Silk Curtain Reveal
     ======================================================================== */
  function initCurtain() {
    var curtain = document.getElementById('curtain');
    if (!curtain) return;
    var params = new URLSearchParams(window.location.search);
    var skip = params.get('autostart') === '1' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (skip) {
      curtain.classList.add('is-gone');
      return;
    }
    setTimeout(function () {
      curtain.classList.add('is-opening');
    }, 420);
    setTimeout(function () {
      curtain.classList.add('is-gone');
    }, 1780);
  }

  /* ========================================================================
     1. Scroll-Triggered Scrubbed Hero (Forward on Scroll, Reverse on Backscroll)
     ======================================================================== */
  function initScrollHero() {
    var track = document.getElementById('heroTrack');
    var canvas = document.getElementById('heroCanvas');
    var fallback = document.getElementById('heroFallbackImg');
    var scrollHint = document.getElementById('heroScrollHint');
    var beatEls = Array.prototype.slice.call(document.querySelectorAll('#heroBeatsLayer .hero-beat'));
    if (!track || !canvas) return;

    var ctx = canvas.getContext('2d');
    var totalFrames = L.HERO_FRAME_COUNT;
    var frames = new Array(totalFrames);
    var loadedFlags = new Array(totalFrames);
    var targetProgress = 0;
    var displayProgress = 0;
    var lastDrawnFrame = -1;
    var rafId = null;

    function frameUrl(idx) {
      var n = String(idx + 1).padStart(3, '0');
      return 'assets/img/hero-frames/frame_' + n + '.webp';
    }

    function sizeCanvas() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(1, Math.round(rect.width * dpr));
      var h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastDrawnFrame = -1;
      }
    }

    function findNearestLoaded(idx) {
      if (loadedFlags[idx]) return idx;
      for (var delta = 1; delta < totalFrames; delta++) {
        if (idx - delta >= 0 && loadedFlags[idx - delta]) return idx - delta;
        if (idx + delta < totalFrames && loadedFlags[idx + delta]) return idx + delta;
      }
      return -1;
    }

    function drawFrame(idx) {
      var best = findNearestLoaded(idx);
      if (best < 0) return;
      var img = frames[best];
      if (!img || !img.naturalWidth) return;

      var cw = canvas.width;
      var ch = canvas.height;
      var iw = img.naturalWidth;
      var ih = img.naturalHeight;
      var scale = Math.max(cw / iw, ch / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      var dx = (cw - dw) * 0.5;
      var dy = (ch - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
      if (fallback && fallback.style.display !== 'none') {
        fallback.style.display = 'none';
      }
    }

    function applyHeroState(progress) {
      var frameIdx = L.computeHeroFrameIndex(progress, totalFrames);
      if (frameIdx !== lastDrawnFrame) {
        drawFrame(frameIdx);
        lastDrawnFrame = frameIdx;
      }

      var beatState = L.getActiveHeroBeat(progress);
      track.setAttribute('data-hero-progress', progress.toFixed(4));
      track.setAttribute('data-hero-frame', String(frameIdx));
      track.setAttribute('data-hero-beat', String(beatState.index));

      beatEls.forEach(function (el, i) {
        if (i === beatState.index) {
          el.classList.add('is-active');
          el.style.opacity = String(beatState.opacity);
          el.style.transform = 'translate3d(0,' + beatState.translateY + 'px,0)';
        } else {
          el.classList.remove('is-active');
          el.style.opacity = '0';
          el.style.transform = 'translate3d(0,18px,0)';
        }
      });

      if (scrollHint) {
        scrollHint.style.opacity = progress > 0.04 ? '0' : '1';
      }
    }

    function computeTargetFromScroll() {
      var rect = track.getBoundingClientRect();
      var trackTop = window.scrollY + rect.top;
      return L.computeScrollProgress(window.scrollY, trackTop, track.offsetHeight, window.innerHeight);
    }

    function tick() {
      var diff = targetProgress - displayProgress;
      if (Math.abs(diff) < 0.0006) {
        displayProgress = targetProgress;
        applyHeroState(displayProgress);
        rafId = null;
        return;
      }
      displayProgress += diff * 0.18;
      applyHeroState(displayProgress);
      rafId = requestAnimationFrame(tick);
    }

    function onScroll() {
      targetProgress = computeTargetFromScroll();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function loadSingleFrame(idx) {
      if (frames[idx]) return;
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () {
        loadedFlags[idx] = true;
        var currentTarget = L.computeHeroFrameIndex(displayProgress, totalFrames);
        if (idx === currentTarget || lastDrawnFrame === -1) {
          drawFrame(currentTarget);
          lastDrawnFrame = currentTarget;
        }
      };
      img.src = frameUrl(idx);
      frames[idx] = img;
    }

    // Priority preload: frame 0 immediately, then coarse keyframes, then full 90-frame sequence
    sizeCanvas();
    loadSingleFrame(0);
    for (var k = 3; k < totalFrames; k += 3) {
      loadSingleFrame(k);
    }
    setTimeout(function () {
      for (var i = 1; i < totalFrames; i++) {
        loadSingleFrame(i);
      }
    }, 120);

    targetProgress = computeTargetFromScroll();
    displayProgress = targetProgress;
    applyHeroState(displayProgress);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      sizeCanvas();
      targetProgress = computeTargetFromScroll();
      applyHeroState(displayProgress);
    }, { passive: true });
  }

  /* ========================================================================
     Floating Pill Navbar Active Scroll Tracking + Mobile Menu
     ======================================================================== */
  function initNavbar() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('#navLinks .nav-link'));
    var sections = navLinks.map(function (a) {
      return { link: a, el: document.getElementById(a.getAttribute('data-section')) };
    }).filter(function (x) { return !!x.el; });

    function syncActive() {
      var scrollMid = window.scrollY + window.innerHeight * 0.32;
      var current = sections[0];
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].el.offsetTop <= scrollMid) {
          current = sections[i];
        }
      }
      navLinks.forEach(function (a) {
        a.classList.toggle('active', current && a === current.link);
      });
    }

    window.addEventListener('scroll', syncActive, { passive: true });
    syncActive();

    var mobBtn = document.getElementById('mobMenuBtn');
    var mobClose = document.getElementById('mobMenuClose');
    var mobDrawer = document.getElementById('mobDrawer');
    if (mobBtn && mobDrawer) {
      mobBtn.addEventListener('click', function () {
        mobDrawer.classList.add('is-open');
        mobDrawer.setAttribute('aria-hidden', 'false');
      });
    }
    if (mobClose && mobDrawer) {
      mobClose.addEventListener('click', function () {
        mobDrawer.classList.remove('is-open');
        mobDrawer.setAttribute('aria-hidden', 'true');
      });
    }
    if (mobDrawer) {
      mobDrawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobDrawer.classList.remove('is-open');
          mobDrawer.setAttribute('aria-hidden', 'true');
        });
      });
    }
  }

  /* ========================================================================
     2. Six Moods — Stepped Gopuram Ogee Temple Arches with Kalasam Finials
     ======================================================================== */
  function initSixMoods(onSelectFilter) {
    var grid = document.getElementById('sixMoodsGrid');
    if (!grid) return;
    grid.innerHTML = L.SIX_MOODS.map(function (m) {
      return (
        '<a href="' + m.target + '" class="mood-card" data-mood-filter="' + m.filter + '">' +
          '<div class="mood-arch-wrap">' +
            '<div class="mood-photo-clip">' +
              '<img src="' + m.img + '" alt="' + escapeAttr(m.label) + '" loading="lazy">' +
            '</div>' +
            '<svg class="mood-arch-svg" viewBox="0 0 200 320" preserveAspectRatio="none" aria-hidden="true">' +
              '<!-- Kalasam finial at top peak -->' +
              '<circle cx="100" cy="7" r="3.2" fill="#D9B26A"/>' +
              '<path d="M96 15 L100 10 L104 15 Z" fill="#C89B4F"/>' +
              '<!-- Outer gold gopuram stepped ogee border -->' +
              '<path d="M 100,18 C 90,36 68,45 50,57 C 32,70 26,82 16,92 C 6,102 3,114 3,126 L 3,315 L 197,315 L 197,126 C 197,114 194,102 184,92 C 174,82 168,70 150,57 C 132,45 110,36 100,18 Z" fill="none" stroke="#C89B4F" stroke-width="2"/>' +
              '<!-- Delicate inner hairline -->' +
              '<path d="M 100,25 C 91,41 71,50 54,61 C 37,73 31,84 22,94 C 13,103 9,114 9,126 L 9,309 L 191,309 L 191,126 C 191,114 187,103 178,94 C 169,84 163,73 146,61 C 129,50 109,41 100,25 Z" fill="none" stroke="rgba(228,193,120,0.65)" stroke-width="1"/>' +
            '</svg>' +
          '</div>' +
          '<span class="mood-label">' + escapeHtml(m.label) + '</span>' +
        '</a>'
      );
    }).join('');

    grid.querySelectorAll('.mood-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var f = card.getAttribute('data-mood-filter');
        if (f && card.getAttribute('href') === '#the-rack' && typeof onSelectFilter === 'function') {
          onSelectFilter(f);
        }
      });
    });
  }

  /* ========================================================================
     3. Try the Look (8 Studio Models + Solo Focus + 6-Piece Bundle Panel)
     ======================================================================== */
  function initTryTheLook() {
    var stageCol = document.getElementById('tryStageCol');
    var carousel = document.getElementById('tryCarousel');
    var backBtn = document.getElementById('tryBackBtn');
    var prevBtn = document.getElementById('tryPrevBtn');
    var nextBtn = document.getElementById('tryNextBtn');
    var counterEl = document.getElementById('tryCounter');
    var progFill = document.getElementById('tryProgressFill');
    var listEl = document.getElementById('tryPiecesList');
    var bundleOldEl = document.getElementById('tryBundleOld');
    var bundleFinalEl = document.getElementById('tryBundleFinal');
    var addBundleBtn = document.getElementById('tryAddBundleBtn');
    var wishLookBtn = document.getElementById('tryWishLookBtn');
    if (!carousel || !listEl) return;

    var looks = L.TRY_LOOKS;
    var activeIdx = looks.length - 1; // Default to Rose-Gold Lehenga Saree
    var soloMode = false;

    carousel.innerHTML = looks.map(function (lk, i) {
      return (
        '<div class="try-model-slot" data-look-idx="' + i + '">' +
          '<img src="' + lk.img + '" alt="' + escapeAttr(lk.name) + '">' +
        '</div>'
      );
    }).join('');

    var slots = Array.prototype.slice.call(carousel.querySelectorAll('.try-model-slot'));

    function wrapDelta(i, center, total) {
      var d = i - center;
      if (d > total / 2) d -= total;
      if (d < -total / 2) d += total;
      return d;
    }

    function renderTry() {
      var lk = looks[activeIdx];
      stageCol.setAttribute('data-solo', soloMode ? 'true' : 'false');

      slots.forEach(function (slot, i) {
        var d = wrapDelta(i, activeIdx, looks.length);
        var abs = Math.abs(d);
        var isCenter = d === 0;
        slot.classList.toggle('is-center', isCenter);

        if (soloMode) {
          if (isCenter) {
            slot.style.transform = 'translate3d(0, -10px, 0) scale(1.13)';
            slot.style.opacity = '1';
            slot.style.filter = 'blur(0px)';
            slot.style.zIndex = '20';
          } else {
            var outX = d < 0 ? -520 : 520;
            slot.style.transform = 'translate3d(' + outX + 'px, 20px, 0) scale(0.62)';
            slot.style.opacity = '0';
            slot.style.filter = 'blur(8px)';
            slot.style.zIndex = '1';
          }
          return;
        }

        if (abs > 2) {
          slot.style.transform = 'translate3d(' + (d > 0 ? 540 : -540) + 'px, 24px, 0) scale(0.5)';
          slot.style.opacity = '0';
          slot.style.filter = 'blur(8px)';
          slot.style.zIndex = '1';
        } else {
          var tx = d * 212;
          var ty = abs * 16;
          var sc = abs === 0 ? 1 : (abs === 1 ? 0.78 : 0.6);
          var op = abs === 0 ? 1 : (abs === 1 ? 0.64 : 0.3);
          var bl = abs === 0 ? 0 : (abs === 1 ? 2.4 : 4.6);
          slot.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0) scale(' + sc + ')';
          slot.style.opacity = String(op);
          slot.style.filter = 'blur(' + bl + 'px)';
          slot.style.zIndex = String(15 - abs * 4);
        }
      });

      counterEl.textContent = (activeIdx + 1) + ' of ' + looks.length + ' · ' + lk.name;
      progFill.style.width = (((activeIdx + 1) / looks.length) * 100) + '%';

      listEl.innerHTML = lk.pieces.map(function (p) {
        var liked = isWishlisted(p.id);
        return (
          '<div class="piece-row">' +
            '<div class="piece-thumb">' +
              '<img src="' + p.img + '" alt="' + escapeAttr(p.name) + '">' +
              '<span class="piece-num">' + p.num + '</span>' +
            '</div>' +
            '<div style="min-width:0">' +
              '<div class="piece-tag">' + escapeHtml(p.tag) + '</div>' +
              '<div class="piece-name">' + escapeHtml(p.name) + '</div>' +
              '<div class="piece-price">' + L.formatINR(p.price) + '</div>' +
            '</div>' +
            '<div class="piece-acts">' +
              '<button type="button" class="piece-btn ' + (liked ? 'is-liked' : '') + '" data-wish-id="' + p.id + '" data-piece-wish="' + p.id + '" aria-label="Wishlist ' + escapeAttr(p.name) + '">' + (liked ? '♥' : '♡') + '</button>' +
              '<button type="button" class="piece-btn" data-piece-add="' + p.id + '" aria-label="Add ' + escapeAttr(p.name) + ' to bag">+</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      var pricing = L.calcBundlePricing(lk.pieces.map(function (p) { return p.price; }), 10);
      bundleOldEl.textContent = L.formatINR(pricing.original);
      bundleFinalEl.textContent = L.formatINR(pricing.finalPrice);
      wishLookBtn.setAttribute('data-wish-id', lk.id);
      var lookLiked = isWishlisted(lk.id);
      wishLookBtn.classList.toggle('is-liked', lookLiked);
      wishLookBtn.textContent = lookLiked ? '♥' : '♡';
    }

    function step(delta) {
      soloMode = false;
      activeIdx = (activeIdx + delta + looks.length) % looks.length;
      renderTry();
    }

    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });
    backBtn.addEventListener('click', function () {
      soloMode = false;
      renderTry();
    });

    // Click center -> toggle solo focus; click side -> bring to center
    slots.forEach(function (slot, i) {
      slot.addEventListener('click', function () {
        if (wasDragged) return;
        if (i === activeIdx) {
          soloMode = !soloMode;
          renderTry();
        } else {
          soloMode = false;
          activeIdx = i;
          renderTry();
        }
      });
    });

    // Pointer drag support
    var dragStartX = 0;
    var isDown = false;
    var wasDragged = false;
    carousel.addEventListener('pointerdown', function (e) {
      isDown = true;
      wasDragged = false;
      dragStartX = e.clientX;
    });
    window.addEventListener('pointermove', function (e) {
      if (!isDown) return;
      var dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 48) {
        wasDragged = true;
        isDown = false;
        step(dx < 0 ? 1 : -1);
      }
    });
    window.addEventListener('pointerup', function () {
      isDown = false;
      setTimeout(function () { wasDragged = false; }, 60);
    });

    // Panel piece actions
    listEl.addEventListener('click', function (e) {
      var lk = looks[activeIdx];
      var addBtn = e.target.closest('[data-piece-add]');
      if (addBtn) {
        var pid = addBtn.getAttribute('data-piece-add');
        var piece = lk.pieces.find(function (x) { return x.id === pid; });
        if (piece) addToBag({ id: piece.id, slug: piece.slug || lk.catalogSlug, name: piece.name, price: piece.price, img: piece.img, color: lk.name });
        return;
      }
      var wishBtn = e.target.closest('[data-piece-wish]');
      if (wishBtn) {
        var wid = wishBtn.getAttribute('data-piece-wish');
        var wpiece = lk.pieces.find(function (x) { return x.id === wid; });
        if (wpiece) toggleWishlistItem({ id: wpiece.id, name: wpiece.name, price: wpiece.price, img: wpiece.img });
      }
    });

    addBundleBtn.addEventListener('click', function () {
      var lk = looks[activeIdx];
      var pricing = L.calcBundlePricing(lk.pieces.map(function (p) { return p.price; }), 10);
      addToBag({
        id: 'bundle-' + lk.id,
        slug: lk.catalogSlug,
        name: 'Full Look · ' + lk.name + ' (6 pieces, 10% off)',
        price: pricing.finalPrice,
        oldPrice: pricing.original,
        img: lk.img,
        size: '6-Piece Styled Set',
        color: lk.name,
      });
    });

    wishLookBtn.addEventListener('click', function () {
      var lk = looks[activeIdx];
      var pricing = L.calcBundlePricing(lk.pieces.map(function (p) { return p.price; }), 10);
      toggleWishlistItem({ id: lk.id, name: 'Full Look · ' + lk.name, price: pricing.finalPrice, img: lk.img });
    });

    renderTry();
  }

  /* ========================================================================
     4. Pick a Silk (Curved Fanned Arc + Cursor 3D Tilt + Press Squish)
     ======================================================================== */
  function initPickASilk() {
    var stage = document.getElementById('pickArcStage');
    var track = document.getElementById('pickArcTrack');
    var prevBtn = document.getElementById('pickPrevBtn');
    var nextBtn = document.getElementById('pickNextBtn');
    if (!stage || !track) return;

    var silks = L.PICK_SILKS;
    // 12 seamless slots (2x the 6 unique styles) so cards ALWAYS fill 100% edge-to-edge symmetrically with zero right-side gap
    var ringLen = silks.length * 2;
    var currentFloat = 2; // Centers Rose-Gold Lehenga cleanly flanked by all other styles
    var targetFloat = 2;
    var velocity = 0;

    var dragging = false;
    var dragPointerId = null;
    var startX = 0;
    var lastX = 0;
    var lastT = 0;
    var startFloat = 2;
    var dragMovedPx = 0;
    var rafId = null;
    var wheelSnapTimer = null;

    var html = [];
    for (var sIdx = 0; sIdx < ringLen; sIdx++) {
      var s = silks[sIdx % silks.length];
      var liked = isWishlisted(s.id);
      html.push(
        '<div class="silk-card-slot" data-slot-idx="' + sIdx + '" data-silk-idx="' + (sIdx % silks.length) + '">' +
          '<article class="silk-card" style="--card-bg:' + s.bg + '">' +
            '<div class="silk-card-title">' + s.lines.map(escapeHtml).join('<br>') + '</div>' +
            '<img class="silk-card-model" src="' + s.img + '" alt="' + escapeAttr(s.name) + '" loading="lazy" draggable="false">' +
            '<button type="button" class="silk-card-wish ' + (liked ? 'is-liked' : '') + '" data-wish-id="' + s.id + '" data-silk-wish="' + s.id + '" aria-label="Save ' + escapeAttr(s.name) + '">' + (liked ? '♥' : '♡') + '</button>' +
            '<div class="silk-card-price">' + L.formatINR(s.price) + '</div>' +
            '<button type="button" class="silk-card-add" data-silk-add="' + s.id + '" aria-label="Add ' + escapeAttr(s.name) + ' to bag">+</button>' +
          '</article>' +
        '</div>'
      );
    }
    track.innerHTML = html.join('');

    var slots = Array.prototype.slice.call(track.querySelectorAll('.silk-card-slot'));

    function applyPickFrame() {
      var sw = stage.clientWidth || window.innerWidth || 1440;
      slots.forEach(function (slot, i) {
        var rel = L.wrapContinuousOffset(i, currentFloat, ringLen);
        var tr = L.computePickArcTransform(rel, velocity, sw);
        slot.style.transform =
          'translate3d(' + tr.x + 'px,' + tr.y + 'px,' + tr.z + 'px) rotateY(' + tr.rotateY + 'deg) rotate(' + tr.rotate + 'deg) scale(' + tr.scale + ')';
        slot.style.zIndex = String(tr.zIndex);
        slot.style.opacity = String(tr.opacity);
        slot.style.pointerEvents = tr.opacity > 0.1 ? 'auto' : 'none';
      });
      stage.setAttribute('data-drag-position', currentFloat.toFixed(3));
      stage.setAttribute('data-dragging', dragging ? 'true' : 'false');
    }

    function tick() {
      var diff = targetFloat - currentFloat;
      if (dragging) {
        currentFloat += diff * 0.36;
        velocity *= 0.85;
        applyPickFrame();
        rafId = requestAnimationFrame(tick);
        return;
      }
      currentFloat += diff * 0.13;
      velocity += (diff * 2.1 - velocity) * 0.18;

      if (Math.abs(diff) < 0.0012 && Math.abs(velocity) < 0.012) {
        currentFloat = targetFloat;
        velocity = 0;
        applyPickFrame();
        rafId = null;
        return;
      }
      applyPickFrame();
      rafId = requestAnimationFrame(tick);
    }

    function ensureLoop() {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    // Cursor 3D tilt + press squish on each card when idle
    slots.forEach(function (slot) {
      var card = slot.querySelector('.silk-card');
      card.addEventListener('pointermove', function (e) {
        if (dragging) return;
        var r = card.getBoundingClientRect();
        var relX = ((e.clientX - r.left) / r.width) * 2 - 1;
        var relY = ((e.clientY - r.top) / r.height) * 2 - 1;
        var tilt = L.computeCardTilt(relX, relY, 12);
        card.style.transform = 'perspective(900px) rotateX(' + tilt.rotateX + 'deg) rotateY(' + tilt.rotateY + 'deg) translateY(-6px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
        card.classList.remove('is-pressed');
      });
      card.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        card.classList.add('is-pressed');
      });
      card.addEventListener('pointerup', function () {
        card.classList.remove('is-pressed');
      });
    });

    // Smooth 60fps pointer drag along the curved arc with pointer capture
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      dragPointerId = e.pointerId;
      startX = e.clientX;
      lastX = e.clientX;
      lastT = performance.now();
      startFloat = currentFloat;
      targetFloat = currentFloat;
      dragMovedPx = 0;
      velocity = 0;
      clearTimeout(wheelSnapTimer);
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      ensureLoop();
    });

    stage.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var now = performance.now();
      var dt = Math.max(8, now - lastT) / 1000;
      var pxPerCard = Math.max(195, Math.min(275, (stage.clientWidth || 1440) * 0.18));
      var totalDx = e.clientX - startX;
      var stepDx = e.clientX - lastX;
      dragMovedPx = Math.max(dragMovedPx, Math.abs(totalDx));

      targetFloat = startFloat - totalDx / pxPerCard;
      var instVel = -(stepDx / pxPerCard) / dt;
      velocity = velocity * 0.6 + L.clamp(instVel, -5.5, 5.5) * 0.4;

      lastX = e.clientX;
      lastT = now;
      ensureLoop();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      if (dragPointerId !== null) {
        try { stage.releasePointerCapture(dragPointerId); } catch (_) {}
        dragPointerId = null;
      }
      slots.forEach(function (sl) {
        var c = sl.querySelector('.silk-card');
        if (c) c.classList.remove('is-pressed');
      });
      targetFloat = L.computeDragSnapTarget(targetFloat, velocity);
      ensureLoop();
    }

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    window.addEventListener('pointerup', endDrag);

    // Smooth horizontal trackpad / Shift+wheel scrolling
    stage.addEventListener('wheel', function (e) {
      var useHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!useHorizontal) return;
      var raw = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(raw) < 1) return;
      e.preventDefault();
      var deltaCards = raw / 250;
      targetFloat += deltaCards;
      velocity = L.clamp(velocity + deltaCards * 3.8, -4, 4);
      ensureLoop();
      clearTimeout(wheelSnapTimer);
      wheelSnapTimer = setTimeout(function () {
        targetFloat = Math.round(targetFloat);
        ensureLoop();
      }, 170);
    }, { passive: false });

    prevBtn.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) - 1;
      ensureLoop();
    });
    nextBtn.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) + 1;
      ensureLoop();
    });

    track.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-silk-add]');
      if (addBtn) {
        var s = silks.find(function (x) { return x.id === addBtn.getAttribute('data-silk-add'); });
        if (s) addToBag({ id: s.id, slug: s.slug, name: s.name, price: s.price, img: s.img });
        return;
      }
      var wishBtn = e.target.closest('[data-silk-wish]');
      if (wishBtn) {
        var sw = silks.find(function (x) { return x.id === wishBtn.getAttribute('data-silk-wish'); });
        if (sw) toggleWishlistItem({ id: sw.id, name: sw.name, price: sw.price, img: sw.img });
        return;
      }
      if (dragMovedPx > 8) return;
      var slot = e.target.closest('.silk-card-slot');
      if (slot) {
        var idx = parseInt(slot.getAttribute('data-slot-idx'), 10);
        var off = L.wrapContinuousOffset(idx, currentFloat, ringLen);
        if (Math.abs(off) >= 0.45) {
          targetFloat = Math.round(currentFloat + off);
          ensureLoop();
        }
      }
    });

    window.addEventListener('resize', applyPickFrame, { passive: true });
    applyPickFrame();
  }

  /* ========================================================================
     5 & 6. The Rack (Neighbor-Parting Clothes Rail + Blur-in-Place Detail)
     ======================================================================== */
  function initTheRack() {
    var section = document.getElementById('the-rack');
    var filtersEl = document.getElementById('rackFilters');
    var hangersEl = document.getElementById('rackHangers');
    var readoutName = document.getElementById('rackReadoutName');
    var readoutPrice = document.getElementById('rackReadoutPrice');
    var countNote = document.getElementById('rackCountNote');

    // Detail lift-off elements
    var detailOverlay = document.getElementById('rackDetailOverlay');
    var detailClose = document.getElementById('rackDetailClose');
    var detailPrev = document.getElementById('rackDetailPrev');
    var detailNext = document.getElementById('rackDetailNext');
    var detailVisual = document.getElementById('rackDetailVisual');
    var detailImg = document.getElementById('rackDetailImg');
    var detailName = document.getElementById('rackDetailName');
    var detailPrice = document.getElementById('rackDetailPrice');
    var viewFrontBtn = document.getElementById('rackViewFront');
    var viewBackBtn = document.getElementById('rackViewBack');
    var sizesWrap = document.getElementById('rackSizes');
    var addBtn = document.getElementById('rackDetailAddBtn');
    var wishBtn = document.getElementById('rackDetailWishBtn');
    var availLink = document.getElementById('rackAvailLink');
    var availNote = document.getElementById('rackAvailNote');
    if (!section || !filtersEl || !hangersEl) return null;

    var activeCat = 'all';
    var filtered = L.filterRackItems(L.RACK_ITEMS, activeCat);
    var hoveredIdx = -1;
    var detailIdx = -1;
    var detailView = 'front';
    var selectedSize = '';

    function renderFilters() {
      var counts = L.getRackCategoryCounts();
      filtersEl.innerHTML = L.RACK_CATEGORIES.map(function (c) {
        return (
          '<button type="button" class="rack-chip ' + (c.id === activeCat ? 'active' : '') + '" role="tab" aria-selected="' + (c.id === activeCat ? 'true' : 'false') + '" data-rack-cat="' + c.id + '">' +
            '<span>' + escapeHtml(c.label) + '</span>' +
            '<span class="chip-cnt">' + counts[c.id] + '</span>' +
          '</button>'
        );
      }).join('');
    }

    function applyRailOffsets() {
      var nodes = hangersEl.querySelectorAll('.hanger-item');
      var offsets = L.computeRailHangerOffsets(nodes.length, hoveredIdx);
      nodes.forEach(function (node, i) {
        var o = offsets[i];
        node.classList.toggle('is-hovered', o.isHovered);
        node.setAttribute('data-view', o.isHovered ? 'front' : 'side');
        node.style.transform = 'translateX(' + o.shiftX + 'px) rotateY(' + o.rotateY + 'deg) scale(' + o.scale + ')';
        node.style.zIndex = String(o.zIndex);
      });
      if (hoveredIdx >= 0 && filtered[hoveredIdx]) {
        readoutName.textContent = filtered[hoveredIdx].name;
        readoutPrice.textContent = L.formatINR(filtered[hoveredIdx].price, true);
      } else {
        readoutName.textContent = 'Hover a hanger to see the full dress · Click to lift off';
        readoutPrice.textContent = '';
      }
    }

    function renderHangers(animateSwap) {
      var doRender = function () {
        hoveredIdx = -1;
        var overlap = filtered.length > 7 ? '-10px' : (filtered.length > 4 ? '6px' : '18px');
        hangersEl.style.setProperty('--rail-overlap', overlap);
        hangersEl.innerHTML = filtered.map(function (it, i) {
          var sideSrc = it.sideImg || it.backImg || it.img;
          var frontSrc = it.frontImg || it.img;
          return (
            '<button type="button" class="hanger-item" data-hanger-idx="' + i + '" data-view="side" aria-label="' + escapeAttr(it.name) + ' · ' + L.formatINR(it.price) + '">' +
              '<img class="hanger-img-side" src="' + sideSrc + '" alt="' + escapeAttr(it.name) + ' side view">' +
              '<img class="hanger-img-front" src="' + frontSrc + '" alt="' + escapeAttr(it.name) + ' front view">' +
            '</button>'
          );
        }).join('');
        countNote.textContent = 'EXPLORE THE COLLECTION · ' + filtered.length + (filtered.length === 1 ? ' PIECE' : ' PIECES');
        applyRailOffsets();

        if (animateSwap) {
          hangersEl.classList.remove('is-swapping-out');
          hangersEl.classList.add('is-swapping-in');
          setTimeout(function () { hangersEl.classList.remove('is-swapping-in'); }, 450);
        }
      };

      if (animateSwap) {
        hangersEl.classList.add('is-swapping-out');
        setTimeout(doRender, 180);
      } else {
        doRender();
      }
    }

    function setCategory(catId) {
      if (catId === activeCat) return;
      activeCat = catId;
      filtered = L.filterRackItems(L.RACK_ITEMS, activeCat);
      renderFilters();
      renderHangers(true);
    }

    filtersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-rack-cat]');
      if (!btn) return;
      setCategory(btn.getAttribute('data-rack-cat'));
    });

    hangersEl.addEventListener('pointerover', function (e) {
      var item = e.target.closest('.hanger-item');
      if (!item) return;
      var idx = parseInt(item.getAttribute('data-hanger-idx'), 10);
      if (idx !== hoveredIdx) {
        hoveredIdx = idx;
        applyRailOffsets();
      }
    });

    hangersEl.addEventListener('pointerleave', function () {
      hoveredIdx = -1;
      applyRailOffsets();
    });

    hangersEl.addEventListener('focusin', function (e) {
      var item = e.target.closest('.hanger-item');
      if (!item) return;
      var idx = parseInt(item.getAttribute('data-hanger-idx'), 10);
      if (idx !== hoveredIdx) {
        hoveredIdx = idx;
        applyRailOffsets();
      }
    });

    hangersEl.addEventListener('focusout', function (e) {
      if (!hangersEl.contains(e.relatedTarget)) {
        hoveredIdx = -1;
        applyRailOffsets();
      }
    });

    hangersEl.addEventListener('click', function (e) {
      var item = e.target.closest('.hanger-item');
      if (!item) return;
      openDetail(parseInt(item.getAttribute('data-hanger-idx'), 10));
    });

    function syncDetailView() {
      var item = filtered[detailIdx];
      if (!item) return;
      detailName.textContent = item.name;
      detailPrice.textContent = L.formatINR(item.price, true);
      detailImg.src = detailView === 'back' ? (item.sideImg || item.backImg || item.img) : (item.frontImg || item.img);
      detailImg.alt = item.name;
      detailVisual.classList.toggle('is-back', detailView === 'back');
      viewFrontBtn.classList.toggle('active', detailView === 'front');
      viewBackBtn.classList.toggle('active', detailView === 'back');

      sizesWrap.querySelectorAll('.size-chip').forEach(function (c) {
        c.classList.toggle('active', c.getAttribute('data-size') === selectedSize);
      });

      if (selectedSize) {
        addBtn.textContent = 'ADD TO BAG';
        addBtn.classList.add('is-ready');
      } else {
        addBtn.textContent = 'SELECT A SIZE';
        addBtn.classList.remove('is-ready');
      }

      wishBtn.setAttribute('data-wish-id', item.id);
      var liked = isWishlisted(item.id);
      wishBtn.classList.toggle('is-liked', liked);
      wishBtn.textContent = liked ? '♥' : '♡';
      availNote.textContent = '';
    }

    function openDetail(idx) {
      detailIdx = idx;
      detailView = 'front';
      selectedSize = '';
      syncDetailView();
      section.classList.add('detail-open');
      detailOverlay.setAttribute('aria-hidden', 'false');
    }

    function closeDetail() {
      section.classList.remove('detail-open');
      detailOverlay.setAttribute('aria-hidden', 'true');
    }

    detailClose.addEventListener('click', closeDetail);
    detailPrev.addEventListener('click', function () {
      detailIdx = (detailIdx - 1 + filtered.length) % filtered.length;
      detailView = 'front';
      selectedSize = '';
      syncDetailView();
    });
    detailNext.addEventListener('click', function () {
      detailIdx = (detailIdx + 1) % filtered.length;
      detailView = 'front';
      selectedSize = '';
      syncDetailView();
    });

    viewFrontBtn.addEventListener('click', function () {
      detailView = 'front';
      syncDetailView();
    });
    viewBackBtn.addEventListener('click', function () {
      detailView = 'back';
      syncDetailView();
    });

    sizesWrap.addEventListener('click', function (e) {
      var chip = e.target.closest('.size-chip');
      if (!chip) return;
      selectedSize = chip.getAttribute('data-size');
      syncDetailView();
    });

    addBtn.addEventListener('click', function () {
      var item = filtered[detailIdx];
      if (!item) return;
      if (!selectedSize) {
        availNote.textContent = 'Please select a size (XS–XL) first.';
        return;
      }
      addToBag({ id: item.id, slug: item.slug, name: item.name, price: item.price, img: item.img, size: 'Size ' + selectedSize });
      addBtn.textContent = 'ADDED TO BAG ✓';
    });

    wishBtn.addEventListener('click', function () {
      var item = filtered[detailIdx];
      if (!item) return;
      toggleWishlistItem({ id: item.id, name: item.name, price: item.price, img: item.img });
    });

    availLink.addEventListener('click', function () {
      var item = filtered[detailIdx];
      if (!item) return;
      availNote.textContent = 'In stock at Asritha Fashion Mall, Lakshmipuram Main Rd, Guntur · ' + item.note;
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && section.classList.contains('detail-open')) {
        closeDetail();
      }
    });

    renderFilters();
    renderHangers(false);
    return { setCategory: setCategory };
  }

  /* ========================================================================
     7. The Muse Edit (Continuous Horizontal Portrait Marquee)
     ======================================================================== */
  function initMuseEdit() {
    var track = document.getElementById('museEditTrack');
    var cartBtn = document.getElementById('museEditCartBtn');
    if (!track) return;

    var cards = L.MUSE_EDIT_CARDS.concat(L.MUSE_EDIT_CARDS);
    track.innerHTML = cards.map(function (c) {
      return (
        '<article class="muse-edit-card">' +
          '<img src="' + c.img + '" alt="' + escapeAttr(c.name) + '" loading="lazy">' +
          '<div class="me-meta">' +
            '<div>' +
              '<div class="me-kicker">' + escapeHtml(c.kicker) + '</div>' +
              '<div class="me-name">' + escapeHtml(c.name) + '</div>' +
              '<div class="me-price">' + L.formatINR(c.price) + '</div>' +
            '</div>' +
            '<button type="button" class="me-add" data-me-add="' + c.id + '" aria-label="Add ' + escapeAttr(c.name) + ' to bag">+</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    track.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-me-add]');
      if (!btn) return;
      var item = L.MUSE_EDIT_CARDS.find(function (x) { return x.id === btn.getAttribute('data-me-add'); });
      if (item) addToBag({ id: item.id, slug: item.slug, name: item.name, price: item.price, img: item.img });
    });

    if (cartBtn) {
      cartBtn.addEventListener('click', function () { openDrawer('bagDrawer'); });
    }
  }

  /* ========================================================================
     8. The Muse Film (Gold Frame + Opposite-Scrolling Vertical Columns)
     ======================================================================== */
  function initMuseFilm() {
    var leftEl = document.getElementById('filmColLeft');
    var rightEl = document.getElementById('filmColRight');
    var video = document.getElementById('museFilmVideo');
    var soundBtn = document.getElementById('filmSoundBtn');
    var soundIco = document.getElementById('filmSoundIco');
    var soundLbl = document.getElementById('filmSoundLabel');

    if (leftEl) {
      var leftImgs = L.MUSE_FILM_LEFT.concat(L.MUSE_FILM_LEFT);
      leftEl.innerHTML = leftImgs.map(function (src) {
        return '<div class="film-col-card"><img src="' + src + '" alt="" loading="lazy"></div>';
      }).join('');
    }
    if (rightEl) {
      var rightImgs = L.MUSE_FILM_RIGHT.concat(L.MUSE_FILM_RIGHT);
      rightEl.innerHTML = rightImgs.map(function (src) {
        return '<div class="film-col-card"><img src="' + src + '" alt="" loading="lazy"></div>';
      }).join('');
    }
    if (soundBtn && video) {
      soundBtn.addEventListener('click', function () {
        video.muted = !video.muted;
        if (video.paused) video.play().catch(function () {});
        var on = !video.muted;
        soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        soundIco.textContent = on ? '🔊' : '🔇';
        soundLbl.textContent = on ? 'SOUND ON' : 'SOUND OFF';
      });
    }
  }

  /* ========================================================================
     9. The Muse Reels (Draggable 3D Concave Cylinder Arc + Fullscreen Lightbox)
     ======================================================================== */
  function initMuseReels() {
    var stage = document.getElementById('reelsStage');
    var track = document.getElementById('reelsTrack');
    var prevBtn = document.getElementById('reelPrevBtn');
    var pauseBtn = document.getElementById('reelPauseBtn');
    var nextBtn = document.getElementById('reelNextBtn');

    var lightbox = document.getElementById('reelLightbox');
    var rlClose = document.getElementById('rlCloseBtn');
    var rlIgOpenLink = document.getElementById('rlIgOpenLink');
    var rlIgFrame = document.getElementById('rlIgFrame');
    var rlPrevCard = document.getElementById('rlPrevCard');
    var rlNextCard = document.getElementById('rlNextCard');
    var rlPrevImg = document.getElementById('rlPrevImg');
    var rlNextImg = document.getElementById('rlNextImg');
    var rlKicker = document.getElementById('rlKicker');
    var rlTitle = document.getElementById('rlTitle');
    var rlCaption = document.getElementById('rlCaption');
    var rlPrice = document.getElementById('rlPrice');
    var rlAddBag = document.getElementById('rlAddBagBtn');
    if (!stage || !track) return;

    var reels = L.MUSE_REELS;
    // 15 persistent slots (3x the 5 official Instagram reels) so 11–13 cards sweep edge-to-edge across full 100vw seamlessly
    var ringLen = reels.length * 3;
    var currentFloat = 2; // Starts on REEL 03 · 10K Followers Bridal & Lavender Lehengas
    var targetFloat = 2;
    var velocity = 0;
    var activeIdx = 2;
    var paused = false;
    var progress = 0;

    var dragging = false;
    var dragPointerId = null;
    var dragStartX = 0;
    var dragLastX = 0;
    var dragLastT = 0;
    var dragStartFloat = 2;
    var dragMovedPx = 0;
    var rafId = null;
    var wheelSnapTimer = null;

    function getReelAt(idx) {
      return reels[((idx % reels.length) + reels.length) % reels.length];
    }

    function modRing(idx) {
      return ((idx % ringLen) + ringLen) % ringLen;
    }

    // Build 15 persistent 3D card nodes once
    var html = [];
    for (var s = 0; s < ringLen; s++) {
      var r = reels[s % reels.length];
      html.push(
        '<article class="reel-card" data-slot-idx="' + s + '">' +
          '<img src="' + r.img + '" alt="' + escapeAttr(r.title) + '" draggable="false">' +
          '<div class="reel-sheen" aria-hidden="true"></div>' +
          '<div class="reel-top-row">' +
            '<span class="reel-num-pill"><i class="reel-live-dot"></i>' + escapeHtml(r.num) + '</span>' +
            '<span class="reel-dur-pill">' + escapeHtml(r.duration) + '</span>' +
          '</div>' +
          '<div class="reel-play-btn" aria-hidden="true">▶</div>' +
          '<div class="reel-bottom-meta">' +
            '<div class="reel-fabric">' + escapeHtml(r.fabric) + '</div>' +
            '<div class="reel-title">' + escapeHtml(r.title) + '</div>' +
            '<div class="reel-loc">' + escapeHtml(r.location) + '</div>' +
          '</div>' +
          '<div class="reel-prog-bar"><span class="reel-prog-fill"></span></div>' +
        '</article>'
      );
    }
    track.innerHTML = html.join('');
    var cards = Array.prototype.slice.call(track.querySelectorAll('.reel-card'));

    function applyCylinderFrame() {
      var sw = stage.clientWidth || window.innerWidth || 1440;
      var nearestRing = modRing(Math.round(currentFloat));
      var nextActive = nearestRing % reels.length;
      if (nextActive !== activeIdx) {
        activeIdx = nextActive;
        progress = 0;
      }

      // Subtle 3D camera stage pitch & yaw while actively dragging/spinning
      var stageYaw = L.clamp(-velocity * 1.4, -5.5, 5.5);
      var stagePitch = L.clamp(Math.abs(velocity) * 0.7, 0, 2.8);
      var stageZ = dragging ? -22 : 0;
      track.style.transform =
        'translate3d(0,0,' + stageZ + 'px) rotateX(' + stagePitch.toFixed(2) + 'deg) rotateY(' + stageYaw.toFixed(2) + 'deg)';

      cards.forEach(function (card, i) {
        var off = L.wrapContinuousOffset(i, currentFloat, ringLen);
        var tr = L.computeReelCylinderTransform(off, velocity, sw);
        var isCenter = Math.abs(off) < 0.46;
        card.classList.toggle('is-center', isCenter);
        card.style.transform =
          'translate3d(' + tr.x + 'px,0,' + tr.z + 'px) rotateY(' + tr.rotateY + 'deg) rotateX(' + tr.rotateX + 'deg) scale(' + tr.scale + ')';
        card.style.opacity = String(tr.opacity);
        card.style.zIndex = String(tr.zIndex);
        card.style.filter = 'brightness(' + tr.brightness + ')';
        card.style.pointerEvents = tr.opacity > 0.08 ? 'auto' : 'none';

        var fill = card.querySelector('.reel-prog-fill');
        if (fill) {
          fill.style.width = isCenter ? (progress + '%') : '0%';
        }
      });

      stage.setAttribute('data-active-index', String(activeIdx));
      stage.setAttribute('data-drag-position', currentFloat.toFixed(3));
      stage.setAttribute('data-dragging', dragging ? 'true' : 'false');
    }

    function tick() {
      var diff = targetFloat - currentFloat;
      if (dragging) {
        currentFloat += diff * 0.36;
        velocity *= 0.85;
        applyCylinderFrame();
        rafId = requestAnimationFrame(tick);
        return;
      }
      currentFloat += diff * 0.13;
      velocity += (diff * 2.1 - velocity) * 0.18;

      if (Math.abs(diff) < 0.0012 && Math.abs(velocity) < 0.012) {
        currentFloat = targetFloat;
        velocity = 0;
        applyCylinderFrame();
        rafId = null;
        return;
      }
      applyCylinderFrame();
      rafId = requestAnimationFrame(tick);
    }

    function ensureLoop() {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function syncLightbox() {
      var cur = getReelAt(activeIdx);
      var prev = getReelAt(activeIdx - 1);
      var next = getReelAt(activeIdx + 1);
      rlKicker.textContent = cur.fabric;
      rlTitle.textContent = cur.title;
      if (rlCaption) rlCaption.textContent = cur.caption;
      rlPrice.textContent = L.formatINR(cur.price);
      rlPrevImg.src = prev.img;
      rlNextImg.src = next.img;
      if (rlIgOpenLink && cur.instagramUrl) {
        rlIgOpenLink.href = cur.instagramUrl;
      }
      if (rlIgFrame && cur.embedUrl) {
        rlIgFrame.title = cur.title + ' — ' + (cur.handle || '@asrithafashionmallguntur');
        if (rlIgFrame.getAttribute('data-shortcode') !== cur.shortcode) {
          rlIgFrame.src = cur.embedUrl;
          rlIgFrame.setAttribute('data-shortcode', cur.shortcode);
        }
      }
    }

    function openLightbox() {
      paused = true;
      pauseBtn.textContent = '▶';
      syncLightbox();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      if (rlIgFrame) {
        rlIgFrame.src = 'about:blank';
        rlIgFrame.removeAttribute('data-shortcode');
      }
    }

    // Continuous 60fps 3D pointer drag with pointer capture
    stage.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      dragPointerId = e.pointerId;
      dragStartX = e.clientX;
      dragLastX = e.clientX;
      dragLastT = performance.now();
      dragStartFloat = currentFloat;
      targetFloat = currentFloat;
      dragMovedPx = 0;
      velocity = 0;
      clearTimeout(wheelSnapTimer);
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      ensureLoop();
    });

    stage.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var now = performance.now();
      var dt = Math.max(8, now - dragLastT) / 1000;
      var pxPerCard = Math.max(190, Math.min(265, (stage.clientWidth || 1440) * 0.175));
      var totalDx = e.clientX - dragStartX;
      var stepDx = e.clientX - dragLastX;
      dragMovedPx = Math.max(dragMovedPx, Math.abs(totalDx));

      targetFloat = dragStartFloat - totalDx / pxPerCard;
      var instVel = -(stepDx / pxPerCard) / dt;
      velocity = velocity * 0.6 + L.clamp(instVel, -5.5, 5.5) * 0.4;

      dragLastX = e.clientX;
      dragLastT = now;
      ensureLoop();
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      if (dragPointerId !== null) {
        try { stage.releasePointerCapture(dragPointerId); } catch (_) {}
        dragPointerId = null;
      }
      targetFloat = L.computeDragSnapTarget(targetFloat, velocity);
      progress = 0;
      ensureLoop();
    }

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('resize', applyCylinderFrame, { passive: true });

    // Horizontal trackpad / Shift+wheel 3D spin (normal vertical page scroll stays untouched)
    stage.addEventListener('wheel', function (e) {
      var useHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!useHorizontal) return;
      var raw = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(raw) < 1) return;
      e.preventDefault();
      var deltaCards = raw / 240;
      targetFloat += deltaCards;
      velocity = L.clamp(velocity + deltaCards * 4.5, -4, 4);
      progress = 0;
      ensureLoop();
      clearTimeout(wheelSnapTimer);
      wheelSnapTimer = setTimeout(function () {
        targetFloat = Math.round(targetFloat);
        ensureLoop();
      }, 170);
    }, { passive: false });

    // Click center -> lightbox; click side -> glide smoothly in 3D
    track.addEventListener('click', function (e) {
      if (dragMovedPx > 8) return;
      var card = e.target.closest('.reel-card');
      if (!card) return;
      var slotIdx = parseInt(card.getAttribute('data-slot-idx'), 10);
      var off = L.wrapContinuousOffset(slotIdx, currentFloat, ringLen);
      if (Math.abs(off) < 0.46) {
        openLightbox();
      } else {
        targetFloat = Math.round(currentFloat + off);
        progress = 0;
        ensureLoop();
      }
    });

    prevBtn.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) - 1;
      progress = 0;
      ensureLoop();
    });
    nextBtn.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) + 1;
      progress = 0;
      ensureLoop();
    });
    pauseBtn.addEventListener('click', function () {
      paused = !paused;
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      pauseBtn.textContent = paused ? '▶' : '❚❚';
    });

    rlClose.addEventListener('click', closeLightbox);
    rlPrevCard.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) - 1;
      currentFloat = targetFloat;
      applyCylinderFrame();
      syncLightbox();
    });
    rlNextCard.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) + 1;
      currentFloat = targetFloat;
      applyCylinderFrame();
      syncLightbox();
    });
    rlAddBag.addEventListener('click', function () {
      var cur = getReelAt(activeIdx);
      addToBag({ id: cur.id, slug: cur.slug, name: cur.title, price: cur.price, img: cur.img });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });

    applyCylinderFrame();

    // Gentle progress bar tick (every 100ms, 6s per reel; pauses while dragging)
    setInterval(function () {
      if (paused || dragging || lightbox.classList.contains('is-open')) return;
      progress += 1.65;
      if (progress >= 100) {
        progress = 0;
        targetFloat = Math.round(targetFloat) + 1;
        ensureLoop();
      }
      var centerCard = track.querySelector('.reel-card.is-center .reel-prog-fill');
      if (centerCard) centerCard.style.width = progress + '%';
    }, 100);
  }

  /* ========================================================================
     10. The Bridal Collection (Draggable 3D Curved Arch Rainbow Fan)
     ======================================================================== */
  function initBridalCollection() {
    var stage = document.getElementById('bridalStage');
    var fan = document.getElementById('bridalFan');
    var nameEl = document.getElementById('bridalName');
    var noteEl = document.getElementById('bridalNote');
    var priceEl = document.getElementById('bridalPrice');
    var prevBtn = document.getElementById('bridalPrevBtn');
    var nextBtn = document.getElementById('bridalNextBtn');
    var addBtn = document.getElementById('bridalAddBtn');
    var wishBtn = document.getElementById('bridalWishBtn');
    if (!stage || !fan) return;

    var items = L.BRIDAL_ITEMS;
    var n = items.length;
    // 14 seamless slots (2x the 7 bridal arches) so continuous 3D dragging wraps cleanly off-screen with zero popping
    var ringLen = n * 2;
    var currentFloat = 3; // Starts on Rose-Gold Bridal Lehenga
    var targetFloat = 3;
    var velocity = 0;
    var activeIdx = 3;

    var dragging = false;
    var dragPointerId = null;
    var dragStartX = 0;
    var dragLastX = 0;
    var dragLastT = 0;
    var dragStartFloat = 3;
    var dragMovedPx = 0;
    var rafId = null;
    var wheelSnapTimer = null;

    var bHtml = [];
    for (var bi = 0; bi < ringLen; bi++) {
      var it = items[bi % n];
      bHtml.push(
        '<article class="bridal-card" data-slot-idx="' + bi + '" data-bridal-idx="' + (bi % n) + '">' +
          '<div class="bridal-card-inner">' +
            '<img src="' + it.img + '" alt="' + escapeAttr(it.name) + '" loading="lazy" draggable="false">' +
            '<div class="bridal-sheen" aria-hidden="true"></div>' +
          '</div>' +
          (it.discount ? '<span class="bridal-discount-tag">' + escapeHtml(it.discount) + '</span>' : '') +
        '</article>'
      );
    }
    fan.innerHTML = bHtml.join('');

    var cards = Array.prototype.slice.call(fan.querySelectorAll('.bridal-card'));

    function syncCaption(idx) {
      var cur = items[idx];
      if (!cur) return;
      nameEl.textContent = cur.name;
      noteEl.textContent = cur.note;
      priceEl.textContent = L.formatINR(cur.price);
      wishBtn.setAttribute('data-wish-id', cur.id);
      var liked = isWishlisted(cur.id);
      wishBtn.classList.toggle('is-liked', liked);
      wishBtn.textContent = liked ? '♥' : '♡';
    }

    function applyBridalFrame() {
      var sw = stage.clientWidth || window.innerWidth || 1440;
      var nearestIdx = ((Math.round(currentFloat) % n) + n) % n;
      if (nearestIdx !== activeIdx) {
        activeIdx = nearestIdx;
        syncCaption(activeIdx);
      }

      // Subtle 3D camera stage tilt when dragging through the full-width bridal rainbow arch
      var stageYaw = L.clamp(-velocity * 1.4, -5.5, 5.5);
      var stagePitch = L.clamp(Math.abs(velocity) * 0.7, 0, 2.6);
      var stageZ = dragging ? -20 : 0;
      fan.style.transform =
        'translate3d(0,0,' + stageZ + 'px) rotateX(' + stagePitch.toFixed(2) + 'deg) rotateY(' + stageYaw.toFixed(2) + 'deg)';

      cards.forEach(function (card, i) {
        var d = L.wrapContinuousOffset(i, currentFloat, ringLen);
        var tr = L.computeBridalArcTransform(d, velocity, sw);
        var isCenter = Math.abs(d) < 0.45;
        card.classList.toggle('is-center', isCenter);
        card.style.transform =
          'translate3d(' + tr.x + 'px,' + tr.y + 'px,' + tr.z + 'px) rotateY(' + tr.rotateY + 'deg) rotateX(' + tr.rotateX + 'deg) rotate(' + tr.rotate + 'deg) scale(' + tr.scale + ')';
        card.style.opacity = String(tr.opacity);
        card.style.zIndex = String(tr.zIndex);
        card.style.filter = 'brightness(' + tr.brightness + ')';
        card.style.pointerEvents = tr.opacity > 0.08 ? 'auto' : 'none';
      });

      stage.setAttribute('data-active-index', String(activeIdx));
      stage.setAttribute('data-drag-position', currentFloat.toFixed(3));
      stage.setAttribute('data-dragging', dragging ? 'true' : 'false');
    }

    function tick() {
      var diff = targetFloat - currentFloat;
      if (dragging) {
        currentFloat += diff * 0.36;
        velocity *= 0.85;
        applyBridalFrame();
        rafId = requestAnimationFrame(tick);
        return;
      }
      currentFloat += diff * 0.13;
      velocity += (diff * 2.1 - velocity) * 0.18;

      if (Math.abs(diff) < 0.0012 && Math.abs(velocity) < 0.012) {
        currentFloat = targetFloat;
        velocity = 0;
        applyBridalFrame();
        rafId = null;
        return;
      }
      applyBridalFrame();
      rafId = requestAnimationFrame(tick);
    }

    function ensureLoop() {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    // Continuous 60fps 3D pointer drag with pointer capture
    stage.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      dragPointerId = e.pointerId;
      dragStartX = e.clientX;
      dragLastX = e.clientX;
      dragLastT = performance.now();
      dragStartFloat = currentFloat;
      targetFloat = currentFloat;
      dragMovedPx = 0;
      velocity = 0;
      clearTimeout(wheelSnapTimer);
      stage.classList.add('is-dragging');
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      ensureLoop();
    });

    stage.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var now = performance.now();
      var dt = Math.max(8, now - dragLastT) / 1000;
      var pxPerCard = Math.max(190, Math.min(270, (stage.clientWidth || 1440) * 0.18));
      var totalDx = e.clientX - dragStartX;
      var stepDx = e.clientX - dragLastX;
      dragMovedPx = Math.max(dragMovedPx, Math.abs(totalDx));

      targetFloat = dragStartFloat - totalDx / pxPerCard;
      var instVel = -(stepDx / pxPerCard) / dt;
      velocity = velocity * 0.6 + L.clamp(instVel, -5.5, 5.5) * 0.4;

      dragLastX = e.clientX;
      dragLastT = now;
      ensureLoop();
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('is-dragging');
      if (dragPointerId !== null) {
        try { stage.releasePointerCapture(dragPointerId); } catch (_) {}
        dragPointerId = null;
      }
      targetFloat = L.computeDragSnapTarget(targetFloat, velocity);
      ensureLoop();
    }

    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('resize', applyBridalFrame, { passive: true });

    // Horizontal trackpad / Shift+wheel 3D spin
    stage.addEventListener('wheel', function (e) {
      var useHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!useHorizontal) return;
      var raw = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(raw) < 1) return;
      e.preventDefault();
      var deltaCards = raw / 240;
      targetFloat += deltaCards;
      velocity = L.clamp(velocity + deltaCards * 3.8, -4, 4);
      ensureLoop();
      clearTimeout(wheelSnapTimer);
      wheelSnapTimer = setTimeout(function () {
        targetFloat = Math.round(targetFloat);
        ensureLoop();
      }, 170);
    }, { passive: false });

    cards.forEach(function (card, i) {
      card.addEventListener('click', function () {
        if (dragMovedPx > 8) return;
        var off = L.wrapContinuousOffset(i, currentFloat, ringLen);
        targetFloat = Math.round(currentFloat + off);
        ensureLoop();
      });
    });

    prevBtn.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) - 1;
      ensureLoop();
    });
    nextBtn.addEventListener('click', function () {
      targetFloat = Math.round(targetFloat) + 1;
      ensureLoop();
    });
    addBtn.addEventListener('click', function () {
      var cur = items[activeIdx];
      addToBag({ id: cur.id, slug: cur.slug, name: cur.name, price: cur.price, img: cur.img, color: 'Asritha Bridal Edit' });
    });
    wishBtn.addEventListener('click', function () {
      var cur = items[activeIdx];
      toggleWishlistItem({ id: cur.id, name: cur.name, price: cur.price, img: cur.img });
    });

    syncCaption(activeIdx);
    applyBridalFrame();
  }

  /* ========================================================================
     11. Three Silks, One Weave (3 Interlacing Zari-Bordered Silk Ribbons)
     ======================================================================== */
  function initThreeWeaves() {
    var svg = document.getElementById('weaveSvg');
    var swatchesEl = document.getElementById('weaveSwatches');
    var slotListEl = document.getElementById('weaveSlotList');
    var totalEl = document.getElementById('weaveTotalPrice');
    var saveTagEl = document.getElementById('weaveSaveBadge');
    var addTrioBtn = document.getElementById('weaveAddTrioBtn');
    if (!svg || !swatchesEl) return;

    // 3 sinusoidal crossing silk paths across viewBox 0..1200 x 0..320
    var PATHS = [
      'M -40,92 C 180,92 260,236 460,236 C 660,236 740,86 940,86 C 1070,86 1140,188 1240,188',
      'M -40,228 C 180,228 260,84 460,84 C 660,84 740,232 940,232 C 1070,232 1140,132 1240,132',
      'M -40,160 C 160,64 310,256 600,160 C 890,64 1040,256 1240,160',
    ];

    // Pre-select 3 signature silks so the woven loom looks jewel-rich immediately & responds live to clicks
    var selectedIds = ['sw-1', 'sw-2', 'sw-3'];

    function ribbonSvgLayer(slotIdx, sw, clipId) {
      var d = PATHS[slotIdx];
      var clipAttr = clipId ? ' clip-path="url(#' + clipId + ')"' : '';
      return (
        '<g class="weave-ribbon-group"' + clipAttr + '>' +
          '<!-- Outer gold zari border -->' +
          '<path d="' + d + '" fill="none" stroke="' + sw.zari + '" stroke-width="34" stroke-linecap="round" opacity="0.95"/>' +
          '<!-- Rich silk body -->' +
          '<path d="' + d + '" fill="none" stroke="url(#silkGrad' + slotIdx + ')" stroke-width="24" stroke-linecap="round"/>' +
          '<!-- Subtle temple zari weave stitch -->' +
          '<path d="' + d + '" fill="none" stroke="rgba(255,238,186,0.52)" stroke-width="2" stroke-dasharray="6 10" stroke-linecap="round"/>' +
        '</g>'
      );
    }

    function renderWeave() {
      var chosen = selectedIds.map(function (id) {
        return L.WEAVE_SWATCHES.find(function (s) { return s.id === id; });
      }).filter(Boolean);

      var defs =
        '<defs>' +
          chosen.map(function (sw, idx) {
            return (
              '<linearGradient id="silkGrad' + idx + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
                '<stop offset="0%" stop-color="' + sw.body + '"/>' +
                '<stop offset="50%" stop-color="' + sw.bodyLight + '"/>' +
                '<stop offset="100%" stop-color="' + sw.body + '"/>' +
              '</linearGradient>'
            );
          }).join('') +
          '<!-- Over-under interlacing clip windows -->' +
          '<clipPath id="weaveOverRight"><rect x="640" y="0" width="560" height="320"/></clipPath>' +
          '<clipPath id="weaveOverMid"><rect x="330" y="0" width="290" height="320"/></clipPath>' +
        '</defs>';

      // Delicate golden guide threads always visible underneath
      var guides = PATHS.map(function (d) {
        return '<path d="' + d + '" fill="none" stroke="rgba(200,155,79,0.34)" stroke-width="1.5" stroke-dasharray="4 6"/>';
      }).join('');

      var ribbons = '';
      if (chosen[0]) ribbons += ribbonSvgLayer(0, chosen[0], '');
      if (chosen[1]) ribbons += ribbonSvgLayer(1, chosen[1], '');
      if (chosen[2]) ribbons += ribbonSvgLayer(2, chosen[2], '');
      // Interlacing over-passes so ribbons genuinely weave over & under each other!
      if (chosen[0] && chosen[1]) ribbons += ribbonSvgLayer(0, chosen[0], 'weaveOverRight');
      if (chosen[1] && chosen[2]) ribbons += ribbonSvgLayer(1, chosen[1], 'weaveOverMid');

      svg.innerHTML = defs + guides + ribbons;

      // Left slot badges
      slotListEl.innerHTML = [0, 1, 2].map(function (i) {
        var sw = chosen[i];
        if (!sw) {
          return '<div class="weave-slot-pill" style="opacity:0.55"><span>' + (i + 1) + ' · Empty strand</span></div>';
        }
        return (
          '<div class="weave-slot-pill">' +
            '<span class="weave-slot-dot" style="background:' + sw.body + '"></span>' +
            '<span>' + (i + 1) + ' · ' + escapeHtml(sw.name) + '</span>' +
          '</div>'
        );
      }).join('');

      // Pricing & CTA
      var discountPct = chosen.length === 3 ? 10 : 0;
      var pricing = L.calcBundlePricing(chosen.map(function (s) { return s.price; }), discountPct);
      totalEl.textContent = L.formatINR(pricing.finalPrice);
      saveTagEl.textContent = discountPct ? '· SAVE 10%' : '';
      if (chosen.length === 0) {
        addTrioBtn.disabled = true;
        addTrioBtn.textContent = 'Select 1–3 styles';
      } else if (chosen.length === 3) {
        addTrioBtn.disabled = false;
        addTrioBtn.textContent = 'Add trio to bag';
      } else {
        addTrioBtn.disabled = false;
        addTrioBtn.textContent = 'Add ' + chosen.length + (chosen.length === 1 ? ' style' : ' styles') + ' to bag';
      }

      // Swatches
      swatchesEl.innerHTML = L.WEAVE_SWATCHES.map(function (sw) {
        var slotPos = selectedIds.indexOf(sw.id);
        var isSel = slotPos !== -1;
        return (
          '<button type="button" class="swatch-btn ' + (isSel ? 'is-selected' : '') + '" data-swatch-id="' + sw.id + '">' +
            '<span class="swatch-disc" style="background:linear-gradient(135deg,' + sw.body + ' 0%,' + sw.bodyLight + ' 62%,' + sw.zari + ' 100%)">' +
              (isSel ? '<span class="swatch-badge">' + (slotPos + 1) + '</span>' : '') +
            '</span>' +
            '<span class="swatch-name">' + escapeHtml(sw.name) + '</span>' +
            '<span class="swatch-price">' + L.formatINR(sw.price) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    swatchesEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-swatch-id]');
      if (!btn) return;
      selectedIds = L.updateTrioSelection(selectedIds, btn.getAttribute('data-swatch-id'), 3);
      renderWeave();
    });

    addTrioBtn.addEventListener('click', function () {
      var chosen = selectedIds.map(function (id) {
        return L.WEAVE_SWATCHES.find(function (s) { return s.id === id; });
      }).filter(Boolean);
      if (!chosen.length) return;
      var discountPct = chosen.length === 3 ? 10 : 0;
      var pricing = L.calcBundlePricing(chosen.map(function (s) { return s.price; }), discountPct);
      addToBag({
        id: 'weave-' + selectedIds.join('-'),
        slug: chosen[0].slug || 'rose-gold-lehenga-saree',
        name: (chosen.length === 3 ? 'Asritha Festive Trio · ' : 'Asritha Bundle · ') + chosen.map(function (s) { return s.name; }).join(' + '),
        price: pricing.finalPrice,
        oldPrice: pricing.original,
        img: 'assets/img/wedding.jpg',
        size: chosen.length + ' Curated Styles',
        color: 'Asritha Trio Bundle',
      });
    });

    renderWeave();
  }

  /* ========================================================================
     Slide-Over Drawers & Newsletter
     ======================================================================== */
  var drawerBackdrop = document.getElementById('drawerBackdrop');

  function openDrawer(id) {
    closeAllDrawers();
    var d = document.getElementById(id);
    if (!d) return;
    if (id === 'bagDrawer') syncBagUI();
    if (id === 'wishlistDrawer') syncWishlistUI();
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    if (drawerBackdrop) {
      drawerBackdrop.classList.add('is-open');
      drawerBackdrop.setAttribute('aria-hidden', 'false');
    }
  }

  function closeAllDrawers() {
    document.querySelectorAll('.side-drawer').forEach(function (d) {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
    });
    if (drawerBackdrop) {
      drawerBackdrop.classList.remove('is-open');
      drawerBackdrop.setAttribute('aria-hidden', 'true');
    }
  }

  function initDrawersAndFooter() {
    var openBagBtn = document.getElementById('openBagBtn');
    var openWishBtn = document.getElementById('openWishlistBtn');
    if (openBagBtn) openBagBtn.addEventListener('click', function () { openDrawer('bagDrawer'); });
    if (openWishBtn) openWishBtn.addEventListener('click', function () { openDrawer('wishlistDrawer'); });
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeAllDrawers);
    document.querySelectorAll('[data-close-drawer]').forEach(function (btn) {
      btn.addEventListener('click', closeAllDrawers);
    });

    var bagBody = document.getElementById('bagDrawerBody');
    if (bagBody) {
      bagBody.addEventListener('click', function (e) {
        var cart = window.Asritha && window.Asritha.Cart;
        if (!cart) return;
        var inc = e.target.closest('[data-bag-inc]');
        if (inc) {
          var key = inc.getAttribute('data-bag-inc');
          var found = cart.get().find(function (x) { return x.key === key; });
          if (found) cart.updateQty(key, found.qty + 1);
          syncBagUI();
          return;
        }
        var dec = e.target.closest('[data-bag-dec]');
        if (dec) {
          var dkey = dec.getAttribute('data-bag-dec');
          var dfound = cart.get().find(function (x) { return x.key === dkey; });
          if (dfound) cart.updateQty(dkey, dfound.qty - 1);
          syncBagUI();
        }
      });
    }

    var wishBody = document.getElementById('wishDrawerBody');
    if (wishBody) {
      wishBody.addEventListener('click', function (e) {
        var toBag = e.target.closest('[data-wish-to-bag]');
        if (toBag) {
          var id = toBag.getAttribute('data-wish-to-bag');
          var item = getWishlist().find(function (x) { return x.id === id; });
          if (item) addToBag(item);
          return;
        }
        var del = e.target.closest('[data-wish-del]');
        if (del) {
          var did = del.getAttribute('data-wish-del');
          saveWishlist(getWishlist().filter(function (x) { return x.id !== did; }));
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAllDrawers();
    });

    var form = document.getElementById('newsletterForm');
    var emailInput = document.getElementById('newsletterEmail');
    var msgEl = document.getElementById('newsletterMsg');
    if (form && emailInput && msgEl) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var val = emailInput.value.trim();
        if (!val) return;
        emailInput.value = '';
        msgEl.textContent = 'Thank you — you are on the Asritha Fashion Mall Guntur preview list.';
      });
    }
  }

  /* ========================================================================
     Bootstrap Everything
     ======================================================================== */
  initCurtain();
  initScrollHero();
  initNavbar();
  var rackApi = initTheRack();
  initSixMoods(rackApi ? rackApi.setCategory : null);
  initTryTheLook();
  initPickASilk();
  initMuseEdit();
  initMuseFilm();
  initMuseReels();
  initBridalCollection();
  initThreeWeaves();
  initDrawersAndFooter();
  syncBagUI();
  syncWishlistUI();
})();
