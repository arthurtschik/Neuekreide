/* Logo-Ablauf auf der Startseite. Ohne Skript oder bei "Bewegung reduzieren": ruhiger Endzustand (Smart Pen + digitale Linie). */
(function () {
  var root = document.documentElement, brand = document.querySelector('.brand');
  if (!brand || !brand.animate) { root.classList.remove('intro'); return; }
  var q = function (s) { return brand.querySelector(s); };
  var actor = q('.actor'), mv = q('.mv'), rot = q('.rot'), body = q('.body'), bPen = q('.b-pen'), bCap = q('.b-cap');
  var cone = q('.cone'), det = q('.details'), wChalk = q('.w-chalk'), pa = q('.w-pen-a'), pb = q('.w-pen-b');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var run = function (el, kf, o) { return el.animate(kf, Object.assign({ fill: 'forwards', easing: 'ease-in-out' }, o)).finished; };
  var U = function () { return parseFloat(getComputedStyle(brand).getPropertyValue('--u')) || 1.3; };
  function setUnit() { brand.style.setProperty('--u', Math.max(0.8, Math.min(1.4, innerWidth / 1400)).toFixed(3)); }
  setUnit(); addEventListener('resize', setUnit);

  var PEN = 'translateX(-14px) scaleX(1.706)', CH = 'none';
  function morph(toPen, ms) {
    var a = toPen ? CH : PEN, b = toPen ? PEN : CH, d = toPen ? 0 : 1;
    return Promise.all([
      run(body, [{ transform: a }, { transform: b }], { duration: ms }),
      run(bPen, [{ opacity: d }, { opacity: 1 - d }], { duration: ms }),
      run(bCap, [{ opacity: 1 - d }, { opacity: d }], { duration: ms }),
      run(cone, [{ transform: toPen ? 'scaleX(0)' : 'scaleX(1)' }, { transform: toPen ? 'scaleX(1)' : 'scaleX(0)' }], { duration: ms * .6, delay: toPen ? ms * .5 : 0 }),
      run(det, [{ opacity: d }, { opacity: 1 - d }], { duration: ms * .6, delay: toPen ? ms * .5 : 0 })
    ]);
  }
  function geo() {
    var t = actor.getBoundingClientRect(), b = brand.getBoundingClientRect(), w = q('.write').getBoundingClientRect();
    return { xr: b.right - t.left, xl: b.left - t.left, dy: (w.top + 10.5) - t.top };
  }
  function glitchLine() {
    [pa, pb].forEach(function (el) {
      el.animate([
        { transform: 'translateX(0)', boxShadow: '0 0 10px 1px rgba(34,211,238,.9)' },
        { transform: 'translateX(-5px) skewX(-30deg)', boxShadow: '4px 0 0 #ff4d9d,-4px 0 0 #22d3ee' },
        { transform: 'translateX(6px)', boxShadow: '-4px 0 0 #ff4d9d,4px 0 0 #22d3ee' },
        { transform: 'translateX(-2px) skewX(20deg)', boxShadow: '3px 0 0 #ff4d9d' },
        { transform: 'translateX(0)', boxShadow: '0 0 10px 1px rgba(34,211,238,.9)' }
      ], { duration: 380, easing: 'steps(5,end)' });
    });
  }
  function glitchPen() {
    var s = 'scale(' + U() + ') rotate(35deg)';
    rot.animate([
      { transform: s }, { transform: s + ' translate(-3px,1px) skewX(-14deg)' }, { transform: s + ' translate(4px,-2px) skewX(10deg)' },
      { transform: s + ' translate(-2px,0) skewX(-8deg)' }, { transform: s }
    ], { duration: 380, easing: 'steps(5,end)' });
    glitchLine();
  }

  async function intro() {
    await wait(450);
    var g = geo(), n = 9, kf = [], i;
    for (i = 0; i < n; i++) { kf.push({ transform: 'translate(' + (g.xr + (g.xl - g.xr) * i / (n - 1)) + 'px,' + (g.dy + [0, -3, 2, -2.5, 2, -2, 2.5, -1.5, 0][i]) + 'px)' }); }
    mv.animate([{ transform: kf[0].transform }, { transform: kf[0].transform }], { duration: 1, fill: 'forwards' });
    await run(actor, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 });
    var d = 1900;
    run(wChalk, [{ clipPath: 'inset(-8px 0 -8px 100%)' }, { clipPath: 'inset(-8px 0 -8px 0)' }], { duration: d, easing: 'linear' });
    await run(mv, kf, { duration: d, easing: 'linear' });
    await wait(150);
    await run(mv, [{ transform: kf[n - 1].transform }, { transform: 'translate(0px,0px)' }], { duration: 800 });
    await wait(250);
    await morph(true, 800);
    glitchPen(); await wait(380);
    g = geo();
    await run(mv, [{ transform: 'translate(0px,0px)' }, { transform: 'translate(0px,' + g.dy + 'px)' }], { duration: 160 });
    run(pa, [{ clipPath: 'inset(-12px 0 -12px 100%)' }, { clipPath: 'inset(-12px 0 -12px 0)' }], { duration: 300, easing: 'linear' });
    await run(mv, [{ transform: 'translate(0px,' + g.dy + 'px)' }, { transform: 'translate(' + g.xl + 'px,' + g.dy + 'px)' }], { duration: 300, easing: 'linear' });
    run(wChalk, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, delay: 100 });
    run(pb, [{ clipPath: 'inset(-12px 100% -12px 0)' }, { clipPath: 'inset(-12px -2px -12px 0)' }], { duration: 650, easing: 'cubic-bezier(.5,0,.25,1)' });
    await run(mv, [{ transform: 'translate(' + g.xl + 'px,' + g.dy + 'px)' }, { transform: 'translate(' + g.xr + 'px,' + g.dy + 'px)' }], { duration: 650, easing: 'cubic-bezier(.5,0,.25,1)' });
    await wait(150);
    await run(mv, [{ transform: 'translate(' + g.xr + 'px,' + g.dy + 'px)' }, { transform: 'translate(0px,0px)' }], { duration: 850 });
    glitchPen(); await wait(450);
    brand.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
    root.classList.remove('intro');
  }

  function idle() {
    if (reduce) return;
    var n = 0;
    (function tick() {
      setTimeout(function () {
        if (!document.hidden) {
          n++;
          if (n % 3 === 0) { // ab und zu: Smart Pen wird kurz zur Kreide und wieder zum Stift
            morph(false, 700).then(function () { return wait(2600); }).then(function () { return morph(true, 700); }).then(function () {
              glitchPen(); return wait(400);
            }).then(function () { brand.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); }); });
          } else { glitchPen(); }
        }
        tick();
      }, 14000 + Math.random() * 8000);
    })();
  }

  if (root.classList.contains('intro')) { intro().then(idle); } else { idle(); }
})();
