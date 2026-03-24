/* =====================================================
   MANGALAM HDPE PIPES — script.js
   ===================================================== */

/* ── GLOBAL STATE ── */
var _slides = [
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=900&q=85',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85',
  'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=900&q=85',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85',
  'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=900&q=85'
];
var _cur     = 0;
var _appOff  = 0;
var _testOff = 0;

/* ── MOBILE MENU ── */
function toggleMenu() {
  var m = document.getElementById('mobileMenu');
  if (m) m.classList.toggle('open');
}

/* ── IMAGE CAROUSEL ── */
function setSlide(idx) {
  _cur = ((idx % _slides.length) + _slides.length) % _slides.length;
  var img = document.getElementById('mainImg');
  if (!img) return;
  img.style.opacity = '0';
  setTimeout(function () {
    img.src = _slides[_cur];
    img.style.opacity = '1';
    var zp = document.getElementById('zoomPanelImg');
    if (zp) zp.src = _slides[_cur].replace('w=900', 'w=800');
  }, 180);
  document.querySelectorAll('.thumb-strip .thumb').forEach(function (t, i) {
    t.classList.toggle('active', i === _cur);
  });
  document.querySelectorAll('#carouselDots span').forEach(function (d, i) {
    d.classList.toggle('active', i === _cur);
  });
}
function prevSlide() { setSlide(_cur - 1); }
function nextSlide() { setSlide(_cur + 1); }

/* ── LIGHTBOX ── */
function openLightbox(idx) {
  _cur = idx;
  document.getElementById('lightboxImg').src = _slides[idx];
  document.getElementById('lightboxCounter').textContent = (idx + 1) + ' / ' + _slides.length;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function closeLightboxOutside(e) {
  if (e.target === document.getElementById('lightbox')) closeLightbox();
}
function lightboxNav(dir) {
  _cur = ((_cur + dir) % _slides.length + _slides.length) % _slides.length;
  document.getElementById('lightboxImg').src = _slides[_cur];
  document.getElementById('lightboxCounter').textContent = (_cur + 1) + ' / ' + _slides.length;
  setSlide(_cur);
}

/* ── PROCESS TABS ── */
var _pd = [
  { t: 'High-Grade Raw Material Selection',  d: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',   b1: 'PE100 grade material',          b2: 'Optimal molecular weight distribution', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80' },
  { t: 'Precision Extrusion Process',        d: 'State-of-the-art extruder screws ensure homogeneous melt temperature and consistent flow rate.',                                     b1: 'Twin-screw extruder technology', b2: 'Temperature-controlled barrel zones',   img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80' },
  { t: 'Controlled Cooling System',          d: 'Advanced cooling tanks maintain optimal pipe dimensions and prevent deformation during solidification.',                              b1: 'Multi-stage water cooling',      b2: 'Precise temperature control',          img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=80' },
  { t: 'Precision Sizing Technology',        d: 'Vacuum sizing tanks ensure precise outer diameter while maintaining perfect roundness throughout.',                                   b1: 'Vacuum calibration sleeves',     b2: 'Dimension tolerance 0.5%',             img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  { t: 'Rigorous Quality Control',           d: 'Every pipe undergoes comprehensive testing including dimensional checks, pressure tests, and visual inspection.',                     b1: 'Online wall thickness measurement', b2: 'Pressure hydrostatic testing',       img: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&q=80' },
  { t: 'Laser Marking System',               d: 'High-speed marking systems apply permanent identification marks including size, pressure rating, and batch details.',                b1: 'Permanent UV-resistant inks',    b2: 'Automated batch traceability',         img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80' },
  { t: 'Precision Cutting',                  d: 'Automatic cutting systems ensure precise pipe lengths with clean square cuts.',                                                      b1: 'Planetary cutting heads',        b2: 'Length accuracy 2mm',                  img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80' },
  { t: 'Professional Packaging',             d: 'Automated coiling and packaging systems handle pipes with care to prevent damage during transport.',                                 b1: 'PE stretch wrap protection',     b2: 'Stackable pallet configurations',      img: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=80' }
];
function switchProcess(btn, idx) {
  document.querySelectorAll('.process-tab').forEach(function (t) { t.classList.remove('active'); });
  btn.classList.add('active');
  var d = _pd[idx];
  document.getElementById('processTitle').textContent = d.t;
  document.getElementById('processDesc').textContent  = d.d;
  document.getElementById('pb1').textContent          = d.b1;
  document.getElementById('pb2').textContent          = d.b2;
  document.getElementById('processImg').src           = d.img;
}

/* ── APPLICATIONS CAROUSEL ── */
function slideApps(dir) {
  var track = document.getElementById('appsTrack');
  if (!track) return;
  var card    = track.querySelector('.app-card');
  var cardW   = card.offsetWidth;
  var visible = Math.floor(track.parentElement.offsetWidth / cardW);
  var max     = (track.querySelectorAll('.app-card').length - visible) * cardW;
  _appOff     = Math.max(0, Math.min(_appOff + dir * cardW, max));
  track.style.transform = 'translateX(-' + _appOff + 'px)';
}

/* ── TESTIMONIALS CAROUSEL ── */
function slideTest(dir) {
  var track = document.getElementById('testTrack');
  if (!track) return;
  var card    = track.querySelector('.testimonial-card');
  var cardW   = card.offsetWidth;
  var visible = Math.floor(track.parentElement.offsetWidth / cardW);
  var max     = (track.querySelectorAll('.testimonial-card').length - visible) * cardW;
  _testOff    = Math.max(0, Math.min(_testOff + dir * cardW, max));
  track.style.transform = 'translateX(-' + _testOff + 'px)';
  /* sync dots */
  var page = Math.round(_testOff / cardW);
  document.querySelectorAll('.test-dot').forEach(function (d, i) {
    d.classList.toggle('active', i === page);
  });
}

/* ── MODALS ── */
function openModal(type) {
  var el = document.getElementById(type + 'Modal');
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(type) {
  var el = document.getElementById(type + 'Modal');
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}
function closeModalOutside(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id.replace('Modal', ''));
}

/* ── FAQ ── */
function toggleFaq(btn) {
  var a    = btn.nextElementSibling;
  var open = btn.classList.contains('open');
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.classList.remove('open');
    q.nextElementSibling.style.maxHeight = '0';
  });
  if (!open) { btn.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
}

/* ── DOM READY ── */
document.addEventListener('DOMContentLoaded', function () {

  /* Build carousel dots */
  var dotsC = document.getElementById('carouselDots');
  _slides.forEach(function (_, i) {
    var d = document.createElement('span');
    if (i === 0) d.classList.add('active');
    d.addEventListener('click', function (e) { e.stopPropagation(); setSlide(i); });
    dotsC.appendChild(d);
  });

  /* Zoom panel: show on hover of main image, hide on hero mouseleave */
  var zp  = document.getElementById('zoomPanel');
  var mib = document.getElementById('mainImgBox');
  var hg  = document.getElementById('heroGrid');
  if (mib && zp) {
    mib.addEventListener('mouseenter', function () { zp.classList.add('visible'); });
    hg.addEventListener('mouseleave',  function () { zp.classList.remove('visible'); });
  }

  /* Keyboard navigation */
  document.addEventListener('keydown', function (e) {
    var lb = document.getElementById('lightbox');
    if (lb && lb.classList.contains('open')) {
      if (e.key === 'ArrowLeft')  lightboxNav(-1);
      if (e.key === 'ArrowRight') lightboxNav(1);
      if (e.key === 'Escape')     closeLightbox();
    } else {
      if (e.key === 'ArrowLeft')  prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    }
    if (e.key === 'Escape') { closeModal('catalogue'); closeModal('callback'); }
  });

  /* Drag-to-scroll helper */
  function makeDraggable(el) {
    var isDown = false, startX, scrollLeft;
    el.addEventListener('mousedown', function (e) {
      isDown = true; el.classList.add('grabbing');
      startX     = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
    });
    el.addEventListener('mouseleave', function () { isDown = false; el.classList.remove('grabbing'); });
    el.addEventListener('mouseup',    function () { isDown = false; el.classList.remove('grabbing'); });
    el.addEventListener('mousemove',  function (e) {
      if (!isDown) return;
      e.preventDefault();
      el.scrollLeft = scrollLeft - (e.pageX - el.offsetLeft - startX) * 1.4;
    });
  }
  var lw = document.getElementById('logosWrapper');
  if (lw) makeDraggable(lw);

  /* Testimonials dot nav */
  var testNavEl = document.getElementById('testNav');
  function perView() {
    return window.innerWidth < 640 ? 1 : window.innerWidth < 900 ? 2 : window.innerWidth < 1024 ? 3 : 4;
  }
  function buildTestDots() {
    if (!testNavEl) return;
    testNavEl.innerHTML = '';
    var cards = document.querySelectorAll('.testimonial-card');
    var total = Math.ceil(cards.length / perView());
    for (var i = 0; i < total; i++) {
      (function (pg) {
        var b = document.createElement('button');
        b.className = 'test-dot' + (pg === 0 ? ' active' : '');
        b.onclick = function () {
          var track = document.getElementById('testTrack');
          var card  = track.querySelector('.testimonial-card');
          var cardW = card.offsetWidth;
          _testOff  = Math.min(pg * perView() * cardW,
            (track.querySelectorAll('.testimonial-card').length - perView()) * cardW);
          track.style.transform = 'translateX(-' + _testOff + 'px)';
          document.querySelectorAll('.test-dot').forEach(function (d, j) {
            d.classList.toggle('active', j === pg);
          });
        };
        testNavEl.appendChild(b);
      })(i);
    }
  }
  buildTestDots();

  /* Reset on resize */
  window.addEventListener('resize', function () {
    _testOff = 0; _appOff = 0;
    var tt = document.getElementById('testTrack');
    var at = document.getElementById('appsTrack');
    if (tt) tt.style.transform = 'translateX(0)';
    if (at) at.style.transform = 'translateX(0)';
    buildTestDots();
  });

  /* Scroll-reveal animations */
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.animate').forEach(function (el) { obs.observe(el); });

});
