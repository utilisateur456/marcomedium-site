/* Vidéos de fond : chargement différé, lecture uniquement quand elles sont visibles.
   Évite d'avoir 5 flux décodés en même temps (cause des saccades / blocages). */
(function videosDeFond(){
  function economie(){
    var c = navigator.connection || {};
    if (c.saveData) return true;
    if (/2g/.test(c.effectiveType || '')) return true;
    return matchMedia('(max-width: 760px)').matches; // sur mobile : dégradés seuls, pas de vidéo
  }
  function activer(v){
    if (!v.dataset.mmOn) {
      v.dataset.mmOn = '1';
      if (v.dataset.src) v.src = v.dataset.src;
      v.load();
    }
    var p = v.play();
    if (p && p.catch) p.catch(function(){});
  }
  function init(){
    var vids = [].slice.call(document.querySelectorAll('video.video-bg:not(.hero-video)'));
    if (!vids.length) return;
    if (economie()) {
      vids.forEach(function(v){
        v.pause();
        v.removeAttribute('autoplay');
        v.removeAttribute('src');
        v.style.display = 'none';
      });
      return;
    }
    if (!('IntersectionObserver' in window)) { vids.forEach(activer); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) activer(e.target);
        else if (e.target.dataset.mmOn) e.target.pause();
      });
    }, { rootMargin: '200px 0px' });
    vids.forEach(function(v){
      var r = v.getBoundingClientRect();
      if (r.top < innerHeight + 200 && r.bottom > -200) activer(v);
      io.observe(v);
    });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();

/* Entrées de texte : chaque bloc monte en fondu quand il entre dans l'écran. */
(function entreesTexte(){
  // animations réduites : on garde un fondu simple, sans mouvement
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('mm-soft');
  }

  var SELECTEURS = [
    '.hero-copy > *', '.head-inner > *',
    '.page-head > .eyebrow', '.page-head > h1', '.page-head > .lead', '.page-head > .agg',
    '.section > h2', '.section > .sec-head > *', '.sec-head > *',
    '.offer-card', '.review-card', '.avis-card', '.about-copy > *',
    '.section > .section-label', '.section > h2', '.section > p',
    '.post-card', '.faq-item', '.contact-copy > *', '.form-card'
  ].join(',');

  function preparer(){
    var els = [].slice.call(document.querySelectorAll(SELECTEURS));
    if (!els.length) return;

    els.forEach(function(el){
      if (el.closest('#intro')) return;
      el.classList.add('mm-reveal');
    });

    var io = new IntersectionObserver(function(entrees){
      entrees.forEach(function(e){
        if (!e.isIntersecting) return;
        var el = e.target;
        // léger décalage entre voisins pour un enchaînement en cascade
        var voisins = [].slice.call(el.parentElement ? el.parentElement.children : []);
        var rang = Math.min(voisins.indexOf(el), 5);
        el.style.transitionDelay = (rang * 90) + 'ms';
        el.classList.add('mm-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });

    document.querySelectorAll('.mm-reveal').forEach(function(el){ io.observe(el); });

    // filet de sécurité : rien ne doit rester invisible
    setTimeout(function(){
      document.querySelectorAll('.mm-reveal:not(.mm-in)').forEach(function(el){
        var r = el.getBoundingClientRect();
        if (r.top < innerHeight) el.classList.add('mm-in');
      });
    }, 2500);
  }

  function demarrer(){
    var intro = document.getElementById('intro');
    // sur l'accueil, on attend la fin de la vidéo d'intro
    if (intro && !intro.hidden) {
      document.addEventListener('mm-intro-done', preparer, { once: true });
      setTimeout(preparer, 12000);
    } else {
      preparer();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
