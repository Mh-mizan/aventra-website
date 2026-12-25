/* QR Maker scene: the poster studio. Plain script, no dependencies except global `qrcode`. */
(function () {
  'use strict';

  var DEFAULT_LINK = 'https://aventralabsltd.com';
  var MAX_BYTES = 106;
  var SPECTRUM = ['#ff7a1a', '#ff3d77', '#c63dff', '#5b4bff', '#1fb2ff'];

  /* ---------- poster art (600 x 800). Fills come from the colourway through .qr-a ... .qr-g ---------- */

  function f(n) { return Math.round(n * 10) / 10; }

  function petals(cx, cy, n, r0, r1, w, cls, rot) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      s += '<path class="' + cls + '" transform="translate(' + cx + ' ' + cy + ') rotate(' + f((rot || 0) + i * 360 / n) + ')" d="M0 ' + (-r0) +
        'C' + (-w) + ' ' + f(-r0 - (r1 - r0) * .35) + ' ' + f(-w * .95) + ' ' + (-r1) + ' 0 ' + (-r1) +
        'C' + f(w * .95) + ' ' + (-r1) + ' ' + w + ' ' + f(-r0 - (r1 - r0) * .35) + ' 0 ' + (-r0) + 'Z"/>';
    }
    return s;
  }
  function disc(cx, cy, r, cls) { return '<circle class="' + cls + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>'; }
  function leaf(x, y, len, w, rot, cls, vein) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"><path class="' + cls + '" d="M0 0C' + (-w) + ' ' + f(-len * .3) + ' ' + f(-w * .8) + ' ' + f(-len * .75) + ' 0 ' + (-len) +
      'C' + f(w * .8) + ' ' + f(-len * .75) + ' ' + w + ' ' + f(-len * .3) + ' 0 0Z"/>' +
      (vein ? '<path class="' + vein + '" d="M0 -6V' + f(-len * .82) + '" stroke-width="3" fill="none"/>' : '') + '</g>';
  }
  function tulip(x, y, s, rot, c1, c2) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<path class="' + c2 + '" d="M-30 -84L-10 -40L0 -96L10 -40L30 -84C44 -40 36 0 0 0C-36 0 -44 -40 -30 -84Z"/>' +
      '<path class="' + c1 + '" d="M-46 -78C-10 -62 6 -30 0 0C-40 2 -54 -34 -46 -78ZM46 -78C10 -62 -6 -30 0 0C40 2 54 -34 46 -78Z"/></g>';
  }

  /* wavy type: horizontal slices of the same two words, each shifted a little */
  function tideType() {
    var s = '', y, h = 3, top = 34, bottom = 372, x;
    for (y = top; y < bottom; y += h) {
      var k = (y - top) / (bottom - top);
      x = Math.sin(k * 15) * 17 * (.25 + k);
      s += '<svg x="0" y="' + y + '" width="600" height="' + (h + 2.4) + '" viewBox="0 ' + y + ' 600 ' + (h + 2.4) + '" preserveAspectRatio="none">' +
        '<g class="qr-b" transform="translate(' + f(x) + ' 0)">' +
        '<text class="qr-t9" font-size="160" textLength="508" lengthAdjust="spacingAndGlyphs" transform="translate(46 197) scale(1 1.42)">LOW</text>' +
        '<text class="qr-t9" font-size="160" textLength="508" lengthAdjust="spacingAndGlyphs" transform="translate(46 372) scale(1 1.42)">TIDE</text></g></svg>';
    }
    return s;
  }
  function saleRows() {
    var y = 26, s = '';
    [178, 106, 56].forEach(function (h) {
      s += '<text class="qr-b qr-s8" font-size="100" textLength="548" lengthAdjust="spacingAndGlyphs" transform="translate(26 ' + (y + h) + ') scale(1 ' + f(h / 70) + ')">SALE</text>';
      y += h + 11;
    });
    return s;
  }
  function burst(cx, cy, r, n, cls) {
    var d = '', i, a, q;
    for (i = 0; i < n * 2; i++) { a = i * Math.PI / n; q = i % 2 ? r * .84 : r; d += (i ? 'L' : 'M') + f(cx + Math.sin(a) * q) + ' ' + f(cy - Math.cos(a) * q); }
    return '<path class="' + cls + '" d="' + d + 'Z"/>';
  }

  var ART = {
    cafe: function () {
      return '<rect class="qr-a" width="600" height="800"/>' + disc(424, 264, 168, 'qr-c') +
        '<text class="qr-b qr-t7" x="40" y="60" font-size="25">Pilot Light Coffee</text>' +
        '<text class="qr-b qr-t7" x="560" y="60" font-size="25" text-anchor="end">Open from 7</text>' +
        '<rect class="qr-e" y="716" width="600" height="84"/>' +
        /* steam that writes the word */
        '<path class="qr-sb" stroke-width="29" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M150 388C150 350 56 356 56 300V170C56 116 120 116 120 170V268M120 178C120 116 184 116 184 170V236C184 276 208 286 232 268C280 240 318 208 312 164C306 120 240 126 232 190C224 264 286 306 326 258C344 238 350 220 350 196V136M350 136V268M350 182C350 116 414 116 414 172V268M474 136V222C474 286 546 286 546 222V136M546 222V268"/>' +
        '<path class="qr-sd" stroke-width="40" fill="none" d="M430 466C566 440 572 648 424 656"/>' +
        '<path class="qr-shade" d="M40 748H470L520 768H90Z"/>' +
        '<path class="qr-d" d="M62 386H450V676Q450 756 370 756H142Q62 756 62 676Z"/>' +
        '<ellipse class="qr-d" cx="256" cy="386" rx="194" ry="25"/><ellipse class="qr-shade" cx="256" cy="386" rx="194" ry="25"/><ellipse class="qr-f" cx="256" cy="389" rx="178" ry="17"/>' +
        '<path class="qr-sb" stroke-width="22" stroke-linecap="round" fill="none" d="M150 388C150 372 134 364 114 354"/>' +
        disc(540, 716, 40, 'qr-c') + '<g class="qr-f"><circle cx="526" cy="700" r="6"/><circle cx="550" cy="694" r="5"/><circle cx="556" cy="718" r="7"/><circle cx="530" cy="728" r="6"/><circle cx="512" cy="716" r="4"/><circle cx="548" cy="742" r="5"/></g>' +
        '<text class="qr-g qr-t7" x="300" y="786" font-size="22" text-anchor="middle">Scan for today\u2019s coffee and cake</text>';
    },
    gig: function () {
      var g = '', r; for (r = 66; r < 172; r += 9) g += '<circle cx="404" cy="572" r="' + r + '"/>';
      return '<rect class="qr-a" width="600" height="800"/>' + disc(330, 214, 205, 'qr-e') + tideType() +
        disc(404, 572, 177, 'qr-c') + '<g class="qr-groove">' + g + '</g>' +
        '<path class="qr-glint" d="M404 572L560 488A177 177 0 0 1 577 534ZM404 572L548 675A177 177 0 0 0 571 630Z"/>' +
        disc(404, 572, 56, 'qr-e') +
        '<path class="qr-shade" d="M414 394L434 408V764L414 754Z"/><rect class="qr-d" x="42" y="390" width="372" height="366"/>' +
        '<text class="qr-f qr-t7" x="42" y="786" font-size="23">Friday, doors at 8</text>' +
        '<text class="qr-f qr-t7" x="558" y="786" font-size="23" text-anchor="end">Live at the Boathouse</text>';
    },
    bloom: function () {
      return '<rect class="qr-a" width="600" height="800"/>' +
        leaf(290, 420, 300, 60, -62, 'qr-f', 'qr-sa') + leaf(310, 420, 300, 60, 62, 'qr-f', 'qr-sa') +
        leaf(280, 420, 400, 52, -34, 'qr-g', 'qr-sa') + leaf(320, 420, 410, 52, 33, 'qr-g', 'qr-sa') +
        leaf(260, 420, 230, 46, -84, 'qr-g', 'qr-sa') + leaf(340, 420, 230, 46, 84, 'qr-g', 'qr-sa') +
        tulip(192, 112, 1.12, -14, 'qr-c', 'qr-e') + tulip(414, 108, 1.12, 15, 'qr-c', 'qr-e') +
        petals(84, 126, 9, 12, 88, 26, 'qr-d', 8) + disc(84, 126, 24, 'qr-e') +
        petals(520, 122, 9, 12, 92, 27, 'qr-d', 0) + disc(520, 122, 25, 'qr-e') +
        petals(78, 306, 6, 4, 86, 46, 'qr-e', 14) + disc(78, 306, 26, 'qr-c') + disc(78, 306, 11, 'qr-a') +
        petals(524, 304, 6, 4, 88, 47, 'qr-e', -10) + disc(524, 304, 27, 'qr-c') + disc(524, 304, 11, 'qr-a') +
        petals(300, 232, 13, 60, 182, 34, 'qr-b', 0) + petals(300, 232, 13, 50, 142, 25, 'qr-c', 13.8) + disc(300, 232, 88, 'qr-e') +
        '<text class="qr-ink qr-s8" x="300" y="226" font-size="38" text-anchor="middle" letter-spacing="-1.5">Fresh</text>' +
        '<text class="qr-ink qr-s8" x="300" y="260" font-size="38" text-anchor="middle" letter-spacing="-1.5">today</text>' +
        '<path class="qr-d" d="M118 414H482V722Q482 758 446 758H154Q118 758 118 722Z"/><rect class="qr-c" x="100" y="396" width="400" height="24" rx="12"/>' +
        '<text class="qr-cap qr-t7" x="300" y="786" font-size="22" text-anchor="middle">Fern & Fable, flowers by the bunch</text>'.replace('&', '&amp;');
    },
    wifi: function () {
      return '<rect class="qr-a" width="600" height="800"/>' +
        '<text class="qr-b qr-t9" x="300" y="112" font-size="100" text-anchor="middle" textLength="520" lengthAdjust="spacingAndGlyphs">Stay a while</text>' +
        disc(300, 412, 268, 'qr-c') + disc(300, 412, 222, 'qr-a') + disc(300, 412, 184, 'qr-e') + disc(300, 412, 138, 'qr-a') +
        '<rect class="qr-f" y="412" width="600" height="388"/>' +
        '<path class="qr-shade" d="M472 402L540 470V800H200L130 746H472Z"/>' +
        '<rect class="qr-d" x="126" y="400" width="348" height="348" rx="16"/>' +
        /* the cat */
        '<path class="qr-sb" stroke-width="22" stroke-linecap="round" fill="none" d="M430 386C486 372 506 404 500 452C496 486 512 504 532 494"/>' +
        '<path class="qr-b" d="M182 402C176 340 246 314 322 318C404 318 452 350 450 402Z"/>' +
        '<path class="qr-b" d="M150 352L154 288L188 312Q206 306 224 312L258 288L262 352C262 392 236 406 206 406C176 406 150 392 150 352Z"/>' +
        '<path class="qr-sd" stroke-width="4.5" stroke-linecap="round" fill="none" d="M172 352Q182 362 192 352M220 352Q230 362 240 352M206 366V371M206 371Q200 379 193 375M206 371Q212 379 219 375"/>' +
        '<path class="qr-e" d="M200 361H212L206 368Z"/>' +
        '<path class="qr-sa" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45" d="M330 330V352M352 332V356M374 337V360"/>' +
        '<text class="qr-g qr-t8" x="300" y="784" font-size="23" text-anchor="middle">Guest Wi-Fi at The Corner Room</text>';
    },
    sale: function () {
      return '<rect class="qr-a" width="600" height="800"/>' + saleRows() +
        '<path class="qr-sd2" stroke-width="13" fill="none" d="M222 430V352C222 272 366 272 366 352V430"/>' +
        '<path class="qr-c" d="M474 402L516 428V734L474 764Z"/><path class="qr-shade" d="M474 402L516 428V734L474 764Z"/><path class="qr-shade" d="M474 402L494 560L474 764Z"/>' +
        '<rect class="qr-c" x="110" y="402" width="364" height="362"/>' +
        burst(506, 372, 82, 16, 'qr-e') +
        '<g transform="rotate(-9 506 372)"><text class="qr-f qr-s8" x="506" y="367" font-size="36" text-anchor="middle" letter-spacing="-1">Half</text><text class="qr-f qr-s8" x="506" y="400" font-size="36" text-anchor="middle" letter-spacing="-1">price</text></g>' +
        '<text class="qr-b qr-s8" font-size="31" letter-spacing="-.5" transform="translate(80 762) rotate(-90)">Fold &amp; Thread</text>' +
        '<text class="qr-b qr-t7" font-size="23" transform="translate(562 762) rotate(-90)">Saturday and Sunday</text>';
    },
    show: function () {
      return '<rect class="qr-a" width="600" height="800"/>' +
        '<rect class="qr-f" y="712" width="600" height="88"/>' +
        '<text class="qr-b qr-s6" x="34" y="132" font-size="122" letter-spacing="-7">Quiet</text>' +
        '<text class="qr-b qr-s6" x="34" y="250" font-size="122" letter-spacing="-7">Shapes</text>' +
        '<text class="qr-b qr-t7" x="42" y="302" font-size="21">New work by Ines Vale</text>' +
        /* a hanging mobile */
        '<g class="qr-sb" stroke-width="3" fill="none"><path d="M478 0V52M412 66Q478 34 548 62M412 66V84M548 62V150M508 302Q548 272 584 298M548 150V284M508 302V326M584 298V312"/></g>' +
        disc(412, 104, 21, 'qr-c') + '<path class="qr-e" d="M518 178A30 30 0 0 1 578 178Z"/>' + '<path class="qr-c" d="M484 326H532A24 24 0 0 1 484 326Z"/>' + disc(580, 326, 14, 'qr-g') +
        /* frame */
        '<path class="qr-shade" d="M50 342H424L440 704H66Z"/><rect class="qr-b" x="42" y="326" width="372" height="372"/><rect class="qr-d" x="52" y="336" width="352" height="352"/>' +
        /* the visitor */
        '<path class="qr-shade" d="M470 762L600 744V764L520 772Z"/>' +
        '<path class="qr-b" d="M480 640H506L504 758H478ZM514 640H540L544 758H518Z"/><path class="qr-g" d="M474 754H506V768H468Q468 758 474 754ZM516 754H546Q554 758 554 768H516Z"/>' +
        '<path class="qr-c" d="M488 478Q510 468 532 478Q552 486 556 520L574 682Q510 704 446 682L464 520Q468 486 488 478Z"/>' +
        '<path class="qr-sb" opacity=".22" stroke-width="3" fill="none" stroke-linecap="round" d="M510 560V688M476 530Q480 580 470 622M544 530Q540 580 550 622"/>' +
        '<path class="qr-e" d="M484 470Q510 456 536 470L540 492Q510 504 480 492Z"/>' +
        '<path class="qr-b" d="M480 440C478 404 494 390 510 390C526 390 542 404 540 440C540 466 528 476 510 476C492 476 480 466 480 440Z"/>' + disc(510, 384, 17, 'qr-b') +
        '<text class="qr-g qr-t7" x="42" y="768" font-size="21">Vale Street Rooms</text><text class="qr-g qr-t7" x="42" y="768" font-size="21" dx="0" transform="translate(372 0)" text-anchor="end">3 to 28 March</text>';
    }
  };

  /* c: a..g art colours, k: code [modules, eye ring, eye centre], l: room light */
  var POSTERS = [
    { key: 'cafe', name: 'Cafe menu', box: [84, 409, 344], panel: 3, dot: 1, eye: 1, ways: [
      { n: 'Butter', c: ['#ffc42e', '#3b120c', '#ff5a36', '#fff9ec', '#e23f22', '#54200f', '#fff4dc'], k: ['#3b120c', '#3b120c', '#d5341a'], l: ['#ff9d1f', '#ff4a2e'] },
      { n: 'Rose', c: ['#ffb5cb', '#5a0f2c', '#ff4f6d', '#fff6f2', '#a3163f', '#5a0f2c', '#ffe3ea'], k: ['#5a0f2c', '#5a0f2c', '#c31f4d'], l: ['#ff6f9f', '#ff3d5e'] },
      { n: 'Mint', c: ['#8fe3c0', '#0b3b34', '#ffd24a', '#fbfff4', '#0f6a58', '#4a2412', '#e9fff4'], k: ['#0b3b34', '#0b3b34', '#0f7a5f'], l: ['#36dca6', '#ffd24a'] },
      { n: 'Night', c: ['#2d1b69', '#ffd9a0', '#ff6b4a', '#fff4e2', '#1a0e45', '#54200f', '#ffd9a0'], k: ['#2a1660', '#2a1660', '#b8331a'], l: ['#6a45ff', '#ff6b4a'] }] },
    { key: 'gig', name: 'Gig night', box: [49, 394, 358], panel: 3, dot: 2, eye: 2, ways: [
      { n: 'Electric', c: ['#2a14d8', '#ffd6ec', '#ff3f8e', '#ffeaf4', '#ff3f8e', '#ffd6ec', '#fff'], rec: '#0d0730', k: ['#1c0d8c', '#1c0d8c', '#d01565'], l: ['#4a35ff', '#ff3f8e'] },
      { n: 'Ember', c: ['#1a0b12', '#ffb03a', '#120509', '#fff1dc', '#ee3a1c', '#ffd9a6', '#fff'], rec: '#3d1018', k: ['#2a0a10', '#2a0a10', '#c92a10'], l: ['#ff4a22', '#ffb03a'] },
      { n: 'Acid', c: ['#c8f53c', '#10240f', '#ff6ad5', '#fbffe9', '#ff7bd8', '#10240f', '#fff'], rec: '#10240f', k: ['#10240f', '#10240f', '#b3158a'], l: ['#c8f53c', '#ff6ad5'] },
      { n: 'Sea', c: ['#06485c', '#ff8a5c', '#06485c', '#eafcff', '#0fb5b8', '#d6fbff', '#fff'], rec: '#03222e', k: ['#053a4c', '#053a4c', '#0a7480'], l: ['#0fb5b8', '#ff8a5c'] }] },
    { key: 'bloom', name: 'Flower shop', box: [129, 417, 342], panel: 3, dot: 3, eye: 3, ways: [
      { n: 'Garden', c: ['#0c4a37', '#ff8fbd', '#f2356f', '#ffeef0', '#ffc93c', '#1c7a53', '#4fae6c'], k: ['#0c4a37', '#0c4a37', '#c81f56'], l: ['#ff5f9c', '#25b57c'] },
      { n: 'Lilac', c: ['#3a1a78', '#c3a2ff', '#ff6f91', '#f7f0ff', '#ffd45e', '#5f39b5', '#8f6be8'], k: ['#3a1a78', '#3a1a78', '#b3215f'], l: ['#a070ff', '#ff6f91'] },
      { n: 'Peach', c: ['#ffcdb2', '#ff7043', '#d62f5b', '#fffaf3', '#ffb01f', '#4f8f5b', '#2f6d4a'], ink: '#6b1230', k: ['#6b1230', '#6b1230', '#c2280f'], l: ['#ff8b5e', '#ff4f7d'] },
      { n: 'Blue', c: ['#1239a6', '#ffffff', '#ff5b3a', '#eef5ff', '#ffd23d', '#2f62e0', '#6fa4ff'], k: ['#1239a6', '#1239a6', '#cf3315'], l: ['#3d78ff', '#ffb23d'] }] },
    { key: 'wifi', name: 'Wi-Fi card', box: [130, 404, 340], panel: 3, dot: 1, eye: 2, ways: [
      { n: 'Sky', c: ['#a9dcff', '#14204f', '#ff5a3c', '#ffffff', '#ffc531', '#2b62f0', '#ffffff'], k: ['#14204f', '#14204f', '#d43c1f'], l: ['#4fb0ff', '#ff6a4a'] },
      { n: 'Sunset', c: ['#ffd98a', '#4a1033', '#f2384f', '#fffaf2', '#ff8a2b', '#8c1d52', '#ffe9c9'], k: ['#4a1033', '#4a1033', '#bf2140'], l: ['#ff8a2b', '#f2389a'] },
      { n: 'Meadow', c: ['#d9f2a0', '#153a2a', '#1fa05f', '#fdfff5', '#ffb52e', '#17624a', '#f1ffd6'], k: ['#153a2a', '#153a2a', '#12734a'], l: ['#8fe04a', '#1fc07f'] },
      { n: 'Midnight', c: ['#1b1440', '#f6c7ff', '#8b5cff', '#fbf6ff', '#ff6fb0', '#36248a', '#f3e6ff'], k: ['#241a5c', '#241a5c', '#a3237a'], l: ['#8b5cff', '#ff6fb0'] }] },
    { key: 'sale', name: 'Big sale', box: [115, 406, 354], panel: 2, dot: 0, eye: 0, ways: [
      { n: 'Hot', c: ['#ff2f6d', '#ffe94d', '#fff8f0', '#2b0716', '#2b0716', '#ffe94d', '#fff'], k: ['#2b0716', '#2b0716', '#d0124a'], l: ['#ff2f6d', '#ffb52e'] },
      { n: 'Cobalt', c: ['#1f45ff', '#ff9ecb', '#fff6fb', '#0a1450', '#ffe14a', '#0a1450', '#fff'], k: ['#0f1f8a', '#0f1f8a', '#0f1f8a'], l: ['#3d62ff', '#ff7ebc'] },
      { n: 'Citrus', c: ['#ff7a00', '#fff0c2', '#fffdf5', '#3a1200', '#c4f000', '#2a1600', '#fff'], k: ['#3a1200', '#3a1200', '#b83a00'], l: ['#ff8a1f', '#d6ff3a'] },
      { n: 'Ink', c: ['#131313', '#ff4b2b', '#f8f4ea', '#f8f4ea', '#ffd42a', '#131313', '#fff'], k: ['#131313', '#131313', '#cc2f12'], l: ['#ff4b2b', '#ff9a3d'] }] },
    { key: 'show', name: 'Gallery show', box: [54, 338, 348], panel: 3, dot: 0, eye: 1, ways: [
      { n: 'Lavender', c: ['#cbbcff', '#1d1238', '#ff5130', '#ffffff', '#ffc62e', '#6a45e0', '#ffffff'], k: ['#1d1238', '#1d1238', '#d63a1a'], l: ['#a58bff', '#ff6a4a'] },
      { n: 'Clay', c: ['#ff8d6b', '#33101c', '#7a1f3d', '#fffaf5', '#ffd97a', '#b83a2c', '#ffffff'], k: ['#33101c', '#33101c', '#9c2338'], l: ['#ff7a54', '#ff4f7d'] },
      { n: 'Pool', c: ['#8ee6e6', '#062f4a', '#ff6fa0', '#ffffff', '#ffd23d', '#0b6f9c', '#ffffff'], k: ['#062f4a', '#062f4a', '#0a6288'], l: ['#2fd0dc', '#ff7fae'] },
      { n: 'Snow', c: ['#f1f1f5', '#101014', '#2d4dff', '#ffffff', '#ff4b2b', '#c9cad6', '#101014'], k: ['#101014', '#101014', '#2038d6'], l: ['#c8d0ff', '#5b78ff'] }] }
  ];
  POSTERS[0].ways[3].light = 1;

  var DOTS = ['Square', 'Rounded', 'Round dots', 'Petal'];
  var EYES = ['Square', 'Soft', 'Circle', 'Leaf'];
  /* pairs that look right together, used by Surprise me */
  var MIX = [[0, 0], [0, 1], [0, 3], [1, 1], [1, 2], [1, 3], [2, 2], [2, 1], [2, 3], [3, 3], [3, 2], [3, 1]];

  /* ---------- code drawing ---------- */

  function rr(ctx, x, y, w, h, a, b, c, d) { // corner radii tl tr br bl
    ctx.moveTo(x + a, y); ctx.lineTo(x + w - b, y); if (b) ctx.arcTo(x + w, y, x + w, y + b, b);
    ctx.lineTo(x + w, y + h - c); if (c) ctx.arcTo(x + w, y + h, x + w - c, y + h, c);
    ctx.lineTo(x + d, y + h); if (d) ctx.arcTo(x, y + h, x, y + h - d, d);
    ctx.lineTo(x, y + a); if (a) ctx.arcTo(x, y, x + a, y, a);
    ctx.closePath();
  }
  function modulePath(ctx, shape, cx, cy, s, nb, odd) {
    var h = s / 2, r = h;
    if (shape === 2) { r = s * .49; ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, 7); }
    else if (shape === 3) { h = s * .48; if (odd) rr(ctx, cx - h, cy - h, h * 2, h * 2, h, 0, h, 0); else rr(ctx, cx - h, cy - h, h * 2, h * 2, 0, h, 0, h); }
    else if (shape === 1) rr(ctx, cx - h, cy - h, s, s, nb & 3 ? 0 : r, nb & 6 ? 0 : r, nb & 12 ? 0 : r, nb & 9 ? 0 : r);
    else ctx.rect(cx - h, cy - h, s, s);
  }
  function eyeBox(ctx, shape, cx, cy, half, u, which, lvl) {
    var s = half * 2, r = [0, [1.5, .85, .7][lvl] * u, half, 0][shape], q = [2.9, 2, 1.25][lvl] * u, t = .45 * u;
    if (shape === 3) { // leaf: the pointed corners face the middle and the outside of the code
      if (which === 0) rr(ctx, cx - half, cy - half, s, s, t, q, t, q); else rr(ctx, cx - half, cy - half, s, s, q, t, q, t);
    } else rr(ctx, cx - half, cy - half, s, s, r, r, r, r);
  }
  function drawEye(ctx, st, which, x, y, u, k) {
    ctx.fillStyle = st.k[1]; ctx.beginPath();
    eyeBox(ctx, st.eye, x, y, 3.5 * u * k, u * k, which, 0); eyeBox(ctx, st.eye, x, y, 2.5 * u * k, u * k, which, 1); ctx.fill('evenodd');
    ctx.fillStyle = st.k[2]; ctx.beginPath(); eyeBox(ctx, st.eye, x, y, 1.5 * u * k, u * k, which, 2); ctx.fill();
  }
  function inEye(r, c, n) { return (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7); }

  function encode(text) {
    var keep = qrcode.stringToBytes, q;
    qrcode.stringToBytes = utf8;
    try { q = qrcode(0, 'M'); q.addData(text); q.make(); } finally { qrcode.stringToBytes = keep; }
    var n = q.getModuleCount(), m = [], r, c, i;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (!inEye(r, c, n) && q.isDark(r, c)) {
      i = (r && q.isDark(r - 1, c) && !inEye(r - 1, c, n) ? 2 : 0) | (c < n - 1 && q.isDark(r, c + 1) && !inEye(r, c + 1, n) ? 4 : 0) |
        (r < n - 1 && q.isDark(r + 1, c) && !inEye(r + 1, c, n) ? 8 : 0) | (c && q.isDark(r, c - 1) && !inEye(r, c - 1, n) ? 1 : 0);
      m.push([r, c, i]);
    }
    return { n: n, m: m, text: text };
  }
  function utf8(s) { return Array.prototype.slice.call(new TextEncoder().encode(s)); }

  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function Code(canvas) { this.cv = canvas; this.ctx = canvas.getContext('2d'); this.now = null; this.old = null; this.scan = -1; this.px = 0; }
  Code.prototype.size = function (css) {
    this.css = css || this.css; if (!this.css || !this.now) return;
    /* whole pixels per module for the code at rest */
    var k = this.now.q.n + 8, px = Math.max(3, Math.ceil(this.css * Math.min(window.devicePixelRatio || 1, 3) / k)) * k;
    if (px === this.px) return;
    this.px = this.cv.width = this.cv.height = px; this.dirty = true;
  };
  Code.prototype.set = function (st, from, still) { // from: [x,y] 0..1 or 'eyes'
    if (still || !this.now) { this.old = null; }
    else { this.old = this.now; this.from = from || [.5, .5]; this.t0 = performance.now(); }
    this.now = st; this.dirty = true; this.size();
  };
  Code.prototype.geo = function (n) { var u = this.px / (n + 8); return { u: u, o: u * 4 }; };
  Code.prototype.lag = function (x, y) {
    var d, a = this.from;
    if (a === 'eyes') d = Math.min(Math.hypot(x - .1, y - .1), Math.hypot(x - .9, y - .1), Math.hypot(x - .1, y - .9)) * 1.25;
    else d = Math.hypot(x - a[0], y - a[1]);
    return d * 560;
  };
  Code.prototype.rest = function (st, ctx) {
    var g = this.geo(st.q.n), i, m, n = st.q.n;
    ctx.fillStyle = st.k[0]; ctx.beginPath();
    for (i = 0; i < st.q.m.length; i++) { m = st.q.m[i]; modulePath(ctx, st.dot, g.o + (m[1] + .5) * g.u, g.o + (m[0] + .5) * g.u, g.u, m[2], (m[0] + m[1]) & 1); }
    ctx.fill();
    drawEye(ctx, st, 0, g.o + 3.5 * g.u, g.o + 3.5 * g.u, g.u, 1); drawEye(ctx, st, 1, g.o + (n - 3.5) * g.u, g.o + 3.5 * g.u, g.u, 1); drawEye(ctx, st, 2, g.o + 3.5 * g.u, g.o + (n - 3.5) * g.u, g.u, 1);
  };
  Code.prototype.wave = function (st, second, t, ctx, DUR) {
    var g = this.geo(st.q.n), n = st.q.n, i, m, x, y, p, s, up, self = this, col, moving = [];
    ctx.fillStyle = st.k[0]; ctx.beginPath();
    for (i = 0; i < st.q.m.length; i++) {
      m = st.q.m[i]; x = g.o + (m[1] + .5) * g.u; y = g.o + (m[0] + .5) * g.u;
      p = clamp((t - this.lag(x / this.px, y / this.px)) / DUR, 0, 1);
      if (second ? p <= .5 : p >= .5) continue;
      if (p === 0 || p === 1) modulePath(ctx, st.dot, x, y, g.u, m[2], (m[0] + m[1]) & 1);
      else moving.push([m, x, y, p]);
    }
    ctx.fill();
    for (i = 0; i < moving.length; i++) {
      m = moving[i][0]; p = ease(moving[i][3]); up = Math.sin(p * Math.PI); s = Math.abs(Math.cos(p * Math.PI));
      ctx.save(); ctx.translate(moving[i][1], moving[i][2]);
      ctx.fillStyle = 'rgba(20,5,40,.16)'; ctx.beginPath(); ctx.rect(-g.u * .4 * s + up * g.u * .35, -g.u * .4 + up * g.u * .75, g.u * .8 * s, g.u * .8); ctx.fill();
      ctx.translate(0, -up * g.u * .7); ctx.scale(Math.max(.05, s) * (1 + up * .4), 1 + up * .4);
      col = SPECTRUM[Math.floor((m[0] + m[1]) / (2 * n) * 5) % 5];
      ctx.fillStyle = up > .45 ? col : st.k[0]; ctx.beginPath(); modulePath(ctx, st.dot, 0, 0, g.u, 0, (m[0] + m[1]) & 1); ctx.fill(); ctx.restore();
    }
    [[3.5, 3.5], [n - 3.5, 3.5], [3.5, n - 3.5]].forEach(function (e, w) {
      x = g.o + e[0] * g.u; y = g.o + e[1] * g.u; p = clamp((t - self.lag(x / self.px, y / self.px)) / (DUR * 1.25), 0, 1);
      if (second ? p <= .5 : p >= .5) return;
      if (p === 0 || p === 1) return drawEye(ctx, st, w, x, y, g.u, 1);
      p = ease(p); up = Math.sin(p * Math.PI);
      ctx.save(); ctx.translate(x, y); ctx.rotate((second ? p - 1 : p) * Math.PI / 2); ctx.scale(Math.max(.05, Math.abs(Math.cos(p * Math.PI))) * (1 + up * .12), 1 + up * .12);
      drawEye(ctx, st, w, 0, 0, g.u, 1); ctx.restore();
    });
  };
  Code.prototype.draw = function (time) {
    if (!this.px || !this.now) return;
    if (!this.old && this.scan < 0 && !this.dirty) return;
    var ctx = this.ctx, DUR = 400, t;
    ctx.clearRect(0, 0, this.px, this.px); this.dirty = false;
    if (this.old) {
      t = time - this.t0;
      if (t > 560 * 1.45 + DUR * 1.25) { this.old = null; this.rest(this.now, ctx); }
      else { this.wave(this.old, false, t, ctx, DUR); this.wave(this.now, true, t, ctx, DUR); }
    } else this.rest(this.now, ctx);
    if (this.scan >= 0) { // the beam lights up each module it passes
      var st = this.now, g = this.geo(st.q.n), i, m, d, self = this;
      st.q.m.forEach(function (m) {
        d = self.scan - (g.o + (m[0] + .5) * g.u) / self.px;
        if (d < 0 || d > .3) return;
        ctx.globalAlpha = 1 - d / .3; ctx.fillStyle = SPECTRUM[Math.min(4, Math.floor(m[1] / st.q.n * 5))]; ctx.beginPath();
        modulePath(ctx, st.dot, g.o + (m[1] + .5) * g.u, g.o + (m[0] + .5) * g.u, g.u * 1.06, m[2], (m[0] + m[1]) & 1); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
  };

  /* ---------- small pieces of markup ---------- */

  function grain() {
    var c = document.createElement('canvas'), x, d, i, v; c.width = c.height = 128; x = c.getContext('2d'); d = x.createImageData(128, 128);
    for (i = 0; i < d.data.length; i += 4) { v = Math.random() < .5 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.random() * 26; }
    x.putImageData(d, 0, 0); return 'url(' + c.toDataURL() + ')';
  }
  var CLIP = '<svg viewBox="0 0 40 46" aria-hidden="true"><path d="M13 16V8a7 7 0 0 1 14 0v8" fill="none" stroke="#c9c7d3" stroke-width="2.6"/><path d="M8 15H32L38 41Q38 45 34 45H6Q2 45 2 41Z" fill="#17161f"/><path d="M8 15H32L33.200 20H6.800Z" fill="#4a4858"/><path d="M3 38H37V41Q37 44 34 44H6Q3 44 3 41Z" fill="#2c2a37"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.500 5L8 12l6.500 7" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function wayChip(p, w) {
    var c = w.c;
    return '<svg viewBox="0 0 48 48" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="48" height="48" fill="' + c[0] + '"/><circle cx="33" cy="16" r="13" fill="' + (p.key === 'gig' ? c[4] : p.key === 'sale' ? c[1] : c[2]) + '"/><rect x="8" y="22" width="22" height="26" rx="2" fill="' + (p.key === 'sale' ? c[2] : c[3]) + '"/><rect x="13" y="28" width="12" height="12" rx="2" fill="' + w.k[0] + '"/></svg>';
  }

  /* ---------- scene ---------- */

  (window.Scenes = window.Scenes || {}).qr = function (el) {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    var N = POSTERS.length, link = DEFAULT_LINK, matrix = encode(link), active = 0;
    var state = POSTERS.map(function (p) { return { way: 0, dot: p.dot, eye: p.eye }; });

    var root = document.createElement('div'); root.className = 'qr-root';
    root.innerHTML =
      '<div class="qr-stage">' +
        '<div class="qr-clipbox" aria-hidden="true"><div class="qr-light"><i class="qr-l1"></i><i class="qr-l2"></i><i class="qr-l3"></i><i class="qr-l4"></i></div></div>' +
        '<div class="qr-room">' + POSTERS.map(function (p) {
          var b = p.box;
          return '<div class="qr-hang" aria-hidden="true"><div class="qr-shadow"></div><div class="qr-wires"></div><div class="qr-poster"><svg class="qr-art" viewBox="0 0 600 800">' + ART[p.key]() + '</svg>' +
            '<canvas class="qr-code" style="left:' + b[0] / 6 + '%;top:' + b[1] / 8 + '%;width:' + b[2] / 6 + '%;height:' + b[2] / 8 + '%"></canvas>' +
            '<div class="qr-paper"></div><div class="qr-sheen"></div><div class="qr-dim"></div>' +
            '<div class="qr-find" style="left:' + b[0] / 6 + '%;top:' + b[1] / 8 + '%;width:' + b[2] / 6 + '%;height:' + b[2] / 8 + '%"><i></i><i></i><i></i><i></i></div>' +
            '<div class="qr-ray"></div></div><div class="qr-clip qr-clip1">' + CLIP + '</div><div class="qr-clip qr-clip2">' + CLIP + '</div></div>';
        }).join('') + '</div>' +
        '<div class="qr-banner" role="status"></div>' +
        '<div class="qr-nav"><button type="button" class="qr-go" aria-label="Previous poster">' + ARROW + '</button><span class="qr-name" aria-live="polite"></span><button type="button" class="qr-go qr-next" aria-label="Next poster">' + ARROW + '</button></div>' +
      '</div>' +
      '<div class="qr-dock">' +
        '<label class="qr-field"><span class="qr-lab">Your link</span><input class="qr-input" type="text" inputmode="url" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="yourshop.com" maxlength="600"></label>' +
        '<div class="qr-tabs" role="group" aria-label="What to change"><button type="button" aria-pressed="true">Dots</button><button type="button" aria-pressed="false">Eyes</button><button type="button" aria-pressed="false">Colors</button></div>' +
        '<div class="qr-set qr-on" data-set="dot"><span class="qr-lab">Dots</span><div class="qr-opts" role="radiogroup" aria-label="Dot shape"></div></div>' +
        '<div class="qr-set" data-set="eye"><span class="qr-lab">Eyes</span><div class="qr-opts" role="radiogroup" aria-label="Eye shape"></div></div>' +
        '<div class="qr-set" data-set="way"><span class="qr-lab">Colors</span><div class="qr-opts qr-ways" role="radiogroup" aria-label="Poster colours"></div></div>' +
        '<div class="qr-acts"><button type="button" class="qr-mix">Surprise me</button><button type="button" class="qr-scan">Scan it</button></div>' +
        '<p class="qr-note" role="status"></p>' +
      '</div>';
    el.textContent = ''; el.appendChild(root);

    function $(s) { return root.querySelector(s); }
    function $$(s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
    var stage = $('.qr-stage'), hangs = $$('.qr-hang'), lights = $('.qr-light'), input = $('.qr-input'), note = $('.qr-note'), banner = $('.qr-banner'), nameEl = $('.qr-name');
    var NOTE = 'This code works. Point your camera at it.';
    var parts = hangs.map(function (h) {
      return { el: h, poster: h.querySelector('.qr-poster'), shadow: h.querySelector('.qr-shadow'), sheen: h.querySelector('.qr-sheen'), dim: h.querySelector('.qr-dim'), ray: h.querySelector('.qr-ray'), find: h.querySelector('.qr-find'), code: new Code(h.querySelector('.qr-code')) };
    });
    var tex = grain(); $$('.qr-paper').forEach(function (p) { p.style.setProperty('--qr-grain', tex); });
    input.value = link; note.textContent = NOTE;

    function styleOf(i) { var s = state[i]; return { q: matrix, dot: s.dot, eye: s.eye, k: POSTERS[i].ways[s.way].k }; }
    function paint(i) {
      var w = POSTERS[i].ways[state[i].way], st = parts[i].poster.style;
      'abcdefg'.split('').forEach(function (k, j) { st.setProperty('--qr-' + k, w.c[j]); });
      st.setProperty('--qr-ink', w.ink || w.c[0]); st.setProperty('--qr-cap', w.ink || w.c[3]);
      if (w.rec) st.setProperty('--qr-c', w.rec);
    }
    function glow() {
      var l = POSTERS[active].ways[state[active].way].l; lights.style.setProperty('--qr-x', l[0]); lights.style.setProperty('--qr-y', l[1]);
    }
    function refresh(i, from, now) { parts[i].code.set(styleOf(i), from, now || still.matches); kick(); }

    /* options */
    function opts(kind, list, draw) {
      var box = $('[data-set=' + kind + '] .qr-opts');
      box.textContent = '';
      list.forEach(function (name, i) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'qr-opt'; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', name); b.title = name;
        draw(b, i); b.addEventListener('click', function () { touched(); choose(kind, i); });
        box.appendChild(b);
      });
    }
    $$('.qr-opts').forEach(function (box) {
      box.addEventListener('keydown', function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
        e.preventDefault(); var b = Array.prototype.slice.call(box.children), i = (b.indexOf(document.activeElement) + d + b.length) % b.length; b[i].focus(); b[i].click();
      });
    });
    function icon(b, fn) { var c = document.createElement('canvas'); c.width = c.height = 96; c.setAttribute('aria-hidden', 'true'); var x = c.getContext('2d'); x.fillStyle = '#f5f3ef'; fn(x); b.appendChild(c); }
    var BITS = ['1101', '0111', '1110', '1011'];
    opts('dot', DOTS, function (b, i) {
      icon(b, function (x) {
        x.beginPath();
        for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) if (+BITS[r][c]) {
          var at = function (a, d) { return BITS[a] && +BITS[a][d]; };
          modulePath(x, i, 14 + c * 22.6, 14 + r * 22.6, 22.6, (at(r, c - 1) ? 1 : 0) | (at(r - 1, c) ? 2 : 0) | (at(r, c + 1) ? 4 : 0) | (at(r + 1, c) ? 8 : 0), (r + c) & 1);
        }
        x.fill();
      });
    });
    opts('eye', EYES, function (b, i) { icon(b, function (x) { drawEye(x, { eye: i, k: ['', '#f5f3ef', '#ff7ab0'] }, 0, 48, 48, 12.6, 1); }); });
    function ways() { var p = POSTERS[active]; opts('way', p.ways.map(function (w) { return w.n; }), function (b, i) { b.innerHTML = wayChip(p, p.ways[i]); }); }
    function mark() {
      ['dot', 'eye', 'way'].forEach(function (k) {
        $$('[data-set=' + k + '] .qr-opt').forEach(function (b, i) { var on = i === state[active][k]; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
      });
    }
    function choose(kind, i, from) {
      if (state[active][kind] === i && !from) { refresh(active, [1, .5]); return; }
      state[active][kind] = i;
      if (kind === 'way') { paint(active); glow(); }
      mark(); refresh(active, from || (kind === 'eye' ? 'eyes' : kind === 'way' ? [0, 0] : [1, .4]));
      if (!still.matches) spin.vy += 26;
    }
    $$('.qr-tabs button').forEach(function (t, i, all) {
      t.addEventListener('click', function () { all.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); }); $$('.qr-set').forEach(function (s, j) { s.classList.toggle('qr-on', i === j); }); });
    });

    /* link */
    var typing;
    function say(msg, bad) { if (note.textContent !== msg) note.textContent = msg; note.classList.toggle('qr-bad', !!bad); }
    function readLink() {
      var v = input.value.replace(/[\u0000-\u001f]/g, '').trim();
      if (!v) return say('Type a link. The poster keeps your last one.', 1);
      if (/^[^\s:\/?#@]+\.[^\s.:\/?#@]{2,}(:\d+)?([\/?#]\S*)?$/.test(v)) v = 'https://' + v;
      if (utf8(v).length > MAX_BYTES) return say('That link is too long for a neat code. Try a shorter one.', 1);
      if (/^https?:\/*$/i.test(v)) return say('Keep typing your link.', 1);
      say(NOTE);
      if (v === link) return;
      link = v; matrix = encode(v);
      parts.forEach(function (p, i) { refresh(i, [1, 1], i !== active); });
    }
    input.addEventListener('input', function () { touched(); hideBanner(); clearTimeout(typing); typing = setTimeout(readLink, 170); });
    input.addEventListener('focus', function () { touched(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(typing); readLink(); input.blur(); } });

    /* carousel, tilt and light */
    var pos = { x: 0, v: 0, to: 0 }, tilt = { x: 0, y: 0, tx: 0, ty: 0 }, spin = { y: 0, vy: 0 }, drag = null, W = 440, step = 300, seen = false, raf = 0, last = 0, busy = false;

    function setActive(i, from) {
      if (i === active) return; active = i;
      hideBanner(); ways(); mark(); glow(); nameEl.textContent = POSTERS[i].name;
      refresh(i, from || [.5, 1]);
    }
    function go(d) { touched(); pos.to = Math.round(pos.to) + d; if (still.matches) { pos.x = pos.to; } setActive(((pos.to % N) + N) % N, [d > 0 ? 0 : 1, .5]); kick(); }
    $$('.qr-go')[0].addEventListener('click', function () { go(-1); });
    $$('.qr-go')[1].addEventListener('click', function () { go(1); });

    function layout(time) {
      var moving = 0, sway = still.matches || !seen ? 0 : 1;
      parts.forEach(function (p, i) {
        var d = ((i - pos.x + N / 2) % N + N) % N - N / 2, a = Math.abs(d), on = a < 1.75;
        if (p.on !== on) { p.on = on; p.el.style.visibility = on ? 'visible' : 'hidden'; }
        if (!on) return;
        var near = Math.max(0, 1 - a), rx = tilt.x * near + Math.sin(time / 1900 + i) * .7 * sway, ry = (tilt.y + spin.y) * near - clamp(d, -1.3, 1.3) * 30 + Math.sin(time / 2600 + i * 2) * 1.5 * sway;
        var x = Math.sign(d) * Math.pow(a, .86) * step, z = -a * W * .62;
        p.el.style.transform = 'translate3d(' + f(x) + 'px,0,' + f(z) + 'px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotateZ(' + (Math.sin(time / 2300 + i) * .35 * sway - pos.v * .5 * near).toFixed(2) + 'deg)';
        p.el.style.zIndex = Math.round(100 - a * 20);
        p.dim.style.opacity = Math.min(.66, a * .62).toFixed(3);
        p.el.style.opacity = a > 1.35 ? clamp((1.75 - a) / .4, 0, 1).toFixed(2) : 1;
        p.sheen.style.transform = 'translate3d(' + f(ry * 2.4) + '%,' + f(-rx * 1.6) + '%,0)';
        p.shadow.style.transform = 'translate3d(' + f(-ry * 1.7) + 'px,' + f(26 + rx * 1.6) + 'px,' + (-W * .16) + 'px)';
        p.code.draw(time); if (p.code.old || p.code.scan >= 0) moving = 1;
      });
      lights.style.transform = 'translate3d(' + f(-tilt.y * 2.2) + 'px,' + f(tilt.x * 2) + 'px,0)';
      return moving;
    }
    function tick(time) {
      raf = 0; var dt = Math.min(.034, (time - last) / 1000 || .016), k, was = pos.x; last = time;
      if (!drag || !drag.on) {
        if (still.matches) { pos.x = pos.to; pos.v = 0; }
        else { for (k = 0; k < 2; k++) { pos.v += ((pos.to - pos.x) * 95 - pos.v * 15) * dt / 2; pos.x += pos.v * dt / 2; } }
      }
      tilt.x += (tilt.tx - tilt.x) * Math.min(1, dt * 7); tilt.y += (tilt.ty - tilt.y) * Math.min(1, dt * 7);
      spin.vy += (-spin.y * 120 - spin.vy * 9) * dt; spin.y += spin.vy * dt;
      var m = layout(time);
      if ((seen && !still.matches) || m || Math.abs(pos.x - was) > .0004 || (drag && drag.on)) kick();
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }

    function measure() {
      var rb = root.getBoundingClientRect(), vw = document.documentElement.clientWidth;
      /* let light and side posters run to the window edge, never past it */
      root.style.setProperty('--qr-bl', -clamp(rb.left, 0, 190) + 'px'); root.style.setProperty('--qr-br', -clamp(vw - rb.right, 0, 190) + 'px');
      W = parts[0].poster.offsetWidth || W; step = Math.min(stage.clientWidth * .5, W * .92);
      if (stage.clientWidth < 480) step = W * .86;
      parts.forEach(function (p, i) { p.code.size(W * POSTERS[i].box[2] / 600); }); kick();
    }

    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      if (drag && drag.id === e.pointerId) {
        var dx = e.clientX - drag.x;
        if (!drag.on && Math.abs(dx) > 8) { drag.on = true; touched(); hideBanner(); stage.classList.add('qr-dragging'); try { stage.setPointerCapture(e.pointerId); } catch (_) {} }
        if (drag.on) {
          var nx = drag.p - dx / step, now = performance.now(); drag.v = (nx - pos.x) / Math.max(.008, (now - drag.t) / 1000); drag.t = now; pos.x = nx; pos.v = clamp(drag.v, -6, 6);
          if (!still.matches) tilt.ty = clamp(dx / 12, -14, 14); kick();
        }
      }
      if (still.matches || busy) return;
      if (e.pointerType !== 'touch' && !(drag && drag.on)) { tilt.ty = ((e.clientX - r.left) / r.width - .5) * 26; tilt.tx = -((e.clientY - r.top) / r.height - .5) * 16; }
      else if (drag) tilt.tx = clamp((drag.y - e.clientY) / 14, -8, 8);
      kick();
    });
    stage.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') { tilt.tx = tilt.ty = 0; } });
    stage.addEventListener('pointerdown', function (e) { if (e.button || e.target.closest('.qr-nav')) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, p: pos.x, t: performance.now(), v: 0, on: false }; });
    function drop(e, cancel) {
      if (!drag || drag.id !== e.pointerId) return; var d = drag; drag = null; stage.classList.remove('qr-dragging'); if (e.pointerType === 'touch') tilt.tx = tilt.ty = 0;
      if (d.on) {
        var t = Math.round(pos.x + clamp(d.v * .16, -.6, .6)); pos.to = clamp(t, Math.round(d.p) - 1, Math.round(d.p) + 1);
        var dir = pos.to - Math.round(d.p); setActive(((pos.to % N) + N) % N, [dir > 0 ? 0 : 1, .5]); kick(); return;
      }
      if (cancel) return;
      var mid = parts[active].poster.getBoundingClientRect();
      if (e.clientX < mid.left) return go(-1);
      if (e.clientX > mid.right) return go(1);
      if (e.clientY < mid.top || e.clientY > mid.bottom || busy) return;
      /* tap the paper: a ripple starts under the finger and changes the dots */
      touched(); var c = parts[active].code.cv.getBoundingClientRect();
      choose('dot', (state[active].dot + 1) % DOTS.length, [clamp((e.clientX - c.left) / c.width, 0, 1), clamp((e.clientY - c.top) / c.height, 0, 1)]);
    }
    stage.addEventListener('pointerup', function (e) { drop(e); });
    stage.addEventListener('pointercancel', function (e) { drop(e, true); });
    stage.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* surprise */
    function rnd(n) { return Math.floor(Math.random() * n); }
    $('.qr-mix').addEventListener('click', function () {
      touched(); hideBanner();
      var hop = [1, 2, -1, -2][rnd(4)], to = ((Math.round(pos.to) + hop) % N + N) % N, mix = MIX[rnd(MIX.length)], s = state[to];
      s.way = (s.way + 1 + rnd(3)) % 4; s.dot = mix[0]; s.eye = mix[1]; paint(to);
      pos.to = Math.round(pos.to) + hop; if (still.matches) pos.x = pos.to;
      setActive(to, [.5, .5]);
      if (!still.matches) this.animate([{ transform: 'scale(.96)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.8,.4,1)' });
    });

    /* scan */
    var bannerTimer, scanRun = 0;
    function hideBanner() { clearTimeout(bannerTimer); scanRun++; if (busy) endScan(); banner.classList.remove('qr-show'); parts.forEach(function (p) { p.find.classList.remove('qr-lock'); }); }
    function endScan() { busy = false; root.classList.remove('qr-scanning'); parts.forEach(function (p) { p.code.scan = -1; p.code.dirty = true; p.find.classList.remove('qr-lock'); p.ray.style.opacity = 0; }); kick(); }
    function showBanner() {
      banner.textContent = '';
      var ic = document.createElement('canvas'), t = document.createElement('div'), a = document.createElement('b'), b = document.createElement('span');
      ic.setAttribute('aria-hidden', 'true'); var mini = new Code(ic); mini.set(styleOf(active), null, true); mini.size(42); mini.draw(0);
      a.textContent = /^https?:\/\//i.test(matrix.text) ? 'Link found' : 'Text found'; b.textContent = matrix.text; t.appendChild(a); t.appendChild(b);
      banner.appendChild(ic); banner.appendChild(t); banner.classList.add('qr-show');
      bannerTimer = setTimeout(function () { banner.classList.remove('qr-show'); }, 7000);
    }
    $('.qr-scan').addEventListener('click', function () {
      touched(); clearTimeout(typing); readLink(); hideBanner(); if (note.classList.contains('qr-bad')) { input.focus(); return; } var run = ++scanRun, p = parts[active], b = POSTERS[active].box;
      if (still.matches) { p.find.classList.add('qr-lock'); showBanner(); return; }
      busy = true; tilt.tx = tilt.ty = 0; root.classList.add('qr-scanning'); p.find.classList.add('qr-lock');
      var t0 = performance.now(), H = p.poster.offsetHeight;
      (function sweep() {
        if (run !== scanRun) return;
        var k = (performance.now() - t0 - 120) / 1150, y = ease(clamp(k, 0, 1));
        p.ray.style.opacity = k < 0 ? 0 : k > .92 ? Math.max(0, 1 - (k - .92) / .12) : 1;
        p.ray.style.transform = 'translate3d(0,' + f(y * H) + 'px,0)';
        p.code.scan = clamp((y * 800 - b[1]) / b[2], 0, 1.35); kick();
        if (k < 1.06) requestAnimationFrame(sweep);
        else { endScan(); p.find.classList.add('qr-lock'); showBanner(); spin.vy += 40; setTimeout(function () { if (run === scanRun) p.find.classList.remove('qr-lock'); }, 1600); }
      })();
    });

    /* idle: three quiet style changes, then it rests. Any touch ends it. */
    var demo = [['dot', 3], ['eye', 3], ['way', 1]], demoTimer, used = false;
    function touched() { if (used) return; used = true; clearTimeout(demoTimer); root.classList.add('qr-used'); }
    function idle(ms) {
      clearTimeout(demoTimer); if (used || still.matches || !demo.length) return;
      demoTimer = setTimeout(function () { if (used || !seen) return; var d = demo.shift(); choose(d[0], d[1]); idle(3000); }, ms);
    }

    POSTERS.forEach(function (_, i) { paint(i); refresh(i, null, true); });
    ways(); mark(); glow(); nameEl.textContent = POSTERS[0].name;
    measure();
    if (window.ResizeObserver) new ResizeObserver(measure).observe(stage); window.addEventListener('resize', measure);
    var greeted = false;
    new IntersectionObserver(function (en) {
      seen = en[en.length - 1].isIntersecting; root.classList.toggle('qr-live', seen); kick();
      if (seen && !greeted) { greeted = true; if (!used) refresh(active, [0, 1]); }
      if (seen) idle(3200); else clearTimeout(demoTimer);
    }, { threshold: .25 }).observe(stage);
  };
})();
