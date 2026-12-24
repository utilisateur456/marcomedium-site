// Décor des fêtes : bandeau doré et fine neige d'or dans l'accueil. Actif du 1er décembre au 6 janvier, disparaît tout seul ensuite.
(function () {
  var d = new Date(), m = d.getMonth() + 1, j = d.getDate();
  if (!(m === 12 || (m === 1 && j <= 6))) return;
  var hero = document.querySelector('.hero'); if (!hero) return;
  var an = m === 12 ? d.getFullYear() + 1 : d.getFullYear();
  var css = document.createElement('style');
  css.textContent =
    '.fetes-band{display:inline-flex;align-items:center;gap:12px;margin:0 0 22px;padding:10px 20px;border:1px solid rgba(216,166,60,.6);border-radius:999px;' +
    'font:600 13px var(--serif);letter-spacing:.2em;text-transform:uppercase;color:var(--gold);background:rgba(216,166,60,.1);' +
    'box-shadow:0 0 22px rgba(216,166,60,.25),inset 0 0 12px rgba(216,166,60,.12)}' +
    '.fetes-band i{font-style:normal;font-size:13px;opacity:.9}' +
    '.fetes-snow{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:hidden}' +
    '.fetes-snow span{position:absolute;top:-6%;opacity:0;animation:fetes-fall linear infinite;will-change:transform}' +
    '.fetes-snow .f{border-radius:50%;background:radial-gradient(circle,#fffaf0 0,rgba(255,250,240,.85) 40%,rgba(255,250,240,0) 72%)}' +
    '.fetes-snow .f.b{filter:blur(1.5px)}' +
    '.fetes-snow .g{color:var(--gold);text-shadow:0 0 10px rgba(216,166,60,.9),0 0 22px rgba(216,166,60,.45);animation-name:fetes-fall,fetes-twinkle;animation-duration:var(--d),2.6s;animation-timing-function:linear,ease-in-out;animation-iteration-count:infinite,infinite}' +
    '@keyframes fetes-fall{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}8%{opacity:var(--o)}92%{opacity:var(--o)}100%{transform:translate3d(var(--x),112vh,0) rotate(220deg);opacity:0}}' +
    '@keyframes fetes-twinkle{0%,100%{filter:brightness(1)}50%{filter:brightness(1.8)}}' +
    '@media(max-width:560px){.fetes-band{font-size:10px;letter-spacing:.14em;gap:8px;padding:8px 14px;margin-bottom:18px}}' +
    '@media(prefers-reduced-motion:reduce){.fetes-snow span{animation:none;opacity:var(--o);top:var(--y)}}';
  document.head.appendChild(css);

  var band = document.createElement('div');
  band.className = 'fetes-band'; band.setAttribute('role', 'note');
  band.innerHTML = '<i aria-hidden="true">✦</i><span>Joyeuses fêtes et belle année ' + an + '</span><i aria-hidden="true">✦</i>';
  var copy = hero.querySelector('.hero-copy'), eye = copy && copy.querySelector('.eyebrow');
  if (eye) copy.insertBefore(band, eye); else hero.insertBefore(band, hero.firstChild);   // juste au-dessus de « Voyance par téléphone »

  var snow = document.createElement('div'); snow.className = 'fetes-snow'; snow.setAttribute('aria-hidden', 'true');
  for (var i = 0; i < 80; i++) {
    var s = document.createElement('span'), gold = i % 5 === 0, dur = gold ? 18 + Math.random() * 14 : 11 + Math.random() * 16;
    if (gold) { s.className = 'g'; s.textContent = '✦'; s.style.fontSize = (12 + Math.random() * 14) + 'px'; }
    else { var sz = 3 + Math.random() * 9; s.className = 'f' + (sz > 9 ? ' b' : ''); s.style.width = s.style.height = sz + 'px'; }
    s.style.left = (Math.random() * 100) + '%';
    s.style.setProperty('--o', (gold ? 0.7 + Math.random() * 0.3 : 0.5 + Math.random() * 0.45).toFixed(2));
    s.style.setProperty('--x', ((Math.random() - 0.5) * 160).toFixed(0) + 'px');
    s.style.setProperty('--y', (Math.random() * 90).toFixed(0) + '%');
    s.style.setProperty('--d', dur.toFixed(1) + 's');
    s.style.animationDuration = gold ? dur.toFixed(1) + 's,2.6s' : dur.toFixed(1) + 's';
    s.style.animationDelay = (-Math.random() * 26).toFixed(1) + 's' + (gold ? ',' + (-Math.random() * 3).toFixed(1) + 's' : '');
    snow.appendChild(s);
  }
  hero.appendChild(snow);
})();
