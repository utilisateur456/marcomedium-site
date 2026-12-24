// Décor des fêtes : bandeau doré et fine neige d'or dans l'accueil. Actif du 1er décembre au 3 janvier, disparaît tout seul ensuite.
(function () {
  var d = new Date(), m = d.getMonth() + 1, j = d.getDate();
  if (!(m === 12 || (m === 1 && j <= 3))) return;   // disparaît le 4 janvier au matin
  var hero = document.querySelector('.hero'); if (!hero) return;
  var an = m === 12 ? d.getFullYear() + 1 : d.getFullYear();
  var css = document.createElement('style');
  css.textContent =
    '.fetes-band{position:relative;z-index:5;overflow:hidden;white-space:nowrap;padding:11px 0;' +
    'border-top:1px solid rgba(216,166,60,.45);border-bottom:1px solid rgba(216,166,60,.45);' +
    'background:linear-gradient(90deg,rgba(2,3,8,.85),rgba(216,166,60,.12) 50%,rgba(2,3,8,.85));box-shadow:0 0 24px rgba(216,166,60,.15)}' +
    '.fetes-band .run{display:inline-flex;animation:fetes-run 55s linear infinite}' +
    '.fetes-band:hover .run{animation-play-state:paused}' +
    '.fetes-band span{font:500 15px var(--serif);letter-spacing:.06em;color:var(--gold);text-shadow:0 0 12px rgba(216,166,60,.4);padding-right:28px}' +
    '.fetes-band b{font-weight:500;color:var(--ivory)}' +
    '@keyframes fetes-run{from{transform:translateX(0)}to{transform:translateX(-50%)}}' +
    '.fetes-snow{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:hidden}' +
    '.fetes-snow span{position:absolute;top:-6%;opacity:0;animation:fetes-fall linear infinite;will-change:transform}' +
    '.fetes-snow .f{border-radius:50%;background:radial-gradient(circle,#fffaf0 0,rgba(255,250,240,.85) 40%,rgba(255,250,240,0) 72%)}' +
    '.fetes-snow .f.b{filter:blur(1.5px)}' +
    '.fetes-snow .g{color:var(--gold);text-shadow:0 0 10px rgba(216,166,60,.9),0 0 22px rgba(216,166,60,.45);animation-name:fetes-fall,fetes-twinkle;animation-duration:var(--d),2.6s;animation-timing-function:linear,ease-in-out;animation-iteration-count:infinite,infinite}' +
    '@keyframes fetes-fall{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}8%{opacity:var(--o)}92%{opacity:var(--o)}100%{transform:translate3d(var(--x),112vh,0) rotate(220deg);opacity:0}}' +
    '@keyframes fetes-twinkle{0%,100%{filter:brightness(1)}50%{filter:brightness(1.8)}}' +
    '@media(max-width:560px){.fetes-band span{font-size:14px}.fetes-band{padding:10px 0}}' +
    '@media(prefers-reduced-motion:reduce){.fetes-snow span{animation:none;opacity:var(--o);top:var(--y)}.fetes-band{white-space:normal;text-align:center;padding:12px 18px}.fetes-band .run{animation:none;display:block}.fetes-band .run span+span{display:none}}';
  document.head.appendChild(css);

  var band = document.createElement('div');
  band.className = 'fetes-band'; band.setAttribute('role', 'note');
  var msg = '✦ <b>Joyeuses fêtes</b> ✦ Merci pour votre confiance et votre fidélité cette année, chaque appel compte pour moi ✦ Je serai là en ' + an +
    ', avec la même franchise et la même bienveillance ✦ Besoin de parler ? Prenez rendez-vous sur ma fiche, ou touchez « Me prévenir quand libre » : vous recevez un message dès que je suis disponible ✦ Belle année ' + an + ' ✦ Marco';
  band.innerHTML = '<div class="run"><span>' + msg + '</span><span aria-hidden="true">' + msg + '</span></div>';   // deux fois le texte : la boucle ne saute pas
  var top = hero.querySelector('.topbar');
  hero.insertBefore(band, top ? top.nextSibling : hero.firstChild);   // juste sous le menu, sur toute la largeur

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
