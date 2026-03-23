/* ============================================================
   The Faery Side — main.js
   faerytech.org
   
   Handles:
     - Copyright year
     - Hamburger nav
     - Petal animation (homepage)
     - Homepage featured work tabs
     - Gallery filter buttons
     - Gallery lightbox + print checkout
     - Contact form: success message + print pre-fill
     - Quiz logic (on quiz.html only)
     - Blog page: fetches posts + map stops from CMS Worker
   ============================================================ */

/* ---- Worker URLs — update once deployed ---- */
const CMS_API  = 'https://faeryside-cms.moore-madyson.workers.dev';
const SHOP_API = 'https://faeryside-shop.moore-madyson.workers.dev';

/* ---- Print prices (must match Stripe Worker) ---- */
const PRINT_PRICES = {
  '5×7':   18,
  '8×10':  24,
  '11×14': 32,
  '16×20': 45,
};

/* ---- Artwork data — single source of truth for gallery + lightbox ---- */
/* Categories: 'traditional' | 'digital' | 'photography'                 */
/* To swap images to external URLs later, update the `file` property here */
const ARTWORKS = [

  /* ---- TRADITIONAL MEDIA ---- */
  {
    id: 'wanda',
    file: 'images/wandapainting.png',
    title: 'Wanda',
    medium: 'Acrylic on canvas',
    year: '2024',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'rainbow',
    file: 'images/rainbowpainting.png',
    title: 'Rainbow',
    medium: 'Pastels',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14', '16×20'],
    price: 'from $18'
  },
  {
    id: 'sea',
    file: 'images/sea.png',
    title: 'Sea',
    medium: 'Acrylic on canvas',
    year: '2024',
    category: 'traditional',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'trees',
    file: 'images/tree_painting.png',
    title: 'Tree Study',
    medium: 'Watercolor',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'forest',
    file: 'images/forest.png',
    title: 'Forest',
    medium: 'Acrylic on canvas',
    year: '2024',
    category: 'traditional',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'dreamer',
    file: 'images/fantasypainting.png',
    title: 'Green Reverie',
    medium: 'Marker pen',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10'],
    price: 'from $18'
  },
  {
    id: 'alienplanet',
    file: 'images/alienplanet.png',
    title: 'Alien Planet',
    medium: 'Marker',
    year: '2025',
    category: 'traditional',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'fairy',
    file: 'images/fairy.png',
    title: 'Night Fairy',
    medium: 'Colored pencil',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'meadowsweet',
    file: 'images/meadowsweet.png',
    title: 'Meadowsweet',
    medium: 'Colored pencil',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'turtlehome',
    file: 'images/turtlehome.png',
    title: 'The Little House',
    medium: 'Watercolor & colored pencil',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'turtlecamp',
    file: 'images/turtlecamp.png',
    title: 'Turtle Camp',
    medium: 'Watercolor & colored pencil',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10'],
    price: 'from $18'
  },
  {
    id: 'flowerpicking',
    file: 'images/flowerpicking.png',
    title: 'Flower Picking',
    medium: 'Watercolor',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'girlinthewoods',
    file: 'images/girlinthewoods.png',
    title: 'Into the Forest',
    medium: 'Colored pencil',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'camping',
    file: 'images/camping.png',
    title: 'Campfire',
    medium: 'Marker',
    year: '2025',
    category: 'traditional',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'tree',
    file: 'images/tree.png',
    title: 'The Old Oak',
    medium: 'Watercolor & mixed media',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14', '16×20'],
    price: 'from $18'
  },
  {
    id: 'maid',
    file: 'images/maid.png',
    title: 'The Maid',
    medium: 'Colored pencil',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10'],
    price: 'from $18'
  },
  {
    id: 'magdalenefull',
    file: 'images/magdalenefull.png',
    title: 'Magdalene Full',
    medium: 'Watercolor',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'magdalene',
    file: 'images/magdalene.png',
    title: 'Magdalene',
    medium: 'Colored pencil',
    year: '2025',
    category: 'traditional',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },

  /* ---- DIGITAL MEDIA ---- */
  {
    id: 'windandfire',
    file: 'images/windandfire.png',
    title: 'Wind & Fire',
    medium: 'Digital illustration',
    year: '2025',
    category: 'digital',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'druid',
    file: 'images/druid.png',
    title: 'Druid',
    medium: 'Digital illustration',
    year: '2025',
    category: 'digital',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'cosmic',
    file: 'images/cosmic.png',
    title: 'Cosmic',
    medium: 'Digital illustration',
    year: '2025',
    category: 'digital',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'evan',
    file: 'images/Evan.jpg',
    title: 'Evan',
    medium: 'Digital illustration',
    year: '2025',
    category: 'digital',
    sizes: ['5×7', '8×10', '11×14'],
    price: 'from $18'
  },
  {
    id: 'portrait',
    file: 'images/portrait.png',
    title: 'Green Eye',
    medium: 'Digital illustration',
    year: '2025',
    category: 'digital',
    sizes: ['5×7', '8×10'],
    price: 'from $18'
  },

  /* ---- PHOTOGRAPHY ---- */
  {
    id: 'photo_doublerainbow',
    file: 'images/photo_doublerainbow.png',
    title: 'Double Rainbow',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_tree',
    file: 'images/photo_tree.png',
    title: 'Looking Up',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_winterpath',
    file: 'images/photo_winterpath.png',
    title: 'Winter Path',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_winter',
    file: 'images/photo_winter.png',
    title: 'Winter Farm',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_city',
    file: 'images/photo_city.png',
    title: 'Houston',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_highway',
    file: 'images/photo_highway.png',
    title: 'Sunset Highway',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_park',
    file: 'images/photo_park.png',
    title: 'Autumn Park',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_rainbowtown',
    file: 'images/photo_rainbowtown.png',
    title: 'Rainbow Town',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  },
  {
    id: 'photo_sunsetbarn',
    file: 'images/photo_sunsetbarn.png',
    title: 'Sunset Barn',
    medium: 'Photography',
    year: '2025',
    category: 'photography',
    sizes: ['8×10', '11×14', '16×20'],
    price: 'from $22'
  }
];

/* ============================================================
   INIT on DOMContentLoaded
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ---- Copyright year ---- */
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---- Hamburger menu ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Petal field (homepage only) ---- */
  const petalField = document.getElementById('petalField');
  if (petalField) spawnPetals(petalField);

  /* ---- Homepage featured work tabs ---- */
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (tabBtns.length > 0) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-tab');
        tabBtns.forEach(function (b)   { b.classList.remove('active'); });
        tabPanels.forEach(function (p) { p.classList.remove('active'); });
        btn.classList.add('active');
        const panel = document.getElementById('tab-' + target);
        if (panel) panel.classList.add('active');
      });
    });
  }

  /* ---- Gallery filter buttons ---- */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item[data-category]');

  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        galleryItems.forEach(function (item) {
          const show = cat === 'all' || item.getAttribute('data-category') === cat;
          item.classList.toggle('hidden', !show);
        });
      });
    });
  }

  /* ---- Gallery lightbox ---- */
  initLightbox();

  /* ---- Contact form: success + print pre-fill ---- */
  initContactForm();

  /* ---- Quiz (only runs if quiz elements exist) ---- */
  if (document.getElementById('screen-intro')) {
    initQuiz();
    initStarfield();
  }

  /* ---- Blog page ---- */
  initBlogPage();

});

/* ============================================================
   PETAL SPAWN
   ============================================================ */
function spawnPetals(container) {
  const petalA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 30"><ellipse cx="10" cy="15" rx="6" ry="13" fill="#f5c842" opacity="0.7"/></svg>';
  const petalB = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 28"><ellipse cx="9" cy="14" rx="5" ry="12" fill="#e8a87c" opacity="0.6"/></svg>';
  const variants = [petalA, petalB];

  for (var i = 0; i < 18; i++) {
    var el       = document.createElement('div');
    var size     = 12 + Math.random() * 18;
    var duration = 8 + Math.random() * 14;
    var delay    = Math.random() * 12;
    var svgStr   = variants[Math.floor(Math.random() * variants.length)];
    var blob     = new Blob([svgStr], { type: 'image/svg+xml' });
    var url      = URL.createObjectURL(blob);

    el.classList.add('petal');
    el.style.width              = size + 'px';
    el.style.height             = size + 'px';
    el.style.left               = Math.random() * 100 + '%';
    el.style.animationDuration  = duration + 's';
    el.style.animationDelay     = '-' + delay + 's';
    el.style.backgroundImage    = 'url(' + url + ')';
    el.style.backgroundSize     = 'contain';
    el.style.backgroundRepeat   = 'no-repeat';
    container.appendChild(el);
  }
}

/* ============================================================
   LIGHTBOX
   ============================================================ */
function initLightbox() {
  var lightbox   = document.getElementById('lightbox');
  var backdrop   = document.getElementById('lightboxBackdrop');
  var imgEl      = document.getElementById('lightboxImg');
  var titleEl    = document.getElementById('lightboxTitle');
  var metaEl     = document.getElementById('lightboxMeta');
  var sizesEl    = document.getElementById('lightboxSizes');
  var priceEl    = document.getElementById('lightboxPrice');
  var buyEl      = document.getElementById('lightboxBuy');
  var closeBtn   = document.getElementById('lightboxClose');
  var prevBtn    = document.getElementById('lightboxPrev');
  var nextBtn    = document.getElementById('lightboxNext');

  if (!lightbox) return;

  var currentIndex  = 0;
  var currentArtId  = null;
  var selectedSize  = null;

  function getVisibleItems() {
    return Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
  }

  function openAt(index, items) {
    var item  = items[index];
    if (!item) return;
    currentIndex = index;

    var artId = item.getAttribute('data-art-id');
    var art   = ARTWORKS.find(function (a) { return a.id === artId; });
    if (!art) return;

    currentArtId = artId;
    selectedSize = art.sizes[0]; /* default to first size */

    imgEl.src             = art.file;
    imgEl.alt             = art.title;
    titleEl.textContent   = art.title;
    metaEl.textContent    = art.medium + ' · ' + art.year;

    /* Build size selector buttons */
    sizesEl.innerHTML = art.sizes.map(function (s) {
      var price  = PRINT_PRICES[s] ? '$' + PRINT_PRICES[s] : '';
      var active = s === selectedSize ? ' active' : '';
      return '<button class="size-option' + active + '" data-size="' + s + '">'
        + s + (price ? '<span>' + price + '</span>' : '')
        + '</button>';
    }).join('');

    /* Wire size buttons */
    sizesEl.querySelectorAll('.size-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sizesEl.querySelectorAll('.size-option').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        selectedSize = btn.getAttribute('data-size');
        updatePrice();
      });
    });

    updatePrice();

    lightbox.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function updatePrice() {
    var price = PRINT_PRICES[selectedSize];
    priceEl.innerHTML = price
      ? '$' + price + ' <small>+ shipping</small>'
      : 'Price on request';
  }

  function close() {
    lightbox.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigate(dir) {
    var items = getVisibleItems();
    var next  = (currentIndex + dir + items.length) % items.length;
    openAt(next, items);
  }

  /* Click on gallery items */
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var items = getVisibleItems();
      var idx   = items.indexOf(item);
      if (idx !== -1) openAt(idx, items);
    });
  });

  /* Buy button → Stripe checkout */
  if (buyEl) {
    buyEl.addEventListener('click', async function (e) {
      e.preventDefault();
      var art = ARTWORKS.find(function (a) { return a.id === currentArtId; });
      if (!art || !selectedSize) return;

      buyEl.textContent = 'Loading...';
      buyEl.style.opacity = '0.7';

      try {
        var res  = await fetch(SHOP_API + '/checkout', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify({
            artId:      art.id,
            artTitle:   art.title,
            size:       selectedSize,
            successUrl: window.location.origin + '/checkout-success.html',
            cancelUrl:  window.location.href,
          }),
        });
        var data = await res.json();
        if (data.url) {
          window.location.href = data.url;
        } else {
          alert('Something went wrong starting checkout. Please try again.');
          buyEl.textContent  = 'Buy as Print →';
          buyEl.style.opacity = '1';
        }
      } catch (err) {
        alert('Could not reach the shop. Please try again or use the contact form.');
        buyEl.textContent  = 'Buy as Print →';
        buyEl.style.opacity = '1';
      }
    });
  }

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  prevBtn.addEventListener('click', function () { navigate(-1); });
  nextBtn.addEventListener('click', function () { navigate(1); });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContactForm() {
  var params = new URLSearchParams(window.location.search);

  /* Show success message if ?sent=true */
  if (params.get('sent') === 'true') {
    var msg = document.getElementById('successMsg');
    if (msg) {
      msg.style.display = 'block';
      msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* Pre-fill type from ?print=Title */
  var printName = params.get('print');
  if (printName) {
    var typeSelect = document.getElementById('type');
    if (typeSelect) typeSelect.value = 'Print Order';
    var msgField = document.getElementById('message');
    if (msgField) {
      msgField.value = "I'm interested in a print of: " + printName + "\n\n";
      msgField.focus();
    }
  }
}

/* ============================================================
   STARFIELD CANVAS (quiz page)
   ============================================================ */
function initStarfield() {
  var canvas = document.getElementById('starfield');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var stars = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function makeStars(n) {
    stars = [];
    for (var i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2 + 0.2,
        a: Math.random()
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(function (s) {
      s.a += 0.004;
      var alpha = (Math.sin(s.a) + 1) / 2 * 0.6 + 0.1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(200,190,255,' + alpha + ')';
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  resize();
  makeStars(160);
  drawStars();
  window.addEventListener('resize', function () { resize(); makeStars(160); });
}

/* ============================================================
   QUIZ LOGIC
   ============================================================ */

/* Archetype definitions */
var ARCHETYPES = {
  angel: {
    name:    'The Angel',
    emoji:   '👼',
    color:   '#f0d9ff',
    coupon:  'ANGEL15',
    discount: '$15 off',
    desc:    'You lead with warmth and you show up. You are the person people call first — not because you have all the answers, but because being with you makes everything feel more manageable. Your brand should feel like a welcome-home hug.'
  },
  wizard: {
    name:    'The Wizard',
    emoji:   '🧙',
    color:   '#1a1a2e',
    coupon:  'WIZARD10',
    discount: '$10 off',
    desc:    'You move quietly and you know things. You do the research others skip, you notice what\'s broken before anyone else, and your instincts are almost always right. Your brand should feel like confidence in a dark room.'
  },
  fairy: {
    name:    'The Fairy',
    emoji:   '🧚',
    color:   '#e8f5e2',
    coupon:  'FAIRY10',
    discount: '$10 off',
    desc:    'You find the magic in ordinary things — a good meal, a patch of sunlight, a song that arrives at exactly the right moment. You make people feel seen. Your brand should feel like wonder with a little mischief.'
  },
  dragon: {
    name:    'The Dragon',
    emoji:   '🐉',
    color:   '#fff0e0',
    coupon:  'DRAGON5',
    discount: '$5 off',
    desc:    'You show up BIG. The energy in any room shifts when you arrive. You don\'t overthink — you move, you create, you ignite. Your brand should feel like something that cannot be ignored.'
  },
  griffin: {
    name:    'The Griffin',
    emoji:   '🦁',
    color:   '#fdf6e3',
    coupon:  'GRIFFIN5',
    discount: '$5 off',
    desc:    'You are the one who makes it look effortless. The systems are in place, the aesthetic is immaculate, the answer is always ready. You have earned your confidence. Your brand should feel like mastery without arrogance.'
  },
  mermaid: {
    name:    'The Mermaid',
    emoji:   '🧜',
    color:   '#dceef7',
    coupon:  'MERMAID5',
    discount: '$5 off',
    desc:    'You are deep water — intuitive, shifting, beautiful in a way that can\'t quite be pinned down. People are drawn to you without fully understanding why. Your brand should feel like something glimpsed beneath the surface.'
  }
};

/* Question order — must match the screen IDs in the HTML */
var QUESTION_ORDER = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10'];

function initQuiz() {

  /* Track the current screen and tallied votes */
  var state = {
    screen:  'intro',
    history: [],
    votes:   { angel: 0, wizard: 0, fairy: 0, dragon: 0, griffin: 0, mermaid: 0 }
  };

  /* Show a screen, hide all others */
  function showScreen(id) {
    document.querySelectorAll('.quiz-screen').forEach(function (s) {
      s.classList.remove('active');
    });
    var target = document.getElementById('screen-' + id);
    if (target) {
      target.classList.add('active');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    state.screen = id;
  }

  /* Handle a radio selection on question screens */
  function handleSelection(questionName, value) {
    /* Record vote */
    if (ARCHETYPES[value] !== undefined) {
      state.votes[value] = (state.votes[value] || 0) + 1;
    }

    /* Advance to next screen */
    var currentQ = questionName; /* e.g. 'q1' */
    var idx      = QUESTION_ORDER.indexOf(currentQ);
    var nextQ    = QUESTION_ORDER[idx + 1];

    state.history.push(currentQ);

    if (nextQ) {
      showScreen(nextQ);
    } else {
      showResult();
    }
  }

  /* Wire radio inputs to auto-advance */
  QUESTION_ORDER.forEach(function (qName) {
    var inputs = document.querySelectorAll('input[name="' + qName + '"]');
    inputs.forEach(function (input) {
      input.addEventListener('change', function () {
        /* Small delay so the selection visually registers */
        setTimeout(function () {
          handleSelection(qName, input.value);
        }, 280);
      });
    });
  });

  /* Back button */
  document.querySelectorAll('.quiz-back-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var prev = state.history.pop();
      if (prev) {
        /* Undo the vote for the question we're going back from */
        var currentQ    = state.screen;
        var prevAnswers = document.querySelectorAll('input[name="' + currentQ + '"]:checked');
        prevAnswers.forEach(function (r) {
          r.checked = false;
          if (ARCHETYPES[r.value]) state.votes[r.value] = Math.max(0, state.votes[r.value] - 1);
        });
        showScreen(prev);
      } else {
        showScreen('intro');
      }
    });
  });

  /* Start button */
  var startBtn = document.querySelector('.quiz-start-btn');
  if (startBtn) {
    startBtn.addEventListener('click', function () {
      state.history = [];
      state.votes   = { angel: 0, wizard: 0, fairy: 0, dragon: 0, griffin: 0, mermaid: 0 };
      showScreen('q1');
    });
  }

  /* Retake button */
  document.querySelectorAll('.quiz-retake-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      /* Clear all radio selections */
      document.querySelectorAll('.quiz-screen input[type="radio"]').forEach(function (r) {
        r.checked = false;
      });
      state.history = [];
      state.votes   = { angel: 0, wizard: 0, fairy: 0, dragon: 0, griffin: 0, mermaid: 0 };
      showScreen('intro');
    });
  });

  /* Email form submit */
  var emailForm = document.getElementById('resultEmailForm');
  if (emailForm) {
    emailForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email    = document.getElementById('resultEmail').value;
      var archType = getWinningArchetype();
      var art      = ARCHETYPES[archType];

      /* Store to Formspree — using the Faery Tech art commission endpoint */
      fetch('https://formspree.io/f/mzdjanke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          email:     email,
          archetype: art.name,
          coupon:    art.coupon,
          _subject:  'Quiz result: ' + art.name
        })
      }).then(function () {
        emailForm.innerHTML = '<p style="color:#f5c842; font-family: Nunito, sans-serif;">✦ Got it! Check your inbox soon.</p>';
      }).catch(function () {
        emailForm.innerHTML = '<p style="color:#f5c842; font-family: Nunito, sans-serif;">Thanks! I\'ll be in touch.</p>';
      });
    });
  }

  /* Share buttons */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var method    = btn.getAttribute('data-share');
      var archType  = getWinningArchetype();
      var art       = ARCHETYPES[archType];
      var text      = "I just found out I'm " + art.name + " " + art.emoji + " — take the quiz at faerytech.org/quiz.html";
      var url       = 'https://faerytech.org/quiz.html';

      if (method === 'native' && navigator.share) {
        navigator.share({ title: "My Magical Archetype", text: text, url: url });
      } else if (method === 'facebook') {
        window.open('https://facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank');
      } else if (method === 'twitter') {
        window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text), '_blank');
      } else if (method === 'email') {
        window.location.href = 'mailto:?subject=My Magical Archetype&body=' + encodeURIComponent(text);
      } else if (method === 'sms') {
        window.location.href = 'sms:?body=' + encodeURIComponent(text);
      } else if (method === 'copy') {
        navigator.clipboard.writeText(url).then(function () {
          btn.textContent = 'Copied!';
          setTimeout(function () { btn.textContent = 'Copy Link'; }, 2000);
        });
      } else if (method === 'native') {
        /* Fallback if navigator.share not available */
        navigator.clipboard.writeText(url).then(function () {
          btn.textContent = 'Link copied!';
          setTimeout(function () { btn.textContent = '📤 Share'; }, 2000);
        });
      }
    });
  });

  /* ---- Show result screen ---- */
  function showResult() {
    var winner = getWinningArchetype();
    var art    = ARCHETYPES[winner];
    var wrap   = document.getElementById('resultWrap');
    if (!wrap) return;

    wrap.innerHTML =
      '<div class="result-card">' +
        '<div class="result-emoji">' + art.emoji + '</div>' +
        '<h2 class="result-name">' + art.name + '</h2>' +
        '<p class="result-desc">' + art.desc + '</p>' +
        '<div class="result-coupon-wrap">' +
          '<span class="result-coupon-label">Your coupon code</span>' +
          '<span class="result-coupon-code">' + art.coupon + '</span>' +
        '</div>' +
        '<p style="font-size:0.8rem; color:rgba(232,228,255,0.4); font-family:Nunito,sans-serif; margin-top:0.4rem;">' + art.discount + ' on a Faery Tech site</p>' +
      '</div>';

    /* Update the "skip" link in the email form */
    var skipLink = document.getElementById('skipToCommission');
    if (skipLink) {
      skipLink.href = 'https://faerytech.net/commission.html?coupon=' + art.coupon;
    }

    showScreen('result');
  }

  /* Pick winning archetype (most votes; tie = first in object key order) */
  function getWinningArchetype() {
    var winner = 'fairy';
    var max    = -1;
    Object.keys(state.votes).forEach(function (key) {
      if (state.votes[key] > max) { max = state.votes[key]; winner = key; }
    });
    return winner;
  }
}

/* ============================================================
   JOURNEY MAP DATA
   Edit JOURNEY_STOPS to add/update pins as you travel.
   status: 'visited' | 'current' | 'upcoming'
   post_id: optional — matches a post id in BLOG_POSTS to link from popup
   ============================================================ */
const JOURNEY_STOPS = [
  {
    id: 'hattiesburg',
    name: 'Hattiesburg, MS',
    lat: 31.3271, lng: -89.2903,
    status: 'visited',
    date: 'March 20, 2026',
    note: 'Home base. Where it all started.',
    post_id: null
  },
  {
    id: 'neworleans',
    name: 'New Orleans, LA',
    lat: 29.9511, lng: -90.0715,
    status: 'visited',
    date: 'March 20, 2026',
    note: 'First stop heading west.',
    post_id: null
  },
  {
    id: 'houston',
    name: 'Houston, TX',
    lat: 29.7604, lng: -95.3698,
    status: 'current',
    date: 'March 21–22, 2026',
    note: 'Big sky and bigger highways.',
    post_id: null
  },
  {
    id: 'sanantonio',
    name: 'San Antonio, TX',
    lat: 29.4241, lng: -98.4936,
    status: 'upcoming',
    date: null,
    note: null,
    post_id: null
  },
  {
    id: 'amarillo',
    name: 'Amarillo, TX',
    lat: 35.2219, lng: -101.8313,
    status: 'upcoming',
    date: null,
    note: null,
    post_id: null
  },
  {
    id: 'albuquerque',
    name: 'Albuquerque, NM',
    lat: 35.0844, lng: -106.6504,
    status: 'upcoming',
    date: null,
    note: null,
    post_id: null
  },
  {
    id: 'flagstaff',
    name: 'Flagstaff, AZ',
    lat: 35.1983, lng: -111.6513,
    status: 'upcoming',
    date: null,
    note: null,
    post_id: null
  },
  {
    id: 'eureka',
    name: 'Eureka / Humboldt County, CA',
    lat: 40.8021, lng: -124.1637,
    status: 'upcoming',
    date: null,
    note: 'The destination. The redwoods.',
    post_id: null
  }
];

/* ============================================================
   BLOG POSTS DATA
   Add new posts to the top of this array (newest first).
   category: 'travel' | 'poetry' | 'theology' | 'cooking' | 'nature'
   image: path to image file, or null for the emoji placeholder
   emoji: shown when no image — pick something fitting
   content: full post HTML — use <p> tags, or .poem-stanza/.poem-line for poetry
   ============================================================ */
const BLOG_POSTS = [
  {
    id: 'post-001',
    title: 'On the Road',
    date: 'March 20, 2026',
    category: 'travel',
    image: null,
    emoji: '🛣️',
    excerpt: 'Left Hattiesburg on a Thursday. Luna in her carrier, Seamus taking up the entire back seat, everything I own somehow fitting into one car.',
    content: `
      <p>Left Hattiesburg on a Thursday. Luna in her carrier, Seamus taking up the entire back seat, everything I own somehow fitting into one car. The kind of morning where you keep going back inside for one more thing.</p>
      <p>The drive through Louisiana was flat and green and a little melancholy in that beautiful way the South always is when you're leaving it. I've been here my whole life. I don't know how to explain what it feels like to finally go.</p>
      <p>More soon. For now — the road is long and the sky is enormous and I think I'm going to be okay.</p>
    `
  }
];

/* ============================================================
   INIT JOURNEY MAP
   ============================================================ */
function initJourneyMap() {
  var mapEl = document.getElementById('journeyMap');
  if (!mapEl) return;

  var map = L.map('journeyMap', { scrollWheelZoom: false }).setView([34.0, -103.0], 5);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  /* Try to load stops from CMS, fall back to JOURNEY_STOPS array */
  fetch(CMS_API + '/api/stops')
    .then(function (r) { return r.json(); })
    .then(function (stops) {
      renderMapStops(map, stops.length ? stops : JOURNEY_STOPS);
    })
    .catch(function () {
      renderMapStops(map, JOURNEY_STOPS);
    });
}

function renderMapStops(map, stops) {
  if (!stops.length) return;

  var routeCoords = stops.map(function (s) { return [s.lat, s.lng]; });
  L.polyline(routeCoords, {
    color: '#4a7c59', weight: 2.5, opacity: 0.5, dashArray: '6 6'
  }).addTo(map);

  var markerColors = { visited: '#4a7c59', current: '#f5c842', upcoming: '#cccccc' };

  stops.forEach(function (stop) {
    var marker = L.circleMarker([stop.lat, stop.lng], {
      radius:      stop.status === 'current' ? 10 : 7,
      fillColor:   markerColors[stop.status] || '#ccc',
      color:       stop.status === 'current' ? '#c89000' : '#fff',
      weight:      2,
      opacity:     1,
      fillOpacity: 0.9
    }).addTo(map);

    var popupHtml = '<div class="map-popup-title">' + stop.name + '</div>';
    if (stop.date) popupHtml += '<div class="map-popup-meta">' + stop.date + '</div>';
    if (stop.note) popupHtml += '<div class="map-popup-note">' + stop.note + '</div>';

    marker.bindPopup(popupHtml, { maxWidth: 220 });
  });
}

/* ============================================================
   RENDER BLOG POSTS — fetches from CMS, falls back to BLOG_POSTS
   ============================================================ */
function renderBlogPosts(filter, posts) {
  var grid  = document.getElementById('blogPostsGrid');
  var empty = document.getElementById('blogEmpty');
  if (!grid) return;

  var filtered = filter === 'all'
    ? posts
    : posts.filter(function (p) { return p.category === filter; });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }

  if (empty) empty.style.display = 'none';

  grid.innerHTML = filtered.map(function (post) {
    var imgHtml = post.image
      ? '<img src="' + post.image + '" alt="' + post.title + '" class="blog-card-img" />'
      : '<div class="blog-card-img-placeholder">' + (post.emoji || '✦') + '</div>';

    return (
      '<article class="blog-card" id="' + post.id + '" data-category="' + post.category + '">' +
        imgHtml +
        '<div class="blog-card-body">' +
          '<span class="blog-card-category cat-' + post.category + '">' + post.category + '</span>' +
          '<h3 class="blog-card-title">' + post.title + '</h3>' +
          '<p class="blog-card-date">' + post.date + '</p>' +
          '<p class="blog-card-excerpt">' + post.excerpt + '</p>' +
          '<button class="blog-read-btn" data-post="' + post.id + '">Read More ↓</button>' +
          '<div class="blog-card-full" id="full-' + post.id + '">' + post.content + '</div>' +
        '</div>' +
      '</article>'
    );
  }).join('');

  grid.querySelectorAll('.blog-read-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var postId  = btn.getAttribute('data-post');
      var fullDiv = document.getElementById('full-' + postId);
      var isOpen  = fullDiv.classList.contains('open');
      fullDiv.classList.toggle('open', !isOpen);
      btn.textContent = isOpen ? 'Read More ↓' : 'Close ↑';
    });
  });

  if (window.location.hash) {
    var target = document.querySelector(window.location.hash);
    if (target) {
      var fullDiv = target.querySelector('.blog-card-full');
      var btn     = target.querySelector('.blog-read-btn');
      if (fullDiv) { fullDiv.classList.add('open'); btn.textContent = 'Close ↑'; }
      setTimeout(function () { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
    }
  }
}

/* ============================================================
   INIT BLOG PAGE
   ============================================================ */
function initBlogPage() {
  if (!document.getElementById('blogPostsGrid')) return;

  var currentFilter = 'all';
  var loadedPosts   = [];

  /* Load posts from CMS, fall back to hardcoded array */
  fetch(CMS_API + '/api/posts')
    .then(function (r) { return r.json(); })
    .then(function (posts) {
      loadedPosts = posts.length ? posts : BLOG_POSTS;
      renderBlogPosts(currentFilter, loadedPosts);
    })
    .catch(function () {
      loadedPosts = BLOG_POSTS;
      renderBlogPosts(currentFilter, loadedPosts);
    });

  /* Wire filter buttons */
  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderBlogPosts(currentFilter, loadedPosts);
    });
  });

  /* Init map */
  initJourneyMap();
}
