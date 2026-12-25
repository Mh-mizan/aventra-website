(window.Scenes = window.Scenes || {}).less = function (el) {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PW = 264, PH = 548, TOP = 10, H = 680, PERSP = 1150, HOLD = 6;
  var TAU = Math.PI * 2;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var ss = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  var seed = 7;
  var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /* ---------- markup ---------- */
  var lock = function (big) {
    return '<svg viewBox="0 0 24 28" fill="none" aria-hidden="true"><path class="' + (big ? 'less-shackle' : '') +
      '" d="M6 13V9a6 6 0 0 1 12 0v4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="2" y="12" width="20" height="15" rx="4.5" fill="currentColor"/></svg>';
  };
  var edges = '';
  for (var i = 0; i < 9; i++) edges += '<div class="less-edge" style="transform:translateZ(' + (-13 + i * 1.5) + 'px)"></div>';
  var root = document.createElement('div');
  root.className = 'less-root';
  root.innerHTML =
    '<canvas class="less-back" aria-hidden="true"></canvas>' +
    '<div class="less-phone">' + edges +
      '<i class="less-side" style="left:-3px;top:118px;height:26px"></i><i class="less-side" style="left:-3px;top:164px;height:46px"></i>' +
      '<i class="less-side" style="left:-3px;top:220px;height:46px"></i><i class="less-side" style="right:-3px;top:182px;height:72px"></i>' +
      '<div class="less-face"><div class="less-bezel"><div class="less-screen">' +
        '<div class="less-calm" aria-hidden="true"><div class="less-time"></div><div class="less-date"></div><ul class="less-list">' +
          ['Phone', 'Messages', 'Camera', 'Maps', 'Notes', 'Music'].map(function (n) { return '<li>' + n + '</li>'; }).join('') +
          '<li><button type="button" class="less-social" aria-label="Social, locked" tabindex="-1">Social ' + lock() + '</button></li></ul></div>' +
        '<div class="less-lock" role="group" aria-label="Locked app"><div class="less-ring">' + lock(1) + '</div>' +
          '<div class="less-lock-h"></div><div class="less-lock-p"></div>' +
          '<button type="button" class="less-go">Take a breath</button><button type="button" class="less-leave">Not now</button></div>' +
        '<div class="less-wall"></div><div class="less-glass"></div>' +
        '<div class="less-bar" aria-hidden="true"><span class="less-clock"></span><svg viewBox="0 0 42 12" fill="currentColor"><rect y="7" width="3" height="4" rx="1"/><rect x="4.5" y="4.5" width="3" height="6.5" rx="1"/><rect x="9" y="2" width="3" height="9" rx="1"/><rect x="18" y="1" width="20" height="10" rx="3.2" fill="none" stroke="currentColor" stroke-opacity=".5"/><rect x="19.8" y="2.8" width="12" height="6.4" rx="1.8"/><rect x="39.3" y="4" width="1.6" height="4" rx=".8" opacity=".5"/></svg></div>' +
        '<div class="less-isle"></div>' +
      '</div></div></div></div>' +
    '<canvas class="less-front" aria-hidden="true"></canvas>' +
    '<div class="less-words" aria-hidden="true"><div class="less-word less-word-in">Breathe in</div><div class="less-word less-word-out">Breathe out</div></div>' +
    '<button type="button" class="less-hold" aria-label="Hold and breathe"><span class="less-halo"></span><span class="less-halo"></span>' +
      '<svg class="less-prog" viewBox="0 0 152 152" fill="none"><circle cx="76" cy="76" r="73" stroke="#fff" stroke-opacity=".18" stroke-width="3"/><circle class="less-arc" cx="76" cy="76" r="73" stroke="#fff" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1"/></svg>' +
      '<span class="less-moon"><span class="less-shade"></span></span><span class="less-label">Hold<br>and<br>breathe</span></button>' +
    '<div class="less-status" role="status"></div>' +
    '<button type="button" class="less-reset">Bring back the noise</button>' +
    '<p class="less-note">A playful demo. In the app, you choose which apps to lock.</p>';
  el.appendChild(root);
  var $ = function (c) { return root.querySelector('.less-' + c); };
  var back = $('back'), front = $('front'), phone = $('phone'), wall = $('wall'), glass = $('glass'), calm = $('calm'),
    holdB = $('hold'), shade = $('shade'), arc = $('arc'), status = $('status'), reset = $('reset'), social = $('social'),
    go = $('go'), leave = $('leave'), lockH = $('lock-h'), lockP = $('lock-p'),
    rows = [$('time'), $('date')].concat([].slice.call(root.querySelectorAll('.less-list li')));

  function tick() {
    var d = new Date(), t = ((d.getHours() + 11) % 12 + 1) + ':' + ('0' + d.getMinutes()).slice(-2);
    $('time').textContent = t; $('clock').textContent = t;
    $('date').textContent = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  }
  tick();

  /* ---------- art: every shape here is invented ---------- */
  var atlas = document.createElement('canvas'), badges = document.createElement('canvas');
  function squircle(c, x, y, w) {
    c.beginPath();
    for (var k = 0; k <= 72; k++) {
      var a = k / 72 * TAU, C = Math.cos(a), S = Math.sin(a);
      c.lineTo(x + w / 2 * Math.sign(C) * Math.pow(Math.abs(C), .42), y + w / 2 * Math.sign(S) * Math.pow(Math.abs(S), .42));
    }
    c.closePath();
  }
  function disc(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function eyes(c, r, look) {
    c.fillStyle = '#fff'; disc(c, -34, 0, r); disc(c, 34, 0, r);
    c.fillStyle = '#17111f'; disc(c, -34 + look, 7, r * .5); disc(c, 34 + look, 7, r * .5);
    c.fillStyle = '#fff'; disc(c, -38 + look, 1, r * .16); disc(c, 30 + look, 1, r * .16);
  }
  function petals(c, n, r, w, cols) {
    for (var k = 0; k < n; k++) { c.save(); c.rotate(k / n * TAU); c.fillStyle = cols[k % cols.length]; c.beginPath(); c.ellipse(0, -r / 2 - 6, w, r / 2, 0, 0, TAU); c.fill(); c.restore(); }
  }
  function burst(c, n, a, b) { c.beginPath(); for (var k = 0; k < n * 2; k++) { var q = k / n * Math.PI, r = k % 2 ? b : a; c.lineTo(Math.sin(q) * r, -Math.cos(q) * r); } c.closePath(); }
  function zig(c, y, amp, n) { c.beginPath(); for (var k = 0; k <= n; k++) c.lineTo(-66 + 132 * k / n, y + (k % 2 ? -amp : amp)); c.stroke(); }
  function wave(c, y) { c.beginPath(); for (var x = -110; x <= 110; x += 5) c.lineTo(x, y + Math.sin(x / 21) * 13); c.stroke(); }
  var ART = [
    ['#ffcf33', '#ff7a00', function (c) { eyes(c, 28, 9); c.lineWidth = 9; c.strokeStyle = '#17111f'; c.beginPath(); c.arc(0, 38, 16, .2, 2.9); c.stroke(); }],
    ['#ff5f9e', '#e3125f', function (c) { petals(c, 6, 62, 17, ['#fff', '#ffd3e4']); c.fillStyle = '#ffcb2e'; disc(c, 0, 0, 17); }],
    ['#37d5ff', '#0862ff', function (c) { c.lineWidth = 17; c.strokeStyle = '#fff'; wave(c, -34); c.strokeStyle = '#b9f1ff'; wave(c, 2); c.strokeStyle = '#052d9c'; wave(c, 38); }],
    ['#9a5bff', '#4a12d6', function (c) { c.lineWidth = 15; c.strokeStyle = '#fff'; c.beginPath(); for (var a = 0; a < 15; a += .15) c.lineTo(Math.cos(a) * a * 4.3, Math.sin(a) * a * 4.3); c.stroke(); }],
    ['#4df0a0', '#00a676', function (c) { c.lineCap = 'round'; c.lineWidth = 22; ['#fff', '#063f38', '#eaff6b'].forEach(function (f, k) { c.strokeStyle = f; c.beginPath(); c.moveTo(-50 + k * 20, 34 - k * 34); c.lineTo(10 + k * 20, 34 - k * 34); c.stroke(); }); }],
    ['#ff8a4c', '#f0240f', function (c) { c.fillStyle = '#fff4d1'; burst(c, 12, 66, 42); c.fill(); c.fillStyle = '#f0240f'; disc(c, 0, 0, 24); c.fillStyle = '#fff'; disc(c, -7, -7, 7); }],
    ['#ffffff', '#dcd9ee', function (c) { ['#ff3d81', '#ffb300', '#00b8f5'].forEach(function (f, k) { c.globalCompositeOperation = 'multiply'; c.fillStyle = f; disc(c, Math.sin(k * TAU / 3) * 24, -Math.cos(k * TAU / 3) * 24, 38); }); }],
    ['#2b2440', '#0e0a1c', function (c) { ['#ff3d81', '#ffcf33', '#4df0a0', '#37d5ff'].forEach(function (f, k) { c.fillStyle = f; var h = [64, 104, 46, 84][k]; rr(c, -62 + k * 33, 52 - h, 24, h, 12); c.fill(); }); }],
    ['#ff7ce5', '#b51ae0', function (c) { c.lineWidth = 16; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#fff'; zig(c, -22, 18, 6); c.strokeStyle = '#ffe14d'; zig(c, 26, 18, 6); }],
    ['#d6ff3d', '#74c700', function (c) { c.fillStyle = '#163b06'; rr(c, -58, -42, 116, 84, 42); c.fill(); c.save(); c.scale(.8, .8); eyes(c, 26, -9); c.restore(); }],
    ['#ff4d4d', '#b3002d', function (c) { c.fillStyle = '#fff'; for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) if ((x + y) % 2) { rr(c, -62 + x * 31, -62 + y * 31, 31, 31, 6); c.fill(); } }],
    ['#22e3d2', '#007d9e', function (c) { ['#fff', '#ffe14d', '#0b4d63', '#22e3d2'].forEach(function (f, k) { c.save(); c.rotate(.35 + k * .4); c.fillStyle = f; var w = 112 - k * 28; rr(c, -w / 2, -w / 2, w, w, w * .26); c.fill(); c.restore(); }); }],
    ['#ffe96b', '#ffab00', function (c) { c.fillStyle = '#4a12d6'; disc(c, -24, 0, 30); disc(c, 14, -30, 26); disc(c, 22, 28, 32); c.fillStyle = '#ff3d81'; disc(c, 22, 28, 15); c.fillStyle = '#fff'; disc(c, -30, -8, 10); disc(c, 8, -38, 8); }],
    ['#7c8dff', '#2a2fe0', function (c) { c.fillStyle = '#fff'; for (var k = 0; k < 9; k++) disc(c, (k % 3 - 1) * 40, ((k / 3 | 0) - 1) * 40, 7 + (k * 5 % 9) * 1.5); }],
    ['#ffb199', '#ff3868', function (c) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-10, -66); c.lineTo(38, -66); c.lineTo(14, -14); c.lineTo(48, -14); c.lineTo(-26, 68); c.lineTo(-6, 10); c.lineTo(-42, 10); c.closePath(); c.fill(); }],
    ['#28203f', '#6b1fb8', function (c) { petals(c, 10, 66, 11, ['#ffcf33', '#ff5f9e', '#37d5ff']); c.fillStyle = '#28203f'; disc(c, 0, 0, 20); c.fillStyle = '#fff'; disc(c, 0, 0, 9); }],
    ['#ff9f1c', '#ff4d00', function (c) { c.lineWidth = 19; c.strokeStyle = '#fff'; c.beginPath(); c.arc(-23, 0, 31, 0, TAU); c.stroke(); c.strokeStyle = '#5b0f00'; c.beginPath(); c.arc(25, 0, 31, 0, TAU); c.stroke(); c.strokeStyle = '#fff'; c.beginPath(); c.arc(-23, 0, 31, -1.1, .1); c.stroke(); }],
    ['#c4f3ff', '#5cb8ff', function (c) { c.fillStyle = '#0b3fb8'; c.beginPath(); c.moveTo(0, -66); c.bezierCurveTo(70, 8, 48, 62, 0, 62); c.bezierCurveTo(-48, 62, -70, 8, 0, -66); c.fill(); c.save(); c.translate(0, 18); c.scale(.55, .55); eyes(c, 26, 0); c.restore(); }]
  ];
  var STICK = [
    function (c) { c.fillStyle = lg(c, '#ff7aa8', '#f0124f'); c.beginPath(); c.moveTo(0, 74); c.bezierCurveTo(-130, -8, -66, -108, 0, -42); c.bezierCurveTo(66, -108, 130, -8, 0, 74); c.fill(); },
    function (c) { c.fillStyle = lg(c, '#ffffff', '#cfd5ff'); rr(c, -84, -62, 168, 108, 50); c.fill(); c.beginPath(); c.moveTo(-52, 30); c.lineTo(-62, 80); c.lineTo(-6, 40); c.fill(); c.fillStyle = '#5a4bd8'; [-38, 0, 38].forEach(function (x) { disc(c, x, -8, 12); }); },
    function (c) { c.fillStyle = '#c96a00'; disc(c, 0, 62, 18); c.fillStyle = lg(c, '#ffe66b', '#ff9d00'); c.beginPath(); c.moveTo(-76, 54); c.bezierCurveTo(-44, 26, -62, -74, 0, -74); c.bezierCurveTo(62, -74, 44, 26, 76, 54); c.closePath(); c.fill(); disc(c, 0, -74, 13); },
    function (c) { c.fillStyle = lg(c, '#fff08a', '#ffb000'); c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = c.fillStyle; burst(c, 5, 76, 38); c.fill(); c.stroke(); }
  ];
  function lg(c, a, b) { var g = c.createLinearGradient(-40, -90, 40, 90); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
  var MSG = [
    ['Wobble', 'Look at this. Right now.', 0], ['Blip', 'It has been 9 seconds.', 9], ['Zigzag', 'Someone did something.', 8],
    ['Loopy', 'You left. Are you OK?', 16], ['Sploosh', 'You will not believe this fish.', 17], ['Bloom', 'Sale ends. Then starts again.', 1]
  ];
  function tileArt(c, n) {
    var a = ART[n], g;
    c.save(); squircle(c, 0, 0, 186); c.shadowColor = 'rgba(10,0,30,.5)'; c.shadowBlur = 20; c.shadowOffsetY = 9; c.fillStyle = a[1]; c.fill(); c.restore();
    c.save(); squircle(c, 0, 0, 186); c.clip(); c.fillStyle = lg(c, a[0], a[1]); c.fillRect(-100, -100, 200, 200);
    c.save(); a[2](c); c.restore();
    g = c.createLinearGradient(0, -93, 0, 93); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(.34, 'rgba(255,255,255,.05)'); g.addColorStop(.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,0,50,.3)');
    c.fillStyle = g; c.fillRect(-100, -100, 200, 200);
    squircle(c, 0, 1.5, 184); c.lineWidth = 5; g = c.createLinearGradient(0, -93, 0, 60); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = g; c.stroke();
    c.restore();
  }
  function paint() {
    var c, k;
    atlas.width = atlas.height = 2048; c = atlas.getContext('2d');
    for (k = 0; k < ART.length; k++) { c.save(); c.translate(k % 8 * 256 + 128, (k / 8 | 0) * 256 + 128); tileArt(c, k); c.restore(); }
    STICK.forEach(function (f, k) {
      c.save(); c.translate((k + 4) * 256 + 128, 2 * 256 + 128); c.shadowColor = 'rgba(10,0,30,.35)'; c.shadowBlur = 14; c.shadowOffsetY = 6; f(c);
      c.shadowColor = 'transparent'; c.globalAlpha = .55; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-30, -38, 15, 9, -.6, 0, TAU); c.fill(); c.restore();
    });
    MSG.forEach(function (m, k) {
      c.save(); c.translate(k % 2 * 1024, (3 + (k / 2 | 0)) * 256);
      rr(c, 26, 24, 972, 200, 62); c.save(); c.shadowColor = 'rgba(8,0,28,.5)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = '#f7f4fb'; c.fill(); c.restore();
      var g = c.createLinearGradient(0, 24, 0, 224); g.addColorStop(0, '#fff'); g.addColorStop(1, '#e9e3f4'); c.fillStyle = g; c.fill();
      c.save(); c.translate(130, 124); c.scale(.74, .74); tileArt(c, m[2]); c.restore();
      c.fillStyle = '#17121f'; c.font = '700 46px Figtree,system-ui,sans-serif'; c.fillText(m[0], 226, 108);
      c.fillStyle = '#3d3649'; c.font = '500 46px Figtree,system-ui,sans-serif'; c.fillText(m[1], 226, 170, 730);
      c.fillStyle = '#756d84'; c.font = '500 38px Figtree,system-ui,sans-serif'; c.textAlign = 'right'; c.fillText('now', 954, 106); c.restore();
    });
    badges.width = badges.height = 1024; c = badges.getContext('2d'); c.textAlign = 'center'; c.textBaseline = 'middle';
    for (k = 0; k < 64; k++) {
      c.save(); c.translate(k % 8 * 128 + 64, (k / 8 | 0) * 128 + 64);
      var s = k === 63 ? '99+' : String(k + 1), w = s.length > 2 ? 108 : s.length > 1 ? 92 : 76;
      rr(c, -w / 2, -38, w, 76, 38); c.shadowColor = 'rgba(60,0,10,.5)'; c.shadowBlur = 8; c.shadowOffsetY = 4; c.fillStyle = lg(c, '#ff5a4d', '#e8002d'); c.fill(); c.shadowColor = 'transparent';
      c.fillStyle = '#fff'; c.font = '700 50px Figtree,system-ui,sans-serif'; c.fillText(s, 0, 4); c.restore();
    }
  }

  /* ---------- the noise ---------- */
  var tiles = [], spill = [], live = [], W = 0, bleedX = 0, BY = 80, cx = 0, cy = TOP + PH / 2, small = false;
  var big = { '0,1': 0, '2,4': 15 }, skip = { '1,1': 1, '0,2': 1, '1,2': 1, '3,4': 1, '2,5': 1, '3,5': 1 };
  for (var ry = 0, n = 1; ry < 8; ry++) for (var rx = 0; rx < 4; rx++) {
    var key = rx + ',' + ry; if (skip[key]) continue;
    var isBig = key in big, px = (rx - 1.5) * 57 + (isBig ? 28.5 : 0), py = -PH / 2 + 78 + ry * 58 + (isBig ? 29 : 0);
    if (!isBig) { n = (n + 5) % ART.length; if (n === 0 || n === 15) n++; }
    tiles.push({ art: isBig ? big[key] : n, x: px, y: py, z: 3, s: isBig ? 106 : 48, ph: rnd() * TAU, f: 7 + rnd() * 5, r: rnd() * 9,
      at: .2 + .4 * Math.hypot(px, py) / 290 + rnd() * .1, badge: isBig || rnd() < .62 ? 1 + (rnd() * 40 | 0) : 0, next: rnd() * 3, pop: 0, hop: rnd() * 9 });
  }
  /* [x as share of half width, y, z, size, art (18+ are loose shapes)] */
  [[-.38, -190, 60, 92, 2], [.4, -215, 30, 84, 5], [-.62, -70, -120, 86, 8], [.63, -60, -60, 96, 0], [-.43, 60, 130, 104, 1], [.4, 95, 150, 108, 9],
   [-.76, 150, 10, 88, 16], [.74, 185, 40, 86, 3], [-.86, -210, -260, 84, 11], [.88, -230, -240, 80, 14], [-.6, 262, 90, 74, 4], [.56, 268, -40, 78, 12],
   [-.93, 10, 170, 122, 6], [.95, 40, 210, 116, 7], [-.55, -262, 0, 62, 20], [.55, -150, 110, 66, 18], [.8, 95, -160, 70, 19], [-.7, 45, -200, 66, 21],
   [-.33, 218, 180, 74, 19], [.31, 215, 210, 66, 21], [.3, -20, -90, 76, 13], [-.31, -80, -110, 74, 10]
  ].forEach(function (a, k) {
    spill.push({ fx: a[0], y0: a[1], z: a[2], s: a[3], art: a[4], k: k, ph: rnd() * TAU, r: rnd() * 9, ox: 0, oy: 0, vx: 0, vy: 0,
      at: .02 + rnd() * .5, badge: a[4] < 18 && k % 3 !== 2 ? 2 + (rnd() * 50 | 0) : 0, next: rnd() * 3, pop: 0 });
  });
  /* narrow screens: fewer, smaller, hugging the phone */
  var NARROW = [[-172, -232, 40, 60], [168, -246, 60, 56], [-168, -92, 90, 58], [172, -120, 40, 62], [-170, 62, 110, 66], [164, 74, 130, 62], [-152, 246, 60, 54], [158, 236, 70, 56], null, null, null, null,
    [-184, -10, -80, 54], [186, -20, -60, 52], [-120, -282, 80, 42], [132, -186, 150, 42], [178, 158, -40, 46], [-182, 150, -60, 46]];
  var msgN = 0, msgT = 0;
  function addMsg(settled) {
    live.forEach(function (b) { b.slot++; });
    var b = { m: msgN % MSG.length, slot: 0, x: (msgN % 2 ? 1 : -1) * (14 + (msgN * 7 % 13)), rz: (msgN % 2 ? 1 : -1) * (.025 + (msgN * 5 % 7) * .008), y: -PH / 2 - 130, z: 260, vy: 0, vz: 0, r: (msgN * 3.7) % 9, a: 0, out: 0 };
    msgN++; live.unshift(b); if (settled) { b.a = 1; b.settle = 1; }
  }
  addMsg(1); addMsg(1); addMsg(1);
  var slotY = function (s) { return -PH / 2 + 74 + s * 56; }, slotZ = function (s) { return 74 - s * 13; };
  live.forEach(function (b) { b.y = slotY(b.slot); b.z = slotZ(b.slot); });

  /* ---------- WebGL ---------- */
  var gl, bg, P1, P2, mesh = {}, T1, T2, flat = false;
  var VS = 'attribute vec2 aP;attribute vec2 aC;attribute vec4 aR;uniform mat3 uM,uW;uniform vec3 uPos;uniform vec2 uSize,uRes,uCen;uniform vec4 uUV;uniform float uD,uAmp,uSeed,uTime,uStill;varying vec2 vUV,vC;varying float vT,vS;' +
    'void main(){vec4 r=fract(aR+uSeed*vec4(.37,.61,.83,.29));float o=aP.x*.34+(1.-aP.y)*.3+r.x*.36;float t=clamp((uD*1.7-o)/.7,0.,1.)*(1.-uStill);vT=t;vS=r.z;vC=aC*2.;' +
    'vec2 g=aP+aC*uCellFix;vUV=uUV.xy+(aP+aC*vec2(uCell))*uUV.zw;float sz=mix(1.,.62+.5*step(.93,r.z),smoothstep(0.,.35,t));' +
    'vec3 l=vec3((aP-.5+aC*vec2(uCell)*sz)*uSize,0.);vec3 p=uM*l+uPos;vec2 q=p.xy/(length(p.xy)+60.);float e=t*t*(1.6-.6*t);' +
    'float w=sin(p.x*.021+uTime*.5+r.y*2.)+cos(p.y*.017-uTime*.4+r.w*2.);' +
    'p.xy+=e*uAmp*(vec2(-q.y,q.x)*(.55+r.y*.7)+q*(.25+r.w*.6)+vec2(w*.24,-.42-r.x*.5));p.z+=e*uAmp*(r.w-.3)*1.1;' +
    'p=uW*p;float k=1.-p.z/' + PERSP + '.;vec2 c=(uCen*k+p.xy)/uRes*2.-vec2(k);gl_Position=vec4(c.x,-c.y,-p.z/3000.*k,k);}';
  VS = VS.replace('vec2 g=aP+aC*uCellFix;', '').replace('uniform float uD', 'uniform vec2 uCell;uniform float uD');
  var FS = 'precision highp float;uniform vec4 uBox;varying vec2 vUV,vC;varying float vT,vS;uniform sampler2D uTex;uniform float uBlur,uSat,uAlpha,uDark,uTx,uMask;' +
    'void main(){if(uMask>.5){vec2 q=abs(vC*.5)*vec2(' + PW + '.,' + PH + '.)-vec2(' + (PW / 2 - 47) + '.,' + (PH / 2 - 47) + '.);if(length(max(q,0.))>46.)discard;gl_FragColor=vec4(0.);return;}' +
    'vec4 c;if(uBlur>.6){c=vec4(0.);float b=log2(uBlur*.7+1.);for(int i=0;i<14;i++){float f=float(i),a=f*2.39996,r=sqrt((f+.5)/14.)*uBlur*uTx;c+=texture2D(uTex,clamp(vUV+vec2(cos(a),sin(a))*r,uBox.xy,uBox.zw),b);}c/=14.;}else c=texture2D(uTex,vUV,-.4);' +
    'float g=dot(c.rgb,vec3(.3,.59,.11));vec3 m=mix(vec3(g)*vec3(.95,.94,.98),c.rgb,uSat)*uDark;float d=smoothstep(0.,.3,vT);' +
    'm=mix(m,vec3(1.,.98,.93)*c.a*(.6+.4*vS),d*.75);float a=mix(1.,smoothstep(1.,.35,length(vC)),d)*(1.-smoothstep(.35,1.,vT)*(1.-.0*vS));' +
    'vec2 eg=min(vUV-uBox.xy,uBox.zw-vUV);if(uBlur>.6)a*=smoothstep(0.,.02,min(eg.x,eg.y));gl_FragColor=vec4(m,c.a)*a*uAlpha;}';
  var BV = 'attribute vec2 aP;void main(){gl_Position=vec4(aP,0.,1.);}';
  var BF = 'precision highp float;uniform vec2 uRes,uCen;uniform float uDpr,uR,uP,uT,uN,uFade,uK;' +
    'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}' +
    'vec3 st(vec2 q,float s,float th){vec2 g=q/s,i=floor(g),f=fract(g)-.5;float a=h(i+7.);vec2 o=(vec2(h(i+1.3),h(i+9.1))-.5)*.7;float d=length(f-o)*s;float m=step(th,a)*(.35+.65*h(i+3.7));m*=.65+.35*sin(uT*(.6+a)+a*90.);return vec3(1.,.97,.92)*m*1.25*(smoothstep(1.5,.2,d)+.16*exp(-d*.45));}' +
    'void main(){vec2 x=vec2(gl_FragCoord.x/uDpr,uRes.y-gl_FragCoord.y/uDpr);vec2 p=x-uCen;float r=length(p),d=r-uR;vec2 u=p/max(r,1.);' +
    'vec3 moon=vec3(1.,.975,.93);float side=.5+.5*dot(u,normalize(vec2(.75,-.66)));' +
    'float a1=n(u*2.6+vec2(uT*.05,r*.004)),a2=n(u*7.+vec2(-r*.006,uT*.06)),a3=n(u*19.+vec2(uT*.04,r*.003));' +
    'float o=step(0.,d);float ray=.25+.95*a1*a1+.55*a2*a2+.2*a3;' +
    'float cor=exp(-max(d,0.)/((34.+uP*34.)*uK))*ray*(.45+.55*side)+exp(-max(d,0.)/((120.+uP*70.)*uK))*(.12+.3*a1*a2+.1*side);' +
    'float ring=exp(-abs(d)/1.5)*(.55+.45*side)+exp(-abs(d)/(7.+6.*uP))*.42*(.3+.7*side);' +
    'float fl=exp(-length(p-uR*normalize(vec2(.75,-.66)))/(14.+10.*uP))*(.5+.45*uP);' +
    'vec3 c=moon*(cor*(.42+.3*uP)*mix(.0,1.,smoothstep(-1.,1.5,d))+ring*(.7+.45*uP)+fl);' +
    'float e=smoothstep(-.1,1.05,dot(p/uR,vec2(.97,-.12)));c+=vec3(.36,.355,.385)*e*e*(.22+.25*uP)*(1.-smoothstep(-2.,.5,d));' +
    'vec3 hue=.5+.5*cos(atan(p.y,p.x)*1.+vec3(.2,2.4,4.3)+uT*.12);hue=mix(hue,vec3(1.,.2,.5),.25);c+=hue*uN*(exp(-max(d,0.)/110.)*.34*smoothstep(-6.,30.,d)+exp(-abs(d)/9.)*.35);' +
    'float S=smoothstep(.35,1.,uP);if(S>0.&&d>2.){float dim=smoothstep(0.,120.,d)*.8+.2;c+=(st(x+uT*.6,46.,.45)*.75+st(x*1.01+uT*1.1+50.,92.,.5)*1.25)*S*dim;}' +
    'float m=smoothstep(0.,80.,x.y)*smoothstep(0.,110.,uRes.y-x.y);if(uFade>.5)m*=smoothstep(0.,uFade,x.x)*smoothstep(0.,uFade,uRes.x-x.x);' +
    'c*=m;c+=(h(gl_FragCoord.xy+fract(uT))-.5)*.012*m;c=max(c,0.);float al=max(max(c.r,c.g),c.b);gl_FragColor=vec4(min(c,1.),min(al,1.));}';

  function prog(g, v, f) {
    var p = g.createProgram();
    [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]].forEach(function (s) { var o = g.createShader(s[0]); g.shaderSource(o, s[1]); g.compileShader(o); g.attachShader(p, o); });
    ['aP', 'aC', 'aR'].forEach(function (a, k) { g.bindAttribLocation(p, k, a); });
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error('less: ' + g.getProgramInfoLog(p));
    var u = {}, c = g.getProgramParameter(p, g.ACTIVE_UNIFORMS);
    for (var k = 0; k < c; k++) { var nm = g.getActiveUniform(p, k).name; u[nm] = g.getUniformLocation(p, nm); }
    return { p: p, u: u };
  }
  function grid(nx, ny) {
    var d = [], q = [-.5, -.5, .5, -.5, -.5, .5, .5, -.5, .5, .5, -.5, .5];
    for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) {
      var r = [Math.random(), Math.random(), Math.random(), Math.random()];
      for (var k = 0; k < 6; k++) d.push((x + .5) / nx, (y + .5) / ny, q[k * 2], q[k * 2 + 1], r[0], r[1], r[2], r[3]);
    }
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
    return { b: b, n: nx * ny * 6, x: 1 / nx, y: 1 / ny };
  }
  function tex(src) {
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); return t;
  }
  function initFront() {
    P1 = prog(gl, VS, FS); mesh = { one: grid(1, 1), tile: grid(24, 24), wide: grid(64, 16), badge: grid(8, 8) }; T1 = tex(atlas); T2 = tex(badges); cur = curT = null;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    [0, 1, 2].forEach(function (k) { gl.enableVertexAttribArray(k); });
  }
  function initBack() {
    P2 = prog(bg, BV, BF); bg.bindBuffer(bg.ARRAY_BUFFER, bg.createBuffer()); bg.bufferData(bg.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), bg.STATIC_DRAW);
    bg.enableVertexAttribArray(0); bg.vertexAttribPointer(0, 2, bg.FLOAT, false, 0, 0); bg.useProgram(P2.p);
  }
  var c2, lostF = false, lostB = false;
  function setup() {
    paint();
    try {
      gl = front.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
      bg = back.getContext('webgl', { alpha: true, antialias: false, depth: false, premultipliedAlpha: true });
      if (!gl || !bg) throw 0;
      initFront(); initBack();
      front.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lostF = true; });
      front.addEventListener('webglcontextrestored', function () { initFront(); lostF = false; wake(); });
      back.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lostB = true; });
      back.addEventListener('webglcontextrestored', function () { initBack(); lostB = false; wake(); });
    } catch (e) {
      flat = true; root.classList.add('less-flat');
      if (gl) { var f2 = front.cloneNode(); front.replaceWith(f2); front = f2; }
      c2 = front.getContext('2d'); back.style.boxShadow = '0 0 0 4px #e9e6df,0 0 90px 24px #e9e6df66,inset -50px 0 90px #6a68724d';
    }
  }

  var dprF = 1, dprB = 1, cw = 0, ch = H + BY * 2;
  function layout() {
    W = root.clientWidth; if (!W) return;
    var vw = document.documentElement.clientWidth, r = root.getBoundingClientRect();
    bleedX = Math.floor(clamp(Math.min(r.left, vw - r.right), 0, 180)); small = W < 640;
    cw = W + bleedX * 2; cx = W / 2 + bleedX;
    var d = window.devicePixelRatio || 1; dprF = Math.min(d, 2, Math.sqrt(3.6e6 / (cw * ch))); dprF = Math.max(dprF, 1); dprB = Math.min(d, 1.25);
    [[front, dprF], [back, dprB]].forEach(function (a) {
      if (flat && a[0] === back) return;
      a[0].width = Math.round(cw * a[1]); a[0].height = Math.round(ch * a[1]);
      a[0].style.cssText = 'left:' + -bleedX + 'px;top:' + -BY + 'px;width:' + cw + 'px;height:' + ch + 'px';
    });
    spill.forEach(function (s, k) {
      if (small) { var q = NARROW[k]; s.off = !q; if (q) { s.X = q[0] * Math.min(1, W / 380 + .02); s.Y = q[1]; s.Z = q[2]; s.S = q[3]; } }
      else { s.off = false; var hw = W / 2; s.X = Math.sign(s.fx) * Math.max(172, Math.abs(s.fx) * hw - (Math.abs(s.fx) > .8 ? 40 : 0)); s.Y = s.y0; s.Z = s.z; s.S = s.s; }
    });
    wake();
  }

  /* ---------- state ---------- */
  var p = 0, vel = 0, held = false, auto = false, done = false, resetting = false, T = 0, NT = 0, tiltX = 0, tiltY = 0, mx = 0, my = 0, ptr = null, taps = 0, downAt = 0;
  var world = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  function setStatus(t) { if (status.textContent !== t) status.textContent = t; }
  function start(isAuto) {
    if (done) return; if (resetting) { resetting = false; vel = 0; }
    held = true; auto = !!isAuto; downAt = performance.now(); root.classList.add('less-holding', 'less-pressed'); setStatus('');
    if (!reduce) spill.forEach(function (s) { var l = Math.hypot(s.X || 1, s.Y || 1); s.vx += s.X / l * 330; s.vy += s.Y / l * 330; });
    wake();
  }
  var hintT = 0;
  function end() {
    root.classList.remove('less-pressed');
    if (done) { if (document.activeElement === holdB) reset.focus({ preventScroll: true }); return; }
    if (!held) return;
    var quick = performance.now() - downAt < 350;
    if (quick && ++taps > 1) { auto = true; root.classList.add('less-holding'); setStatus(''); taps = 0; return; }   /* two quick taps: we hold for you */
    if (!quick) taps = 0;
    held = false; root.classList.remove('less-holding', 'less-in', 'less-out', 'less-fade');
    setStatus(quick ? 'Press and keep holding.' : p > .5 ? 'Almost. Hold a little longer.' : 'Hold until it goes quiet.'); clearTimeout(hintT); hintT = setTimeout(function () { if (!held && !auto && !done) setStatus(''); }, 3500); wake();
  }
  function finish() {
    done = true; held = auto = false; p = 1; root.classList.add('less-done'); root.classList.remove('less-holding', 'less-in', 'less-out', 'less-fade');
    calm.removeAttribute('aria-hidden'); social.tabIndex = 0; setStatus('Quiet. Now tap Social.');
    if (!root.classList.contains('less-pressed') && document.activeElement === holdB) reset.focus({ preventScroll: true });
  }
  holdB.addEventListener('pointerdown', function (e) { if (e.button) return; try { holdB.setPointerCapture(e.pointerId); } catch (x) {} ptr = e.pointerId; if (!auto) start(); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { holdB.addEventListener(t, function (e) { if (ptr === e.pointerId) { ptr = null; if (!auto) end(); else root.classList.remove('less-pressed'); } }); });
  holdB.addEventListener('touchstart', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
  ['contextmenu', 'selectstart', 'dragstart'].forEach(function (t) { holdB.addEventListener(t, function (e) { e.preventDefault(); }); });
  var keyDown = false, sawInput = 0;
  holdB.addEventListener('keydown', function (e) { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (e.repeat || keyDown) return; keyDown = true; if (!auto) start(); });
  holdB.addEventListener('keyup', function (e) { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!keyDown) return; keyDown = false; sawInput = performance.now(); if (!auto) end(); });
  holdB.addEventListener('blur', function () { if (keyDown) { keyDown = false; if (!auto) end(); } });
  holdB.addEventListener('pointerup', function () { sawInput = performance.now(); });
  /* assistive tech may send only a click: run the breath without holding */
  holdB.addEventListener('click', function () { if (performance.now() - sawInput > 600 && !held) { start(true); root.classList.remove('less-pressed'); } });

  var lockT = [];
  function lockView(on) {
    lockT.forEach(clearTimeout); lockT = []; root.classList.toggle('less-locked', on); root.classList.remove('less-breath', 'less-open');
    lockH.textContent = 'Social is locked'; lockP.textContent = 'Take one breath before it opens.'; go.textContent = 'Take a breath';
  }
  lockView(false);
  social.addEventListener('click', function () { if (!done) return; lockView(true); root.classList.add('less-tried'); setStatus('A breath comes first.'); setTimeout(function () { go.focus({ preventScroll: true }); }, 60); });
  leave.addEventListener('click', closeLock);
  function closeLock() { lockView(false); setStatus('Back to quiet.'); setTimeout(function () { if (done) social.focus({ preventScroll: true }); }, 60); }
  go.addEventListener('click', function () {
    if (root.classList.contains('less-open')) return closeLock();
    root.classList.add('less-breath'); lockH.textContent = 'Breathe in'; lockP.textContent = ''; setStatus('Breathe in'); leave.focus({ preventScroll: true });
    lockT.push(setTimeout(function () { lockH.textContent = 'Breathe out'; setStatus('Breathe out'); }, 2500), setTimeout(function () {
      root.classList.remove('less-breath'); root.classList.add('less-open'); lockH.textContent = 'Now it can open'; lockP.textContent = 'Or you can go back to your day.'; go.textContent = 'Back to the list'; setStatus('Social is unlocked.'); go.focus({ preventScroll: true });
    }, 5000));
  });
  reset.addEventListener('click', function () {
    lockView(false); done = false; resetting = true; vel = 0; taps = 0; root.classList.remove('less-done', 'less-tried'); calm.setAttribute('aria-hidden', 'true'); social.tabIndex = -1;
    setStatus('Here it comes.'); holdB.focus({ preventScroll: true }); wake();
  });
  root.addEventListener('pointermove', function (e) {
    var r = root.getBoundingClientRect(); mx = e.clientX - r.left - W / 2; my = e.clientY - r.top - cy; root.lessOver = e.pointerType === 'mouse';
  });
  root.addEventListener('pointerleave', function () { root.lessOver = false; });

  $('screen').addEventListener('scroll', function () { this.scrollTop = this.scrollLeft = 0; });

  /* ---------- drawing ---------- */
  function rot(ax, ay, az) {   /* Rx * Ry * Rz, same handedness as CSS; row major */
    var a = Math.cos(ax), b = Math.sin(ax), c = Math.cos(ay), d = Math.sin(ay), e = Math.cos(az), f = Math.sin(az);
    return [c * e, -c * f, d, a * f + b * d * e, a * e - b * d * f, -b * c, b * f - a * d * e, b * e + a * d * f, a * c];
  }
  var col = new Float32Array(9);
  function setM(loc, m) { col[0] = m[0]; col[1] = m[3]; col[2] = m[6]; col[3] = m[1]; col[4] = m[4]; col[5] = m[7]; col[6] = m[2]; col[7] = m[5]; col[8] = m[8]; gl.uniformMatrix3fv(loc, false, col); }
  var cur = null, curT = null, uv = [0, 0, 0, 0];
  function cell(k) { uv[0] = (k > 17 ? k + 2 : k) % 8 / 8; uv[1] = ((k > 17 ? k + 2 : k) / 8 | 0) / 8; uv[2] = uv[3] = .125; }
  function quad(m, t, M, x, y, z, w, h, o) {
    var D = o.d || 0, A = o.a == null ? 1 : o.a; if (reduce) { A *= 1 - D; D = 0; } if (A < .004) return;
    if (flat) {
      var k = 1 / (1 - z / PERSP), src = t === 1 ? atlas : badges, sw = src.width; if (o.dark || z < -5 && Math.abs(x) < 150) return;
      c2.save(); c2.globalAlpha = A * (1 - D); c2.translate(x * k * (1 + D * .3), y * k - D * 60); c2.rotate(Math.atan2(M[3], M[0])); c2.scale(k * (1 - D * .5), k * (1 - D * .5));
      c2.drawImage(src, uv[0] * sw, uv[1] * sw, uv[2] * sw, uv[3] * sw, -w / 2, -h / 2, w, h); c2.restore(); return;
    }
    var u = P1.u; m = D > 0 ? m : mesh.one;
    if (cur !== m) { cur = m; gl.bindBuffer(gl.ARRAY_BUFFER, m.b); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 8); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16); gl.uniform2f(u.uCell, m.x, m.y); }
    if (curT !== t) { curT = t; gl.bindTexture(gl.TEXTURE_2D, t === 1 ? T1 : T2); gl.uniform1f(u.uTx, 1 / (t === 1 ? 2048 : 1024)); }
    setM(u.uM, M); gl.uniform3f(u.uPos, x, y, z); gl.uniform2f(u.uSize, w, h); gl.uniform4f(u.uUV, uv[0], uv[1], uv[2], uv[3]); var pad = o.blur ? .009 : 0; gl.uniform4f(u.uBox, uv[0] + pad, uv[1] + pad, uv[0] + uv[2] - pad, uv[1] + uv[3] - pad);
    gl.uniform1f(u.uD, D); gl.uniform1f(u.uAmp, o.amp || 150); gl.uniform1f(u.uSeed, o.r || 0); gl.uniform1f(u.uBlur, o.blur || 0); gl.uniform1f(u.uAlpha, A); gl.uniform1f(u.uDark, o.dark || 1);
    gl.drawArrays(gl.TRIANGLES, 0, m.n);
  }
  var K = 256 / 186;
  function badge(it, M, x, y, z, s, d, blur, dt) {
    if (!it.badge) return;
    if (NT > it.next && p < .3 && !reduce) { it.next = NT + .5 + Math.random() * 3.4; it.badge = Math.min(63, it.badge + 1 + (Math.random() * 3 | 0)); if (it.badge >= 63 && Math.random() < .3) it.badge = 7; it.pop = 1; }
    it.pop *= Math.exp(-dt * 7);
    var k = it.badge - 1, q = clamp(s * .52, 25, 52) * (1 + it.pop * .55), lx = s * .43, ly = -s * .43;
    uv[0] = k % 8 / 8; uv[1] = (k / 8 | 0) / 8; uv[2] = uv[3] = .125;
    quad(mesh.badge, 2, M, x + M[0] * lx + M[1] * ly, y + M[3] * lx + M[4] * ly, z + M[6] * lx + M[7] * ly + 3, q, q, { d: d, r: it.r + 1, blur: blur * .5, amp: 150 });
  }

  var last = 0, raf = 0, seen = false, ready = false, order = [];
  function wake() { if (!raf && seen && ready) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function frame(now) {
    raf = 0; var real = Math.min((now - last) / 1000, .25), dt = Math.min(real, .05); last = now;
    /* progress */
    var act = held || auto, target = resetting ? -.75 : done ? 0 : act ? 1 / HOLD : p > 0 ? -.17 : 0;
    vel += (target - vel) * (1 - Math.exp(-real * (act ? 14 : 5)));
    var was = p; if (!done) p = clamp(p + vel * real, 0, 1);
    if (p === 0) { if (vel < 0) vel = 0; if (resetting) { resetting = false; setStatus(''); } }
    if (act && !done) {
      root.classList.toggle('less-in', p < .5); root.classList.toggle('less-out', p >= .5); root.classList.toggle('less-fade', p > .83);
      setStatusHold(p < .5 ? 'Breathe in' : 'Breathe out');
      if (p >= 1) finish();
    }
    if (!reduce) { T += dt; NT += dt * (1 - .93 * ss(0, .3, p)); }
    var warm = 1 - ss(0, .1, p);

    /* phone tilt */
    var tx = -.03 + Math.sin(T * .5) * .035, ty = -.2 + Math.sin(T * .37) * .09;
    if (root.lessOver) { ty = clamp(mx / (W / 2), -1, 1) * .3; tx = clamp(-my / 340, -1, 1) * .15; }
    if (reduce) { tx = -.03; ty = -.2; }
    var ez = reduce ? 1 : 1 - Math.exp(-dt * 3.2); tiltX += (tx - tiltX) * ez; tiltY += (ty - tiltY) * ez;
    var rattle = reduce ? 0 : warm * Math.sin(T * 31) * .0035;
    phone.style.transform = 'perspective(' + PERSP + 'px) rotateX(' + (tiltX + rattle) + 'rad) rotateY(' + tiltY + 'rad)';
    glass.style.transform = 'translate3d(' + (tiltY * 260) + 'px,' + (tiltX * 160) + 'px,0)';
    world = rot(tiltX + rattle, tiltY, 0);
    wall.style.opacity = 1 - ss(.02, .62, p); wall.style.visibility = p >= .62 ? 'hidden' : 'visible';
    if (p !== was || !frame.once) {
      rows.forEach(function (r, k) { var a = ss(.85 + k * .009, .92 + k * .009, p); r.style.opacity = a; if (!reduce) r.style.transform = a < 1 ? 'translate3d(0,' + (1 - a) * 14 + 'px,0)' : ''; });
      shade.style.transform = 'translateX(' + (112 * (1 - ss(0, 1, p))) + '%)'; arc.style.strokeDashoffset = 1 - p; $('clock').style.opacity = 1 - ss(.75, .85, p); frame.once = 1;
    }

    /* eclipse */
    var swell = ss(0, .5, p) - .12 * ss(.5, 1, p) + (done && !reduce ? Math.sin(T * .7) * .03 : 0), R = small ? 158 + 28 * swell : 212 + 86 * swell;
    if (!flat) {
      if (!lostB) {
        var b = P2.u; bg.viewport(0, 0, back.width, back.height); bg.uniform2f(b.uRes, cw, ch); bg.uniform2f(b.uCen, cx - tiltY * 60, cy + BY + tiltX * 60); bg.uniform1f(b.uDpr, dprB);
        bg.uniform1f(b.uR, R); bg.uniform1f(b.uP, p); bg.uniform1f(b.uK, small ? .5 : 1); bg.uniform1f(b.uT, T + 20); bg.uniform1f(b.uN, 1 - ss(0, .45, p)); bg.uniform1f(b.uFade, W + bleedX * 2 < document.documentElement.clientWidth - 2 ? 140 : 0);
        bg.drawArrays(bg.TRIANGLES, 0, 3);
      }
    } else back.style.cssText += ';left:' + (W / 2 - R) + 'px;top:' + (cy - R) + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px;opacity:' + (.6 + .4 * p);

    if (!lostF) draw(dt, warm);
    if (!seen) return;
    if (reduce && p === was && !act && !resetting) return;
    raf = requestAnimationFrame(frame);
  }
  var saidW = '';
  function setStatusHold(t) { if (saidW !== t || !status.textContent) { saidW = t; status.innerHTML = '<span style="position:absolute;opacity:0">' + t + '</span>'; } }

  function draw(dt, warm) {
    var sat = Math.max(.0, 1 - .62 * ss(0, .09, p) - .38 * ss(.09, .5, p));
    if (flat) { c2.setTransform(dprF, 0, 0, dprF, 0, 0); c2.clearRect(0, 0, cw, ch); c2.translate(cx, cy + BY); front.style.filter = sat < 1 ? 'saturate(' + sat + ')' : ''; }
    else {
      gl.viewport(0, 0, front.width, front.height); gl.depthMask(true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (p >= 1) return;
      var u = P1.u; gl.useProgram(P1.p); gl.uniform2f(u.uRes, cw, ch); gl.uniform2f(u.uCen, cx, cy + BY); setM(u.uW, world); gl.uniform1f(u.uTime, T); gl.uniform1f(u.uSat, sat); gl.uniform1f(u.uStill, reduce ? 1 : 0);
      gl.uniform1f(u.uMask, 1); gl.colorMask(false, false, false, false); quad(mesh.one, 1, rot(0, 0, 0), 0, 0, 0, PW, PH, {}); gl.colorMask(true, true, true, true); gl.uniform1f(u.uMask, 0); gl.depthMask(false);
    }
    if (p >= 1) return;

    /* loose tiles, far to near; the ones behind the phone surface first */
    order = spill.filter(function (s) { return !s.off; }).sort(function (a, b) { return a.Z - b.Z; });
    order.forEach(function (s) { if (s.Z < 0) loose(s, dt); });
    tiles.forEach(function (t, k) {
      var d = clamp((p - t.at) / .27, 0, 1); if (d >= 1) return;
      var hop = Math.max(0, Math.sin(NT * 1.3 + t.hop) - .8) * 5, near = root.lessOver && !held ? Math.max(0, 1 - Math.hypot(mx - t.x, my - t.y) / 90) : 0;
      t.nr = (t.nr || 0) + (near - (t.nr || 0)) * Math.min(1, dt * 10);
      var am = t.s > 80 ? .028 : .06, x = t.x + Math.sin(NT * t.f * .7 + t.ph) * .9, y = t.y + Math.cos(NT * t.f + t.ph) * .9, z = 4 + hop * 34 + t.nr * 42, sc = t.s * (1 + hop * .12 + t.nr * .16);
      var M = rot(0, 0, Math.sin(NT * t.f * 1.6 + t.ph) * am * (1 + t.nr)); cell(t.art);
      quad(mesh.tile, 1, M, x, y, z, sc * K, sc * K, { d: d, r: t.r, amp: 130 }); badge(t, M, x, y, z, sc, d, 0, dt);
    });
    /* banners */
    if (!reduce && p < .04 && !held && !resetting) { msgT += dt; if (msgT > 1.9) { msgT = 0; addMsg(); } }
    for (var k = live.length - 1; k >= 0; k--) {
      var b = live[k], gone = b.slot > 3, ty = slotY(Math.min(b.slot, 4)), tz = slotZ(b.slot);
      if (!reduce) { b.vy += ((ty - b.y) * 120 - b.vy * 13) * dt; b.y += b.vy * dt; b.vz += ((tz - b.z) * 90 - b.vz * 15) * dt; b.z += b.vz * dt; b.a = Math.min(1, b.a + dt * 5); }
      if (gone) { b.out += dt * 1.6; if (b.out >= 1) { live.splice(k, 1); continue; } }
      var bd = clamp((p - .03 - b.slot * .045) / .3, 0, 1); if (bd >= 1) continue;
      if (gone) bd = Math.max(bd, b.out);
      var S = small ? .292 : .335; uv[0] = b.m % 2 / 2; uv[1] = (3 + (b.m / 2 | 0)) / 8; uv[2] = .5; uv[3] = .125;
      quad(mesh.wide, 1, rot(0, 0, b.rz + Math.sin(NT * 2 + b.r) * .008), b.x * (small ? .5 : 1), b.y, b.z, 1024 * S, 256 * S, { d: bd, a: b.a, r: b.r, amp: 170 });
    }
    order.forEach(function (s) { if (s.Z >= 0) loose(s, dt); });
  }
  function loose(s, dt) {
    var d = clamp((p - s.at) / .3, 0, 1); if (d >= 1) return;
    if (!reduce) {
      if (root.lessOver && !held) { var ax = s.X + s.ox - mx, ay = s.Y + s.oy - my, l = Math.hypot(ax, ay) || 1; if (l < 150) { s.vx += ax / l * (150 - l) * 22 * dt; s.vy += ay / l * (150 - l) * 22 * dt; } }
      s.vx += (-s.ox * 26 - s.vx * 3.6) * dt; s.vy += (-s.oy * 26 - s.vy * 3.6) * dt; s.ox += s.vx * dt; s.oy += s.vy * dt;
    }
    var away = 1 + .22 * ss(0, .6, p) * (reduce ? 0 : 1), x = s.X * away + s.ox + Math.sin(NT * .8 + s.ph) * 9, y = s.Y * away + s.oy + Math.cos(NT * 1.05 + s.ph) * 13, z = s.Z + Math.sin(NT * .6 + s.ph) * 18;
    var M = rot(Math.sin(NT * .7 + s.ph) * .38, Math.cos(NT * .55 + s.ph * 2) * .55 - Math.sign(s.X) * .15, Math.sin(NT * .9 + s.ph * 3) * .28 + s.ox * .003);
    var blur = clamp((Math.abs(s.Z - 40) - 75) / 9, 0, 17), sz = s.S * K; cell(s.art);
    var th = s.art > 17 ? 6 : 7, body = 1 - ss(0, .12, d);
    if (body > 0 && blur < 6) for (var k = th; k > 0; k--) { var o = k * s.S * .016; quad(mesh.one, 1, M, x - M[2] * o, y - M[5] * o, z - M[8] * o, sz * .985, sz * .985, { a: body, dark: .42 + .04 * (th - k), blur: blur }); }
    quad(mesh.tile, 1, M, x, y, z, sz, sz, { d: d, r: s.r, blur: blur, amp: 190, a: s.Z < -100 ? .85 : 1 }); badge(s, M, x, y, z, s.S, d, blur, dt);
  }

  /* ---------- go ---------- */
  var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 46px Figtree'), document.fonts.load('500 46px Figtree')]) : Promise.resolve();
  Promise.race([fonts.catch(function () {}), new Promise(function (r) { setTimeout(r, 1200); })]).then(function () {
    setup(); ready = true; layout();
    if (window.ResizeObserver) new ResizeObserver(layout).observe(root); 
    addEventListener('resize', layout);
  });
  new IntersectionObserver(function (e) {
    seen = e[e.length - 1].isIntersecting; root.classList.toggle('less-live', seen); if (seen) { tick(); wake(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { rootMargin: '60px' }).observe(root);
  setInterval(function () { if (seen) tick(); }, 15000);
};
