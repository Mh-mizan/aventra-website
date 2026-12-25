(function () {
  'use strict';
  var NS = 'novel-';

  /* ---------- words ---------- */
  var SLOTS = [
    { key: 'hero', label: 'Who is the story about?', pre: 'A', opts: ['lighthouse keeper', 'young thief', 'lost robot'] },
    { key: 'find', label: 'What do they find?', pre: 'finds', opts: ['a door in the sea', 'a map that moves', 'a sleeping dragon'] },
    { key: 'twist', label: 'What goes wrong?', pre: 'but', opts: ['the moon is falling', 'a storm is following', 'the sun refuses to set'] }
  ];
  var WHO = ['Lighthouse Keeper', 'Young Thief', 'Lost Robot'];
  var WHAT = ['Door in the Sea', 'Map That Moved', 'Sleeping Dragon'];

  // STORY[hero][find][twist]
  var STORY = [
    [
      ['Maren had kept the light for forty years and never once heard the sea knock. Three slow knocks, then a door rose from the swell, dripping and painted blue. Above it, the moon slipped another inch. Maren picked up her lantern. Someone on the other side was clearly expecting the moon.',
       'The door stood upright in the waves, a mile from shore, with its porch light on. Maren rowed for it while the storm padded behind her like a stray dog, soaking everything it loved. She knocked. “You may come in,” said a small voice, “but the weather has to wipe its feet.”',
       'On the ninth evening of the same day, Maren stopped lighting the lamp. What use was a lighthouse when the sun would not go down? Then the tide drew back and left a door standing in the sea. A note was pinned to it. “Gone to find the night. Please water the stars.”'],
      ['The map arrived in a bottle, and it would not lie still. Rivers wriggled. A mountain crossed the fold and sat down beside the lighthouse. Maren followed the only ink that stayed put, a silver ring marked Landing Place, and looked up. The moon was already larger than it had been at supper.',
       'Every morning the map drew the coast a little differently, and every morning the coast obeyed. Maren found this useful until a black scribble appeared at the edge of the paper. It had thunder in it. It was moving towards a tiny inked lighthouse, where a tiny inked woman had just looked up.',
       'Maren spread the map on the lamp room floor and watched its roads crawl like sleepy snakes. All of them pointed west, where the sun had been sitting on the horizon since Tuesday. In the margin, fresh ink appeared, one letter at a time. “It is stuck,” wrote the map. “Bring a rope.”'],
      ['For forty years Maren had thought the island snored because of the caves. Now the moon was coming down, bright as a dropped plate, and by its light she saw that the hill had eyelids. “Excuse me,” she whispered, raising her lantern. “I am sorry to wake you. How good are you at catching?”',
       'The dragon had curled itself around the lighthouse as if the lamp were an egg. Maren stepped over its tail to fetch the oil. Out at sea, the storm that had followed her all winter stopped dead. It had seen what was sleeping there. Very quietly, for the first time, the thunder whispered.',
       'Nobody could sleep with the sun still up at midnight, except the dragon on the rocks below the lighthouse. Maren climbed down to ask its secret. It opened one eye, gold and enormous. “I am not asleep,” it said. “I am holding very still. The sun is afraid of sudden movements.”']
    ],
    [
      ['Tobin had picked every lock in the city, so a locked door in the middle of the sea felt like an invitation. He worked by moonlight, which grew stronger by the minute. Too strong. He glanced up. The moon was close enough to touch, and there was a keyhole in it as well.',
       'Tobin only stole small things: buttons, spoons, the last word. He had not meant to steal the storm’s name, but it was in his pocket now, and the storm wanted it back. Ahead, a door stood open in the sea. Behind him, the sky cleared its throat and asked again, politely.',
       'A thief needs the dark, and there had been none for eleven days. Tobin sat on the harbour wall, out of work, and watched the sun not set. Then a door surfaced between the boats. Its sign read “Night, sold by the yard.” Tobin cracked his knuckles. It was only a small lock.'],
      ['The map was easy to steal. Keeping hold of it was harder. It flapped across the rooftops like a startled goose, with Tobin hanging from one corner. When it finally settled, it showed a single street, a single chimney and a cross. The moon was going to land exactly where he was standing.',
       '“Left,” wrote the map, and Tobin went left. “Jump,” it wrote, and he jumped. Behind him the storm came clattering over the roof tiles, losing its temper and several umbrellas. Tobin had stolen the map an hour ago. He was beginning to suspect it was the other way round.',
       'With the sun stuck above the chimneys, every shadow in the city had fallen asleep at its post. Tobin tiptoed over them and unrolled the stolen map. Its streets shuffled like cards, then dealt him one small alley he had never seen. “This,” wrote the ink, “is where they are keeping the evening.”'],
      ['The plan was simple. One coin from under the dragon’s chin, then home by supper. But the moon had started to fall, and its light was creeping up the treasure towards those closed, enormous eyes. Tobin did the only thing he could think of. He put down the coin and began, very softly, to sing.',
       'Rule one: never wake a dragon. Rule two: never bring a storm. Tobin had broken the second before breakfast, and now it was rumbling behind him like an empty stomach. The dragon stirred. One huge wing lifted. “Get under, then,” it mumbled, “and tell your friend to keep it down.”',
       'The sun had not set for a week, and Tobin knew why. He had seen it glinting under the sleeping dragon: the small brass key that winds down the day. He reached out. The dragon sighed, rolled over and tucked the key beneath its chin, the way a child holds a favourite toy.']
    ],
    [
      ['Nim had been lost for two hundred and six days, which it counted because counting was company. On the next day, a door rose out of the sea. The moon sank lower, humming a tune Nim had only ever heard in its own wires. The door opened. “Oh good,” said someone. “Both of you.”',
       'Rust was the one thing Nim feared, so the sea was a poor place to be lost. So was a storm, and this one had followed it for miles. Then a door bobbed up with a brass plate that said Lost Property. Nim knocked. Behind it, a little shyly, the storm knocked too.',
       'Nim ran on sunlight, and the sun would not set, so for nine days it had walked without once needing to rest. It walked into the sea. It walked along the bottom. At last it came to a door with a mat outside, and on the mat were two words. “Home, probably.”'],
      ['The map did not say You Are Here. It said There You Are, and Nim’s lamp blinked twice. The lines rearranged themselves into a hill, a tree and a small square robot. Then a circle appeared above the robot and began to grow. Nim looked up at the moon and politely held out its arms.',
       'Nim’s compass had stopped working in the rain, so it was glad to meet a map that walked. The two of them crossed the hills together, paper and tin, both hoping not to get wet. Behind them the storm kept its distance. It was lost as well, and too proud to ask the way.',
       'At noon the map showed a road. At what should have been midnight, it showed the same road, yawning. “We cannot stop until the sun does,” it wrote, in wobbly letters. Nim thought about this. Then it climbed the highest hill, faced the stubborn sun and began to read it a bedtime story.'],
      ['The dragon was the warmest thing Nim had found in years, so it sat down beside it and wrote in its log. “Day 900. Not lost. Resting.” A pale light slid over the scales. Nim measured the moon, measured it again, and gently tapped the dragon. “Sorry,” it said. “I think your egg is back.”',
       'Nim’s instructions for dragons were short: do not. But the storm was close, the hill was bare, and the dragon’s wing made such a good roof. Nim crept beneath it and dimmed its lamp. In the dark, a deep voice spoke. “Are you the small thunder,” it asked, “or did you bring a friend?”',
       'The sun hung over the valley, wide awake, and so was everyone else except the dragon. Nim studied its slow breathing and wrote the pattern down. In for nine. Out for nine. Then it turned to face the sun and played the sound back through its tin chest. The sun, very slightly, yawned.']
    ]
  ];

  /* ---------- drawing helpers ---------- */
  function f(n) { return Math.round(n * 10) / 10; }
  function p(d, c, x) { return '<path d="' + d + '"' + (c ? ' class="' + NS + c + '"' : '') + (x ? ' ' + x : '') + '/>'; }
  function c(x, y, r, k, e) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" class="' + NS + k + '"' + (e ? ' ' + e : '') + '/>'; }
  function r(x, y, w, h, k, rx, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" class="' + NS + k + '"' + (e ? ' ' + e : '') + '/>'; }
  function ln(d, k, w, e) { return '<path d="' + d + '" fill="none" class="' + NS + 's-' + k + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (e ? ' ' + e : '') + '/>'; }
  // one sheet of cut paper: soft shadow, lit edge, face
  function cut(d, k, rim) {
    return '<path d="' + d + '" transform="translate(4 5)" fill="#000" opacity=".22"/>' +
      '<path d="' + d + '" transform="translate(-1.6 -1.8)" class="' + NS + 'rim" opacity="' + (rim == null ? .75 : rim) + '"/>' + p(d, k);
  }
  function svg(w, h, inner, cls) {
    return '<svg class="' + NS + 'svg ' + (cls ? NS + cls : '') + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  function pc(x, y, w, h, inner, cls, style) {
    return '<div class="' + NS + 'pc ' + (cls || '').split(' ').map(function (k) { return k ? NS + k : ''; }).join(' ') + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + (style || '') + '">' + (inner ? svg(w, h, inner) : '') + '</div>';
  }
  function scallop(cx, cy, rx, ry, n, off) {
    var d = '', i, a, x, y, px, py, ch;
    for (i = 0; i <= n; i++) {
      a = (i / n) * Math.PI * 2 + (off || 0);
      var k = 1 + .035 * Math.sin(i % n * 2.4);
      x = cx + Math.cos(a) * rx * k; y = cy + Math.sin(a) * ry * k;
      if (!i) d = 'M' + f(x) + ' ' + f(y);
      else { ch = Math.hypot(x - px, y - py) * .56; d += 'A' + f(ch) + ' ' + f(ch) + ' 0 0 1 ' + f(x) + ' ' + f(y); }
      px = x; py = y;
    }
    return d + 'Z';
  }
  function star(x, y, s) { var q = s * .16; return 'M' + f(x) + ' ' + f(y - s) + 'Q' + f(x + q) + ' ' + f(y - q) + ' ' + f(x + s) + ' ' + y + 'Q' + f(x + q) + ' ' + f(y + q) + ' ' + f(x) + ' ' + f(y + s) + 'Q' + f(x - q) + ' ' + f(y + q) + ' ' + f(x - s) + ' ' + y + 'Q' + f(x - q) + ' ' + f(y - q) + ' ' + f(x) + ' ' + f(y - s) + 'Z'; }
  // cusped paper waves
  function waves(x0, w, y, amp, len, base) {
    var d = 'M' + x0 + ' ' + base + 'V' + (y + 10), n = Math.round(w / len), i;
    d += 'Q' + x0 + ' ' + y + ' ' + (x0 + 8) + ' ' + y;
    var l = (w - 16) / n;
    for (i = 0; i < n; i++) {
      var a = amp * (.8 + .3 * Math.sin(i * 1.9 + len));
      d += 'c' + f(l * .3) + ' 0 ' + f(l * .42) + ' ' + f(-a) + ' ' + f(l * .72) + ' ' + f(-a) + 'c' + f(-l * .16) + ' ' + f(a * .28) + ' ' + f(-l * .08) + ' ' + f(a) + ' ' + f(l * .28) + ' ' + f(a);
    }
    return d + 'Q' + (x0 + w) + ' ' + y + ' ' + (x0 + w) + ' ' + (y + 10) + 'V' + base + 'Z';
  }
  function ridge(x0, w, base, pts) {
    var d = 'M' + x0 + ' ' + base, i;
    for (i = 0; i < pts.length; i++) d += 'L' + f(x0 + w * pts[i][0]) + ' ' + pts[i][1];
    return d + 'L' + (x0 + w) + ' ' + base + 'Z';
  }
  function cloud(x, y, w, h) {
    return 'M' + x + ' ' + y + 'a' + h * .3 + ' ' + h * .3 + ' 0 0 1 ' + w * .1 + ' ' + -h * .45 + 'a' + w * .15 + ' ' + w * .15 + ' 0 0 1 ' + w * .25 + ' ' + -h * .3 + 'a' + w * .17 + ' ' + w * .17 + ' 0 0 1 ' + w * .31 + ' ' + h * .06 + 'a' + w * .12 + ' ' + w * .12 + ' 0 0 1 ' + w * .22 + ' ' + h * .3 + 'a' + h * .22 + ' ' + h * .22 + ' 0 0 1 ' + w * .06 + ' ' + h * .39 + 'Z';
  }
  function glow(x, y, w, h, cls) { return '<div class="' + NS + 'glow ' + (cls || '').split(' ').map(function (k) { return k ? NS + k : ''; }).join(' ') + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px"></div>'; }

  /* ---------- sky (900 x 430) ---------- */
  function skyBase(cx, cy) {
    return '<svg class="novel-clip" x="-60" y="-60" width="1020" height="490" viewBox="-60 -60 1020 490">' + cut(scallop(450, 440, 445, 378, 26, .05), 'k1', .9) +
      cut(scallop(cx * .5 + 225, 400, 372, 320, 22, .1), 'k2', .35) +
      cut(scallop(cx * .8 + 90, cy + 130, 290, 250, 19, .2), 'k3', .35) +
      cut(scallop(cx, cy + 40, 196, 170, 16, .1), 'k4', .35) + '</svg>';
  }
  var STARS = [[120, 210, 7], [190, 120, 10], [262, 70, 6], [300, 150, 5], [628, 80, 9], [700, 140, 6], [770, 215, 10], [812, 300, 6], [655, 210, 5], [90, 300, 6], [215, 240, 5]];
  function stars(k) { return STARS.map(function (s, i) { return pc(s[0] - 14, s[1] - 14, 28, 28, p(star(14, 14, s[2]), k), 'tw', 'animation-delay:-' + (i * .7) + 's'); }).join(''); }
  var SKY = [
    function () { // the moon is falling
      var x = 460, y = 178;
      return svg(900, 430, skyBase(x, y) + ln('M560 40C540 70 525 90 512 104M600 66C574 92 556 108 540 122M520 22C508 48 498 66 488 82', 'k4', 5, 'opacity=".9"')) + stars('star') +
        glow(x - 176, y - 176, 352, 352, 'g-moon') +
        pc(x - 100, y - 100, 200, 200,
          c(100, 100, 92, 'body') + p('M100 8A92 92 0 0 1 100 192A110 110 0 0 0 100 8Z', 'body2') +
          c(66, 74, 17, 'crater') + c(64, 72, 13, 'body2') + c(112, 128, 24, 'crater') + c(109, 125, 19, 'body2') + c(128, 66, 9, 'crater') + c(62, 134, 8, 'crater') + c(96, 40, 6, 'crater') +
          ln('M166 38L146 58L152 74L132 88L138 100', 'crater', 3.5) + ln('M146 58L132 54M152 74L164 80', 'crater', 2.5), 'fall') +
        pc(556, 60, 60, 80, p('M8 34L22 22L32 34L20 46Z', 'body') + p('M38 12L48 8L52 18L42 22Z', 'body') + p('M40 52L50 48L54 58L44 62Z', 'body2'), 'bob');
    },
    function () { // a storm is following
      var x = 480, y = 190;
      return svg(900, 430, skyBase(x, y)) + glow(130, 0, 560, 430, 'g-flash flash') +
        pc(352, 128, 120, 230, p('M66 0L18 104L52 100L30 222L104 78L66 84L98 0Z', 'body') + p('M66 0L18 104L52 100L58 86L36 90L78 0Z', 'body2'), 'bolt') +
        pc(806, 140, 70, 150, p('M34 0L12 58L30 56L18 124L54 46L36 48L50 0Z', 'body'), 'bolt bolt2') +
        pc(100, 14, 420, 190, cut(cloud(10, 170, 390, 150), 'f1') + ln('M96 132a26 26 0 1 1 34 26M220 118a34 34 0 1 1 40 38M330 142a18 18 0 1 1 20 20', 'rim', 3, 'opacity=".55"'), 'drift') +
        pc(440, -4, 400, 180, cut(cloud(10, 160, 370, 140), 'f2') + ln('M84 122a24 24 0 1 1 30 26M200 106a32 32 0 1 1 38 36M300 128a18 18 0 1 1 20 20', 'rim', 3, 'opacity=".5"'), 'drift2');
    },
    function () { // the sun refuses to set
      var x = 460, y = 220, d = '', i, a, b;
      for (i = 0; i < 20; i++) { a = i / 20 * Math.PI * 2; b = a + .15; var R = i % 2 ? 166 : 188; d += 'M200 200L' + f(200 + Math.cos(a - .02) * R) + ' ' + f(200 + Math.sin(a - .02) * R) + 'L' + f(200 + Math.cos(b) * R) + ' ' + f(200 + Math.sin(b) * R) + 'Z'; }
      return svg(900, 430, skyBase(x, y - 20)) + glow(x - 218, y - 218, 436, 436, 'g-sun') +
        pc(x - 200, y - 200, 400, 400, p(d, 'ray'), 'spin') +
        pc(x - 120, y - 120, 240, 240, c(120, 120, 112, 'k4') + c(120, 120, 98, 'sun2') + c(120, 120, 82, 'body') + ln('M88 112q9 -9 18 0M134 112q9 -9 18 0', 'sun3', 4) + ln('M106 138q14 12 28 0', 'sun3', 4), 'pulse') +
        pc(90, 110, 240, 90, cut(cloud(8, 78, 215, 64), 'cl'), 'drift') + pc(610, 70, 230, 90, cut(cloud(8, 76, 200, 60), 'cl'), 'drift2') +
        pc(620, 178, 120, 50, ln('M10 24q12 -12 22 0q10 -12 22 0M66 38q9 -9 16 0q8 -9 16 0', 'n1', 3.5), 'bob');
    }
  ];

  /* ---------- far (900 x 230) ---------- */
  var FAR = [
    function () {
      return svg(900, 230,
        cut('M70 230V170C90 150 110 152 124 120C138 92 158 96 170 122C184 150 214 140 236 172L262 230Z', 'f1', .5) +
        cut('M600 230C622 180 650 186 668 150C684 112 712 104 730 138C744 164 776 160 794 190L830 230Z', 'f1', .5) +
        cut(waves(40, 820, 176, 13, 58, 230), 'f2', .6)) +
        pc(330, 128, 90, 60, p('M10 40H76L64 54H22Z', 'n1') + p('M42 4V38H16Z', 'rim') + p('M46 10V38H68Z', 'rim', 'opacity=".6"'), 'bob');
    },
    function () {
      var s = 'M0 0';
      return svg(900, 230,
        cut(ridge(50, 800, 230, [[0, 200], [.06, 150], [.1, 160], [.19, 70], [.25, 120], [.3, 104], [.4, 170], [.52, 128], [.6, 158], [.72, 58], [.8, 116], [.86, 96], [.95, 170], [1, 206]]), 'f1', .6) +
        p('M202 70L176 100L190 96L198 110L210 98L226 104Z', 'rim', 'opacity=".8"') + p('M626 58L600 92L614 88L624 104L636 90L652 96Z', 'rim', 'opacity=".8"') +
        cut('M30 230C120 160 220 170 330 200C430 160 560 156 660 196C740 166 810 170 870 230Z', 'f2', .6));
    },
    function () {
      return svg(900, 230,
        cut(ridge(40, 820, 230, [[0, 210], [.05, 160], [.09, 176], [.16, 96], [.2, 130], [.24, 116], [.33, 184], [.45, 150], [.58, 180], [.66, 100], [.7, 120], [.78, 40], [.85, 110], [.89, 98], [.97, 180], [1, 212]]), 'f1', .6) +
        cut('M338 196V126H346V116H354V126H362V116H370V126H378V150H398V104L416 78L434 104V150H452V136H460V128H468V136H476V196Z', 'f2', .7) + r(411, 112, 10, 16, 'lit', 5) + r(354, 144, 7, 11, 'lit', 3) +
        cut('M30 230C130 176 260 180 360 192C480 172 600 182 700 196C770 178 830 190 870 230Z', 'f2', .5));
    }
  ];

  /* ---------- the find (900 x 340) ---------- */
  function doorFind() {
    var st = '', i, a;
    for (i = 1; i < 10; i++) { a = Math.PI + i / 10 * Math.PI; st += 'M' + f(150 + Math.cos(a) * 78) + ' ' + f(130 + Math.sin(a) * 78) + 'L' + f(150 + Math.cos(a) * 106) + ' ' + f(130 + Math.sin(a) * 106); }
    [166, 204, 242, 280].forEach(function (y, j) { st += 'M46 ' + y + 'H72M228 ' + (y + (j % 2 ? 8 : -6)) + 'H254'; });
    return svg(900, 340, cut(waves(330, 540, 268, 20, 72, 340), 'm2', .7)) +
      glow(430, -20, 420, 420, 'g-light breathe') +
      pc(486, 10, 300, 330,
        cut('M44 330V130A106 106 0 0 1 256 130V330Z', 'm1') + ln(st, 'rim', 2, 'opacity=".45"') +
        p('M72 330V130A78 78 0 0 1 228 130V330Z', 'door1') + p('M88 330V138A62 62 0 0 1 212 138V330Z', 'door2') + p('M106 330V150A44 44 0 0 1 194 150V330Z', 'door3') +
        p('M112 330L122 286H178L188 330Z', 'door2') + p('M124 284L130 258H170L176 284Z', 'door2') + p('M132 256L137 236H163L168 256Z', 'door2') +
        p(star(150, 150, 12), 'door1') + p(star(128, 186, 6), 'door1') + p(star(174, 190, 7), 'door1') +
        cut('M72 330V128C74 88 98 58 134 48V330Z', 'ac') + ln('M92 84V330M112 60V330', 'ac2', 2.5) + p('M80 150H126V158H80ZM80 262H126V270H80Z', 'ac2') + '<circle cx="122" cy="206" r="7" fill="none" class="novel-s-lit" stroke-width="3.5"/>' +
        p('M138 26L150 10L162 26V40H138Z', 'm1') + p(star(150, 28, 9), 'lit') +
        p('M196 22c6 -14 20 -18 32 -12l12 2l-10 6c-2 10 -10 16 -20 16h-10l-14 4z', 'gull') + c(230, 13, 1.8, 'n2')) +
      '<div class="novel-spill"></div>' +
      pc(310, 262, 580, 90, cut(waves(6, 566, 32, 20, 66, 90), 'm1', .9), 'wave1') +
      pc(806, 200, 60, 70, p('M10 58C6 30 20 10 44 14C34 20 36 26 46 30C36 32 32 40 34 58Z', 'm2') + c(33, 23, 2, 'lit'), 'dip');
  }
  function mapFind() {
    return svg(900, 340, cut('M360 340C420 292 520 276 640 284C740 290 820 306 870 340Z', 'm1', .8) +
      '<ellipse cx="620" cy="306" rx="180" ry="13" fill="#000" opacity=".28"/>') + glow(400, -10, 460, 360, 'g-light breathe') +
      '<div class="novel-pc" style="left:396px;top:36px;width:500px;height:300px;transform:scale(.9);transform-origin:50% 100%"><svg class="novel-svg novel-map" viewBox="0 0 500 300" width="500" height="300" aria-hidden="true"></svg></div>' +
      pc(350, 20, 70, 50, p('M4 26L34 20L58 2L46 26L66 34L38 32L26 46L28 30Z', 'pa1') + p('M34 20L58 2L46 26Z', 'pa2'), 'bird') +
      pc(300, 66, 52, 40, p('M4 20L26 16L44 2L36 20L50 27L30 25L20 36L22 23Z', 'pa1') + p('M26 16L44 2L36 20Z', 'pa2'), 'bird bird2') +
      pc(806, 4, 50, 40, p('M4 20L26 16L44 2L36 20L50 27L30 25L20 36L22 23Z', 'pa1') + p('M26 16L44 2L36 20Z', 'pa2'), 'bird bird3');
  }
  function bez(P, t) { var u = 1 - t; return [0, 1].map(function (i) { return u * u * u * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t * t * t * P[3][i]; }); }
  function spines(P, n, h) {
    var d = '', i;
    for (i = 0; i < n; i++) {
      var a = bez(P, i / n), b = bez(P, (i + 1.1) / n), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), k = h * (.6 + .55 * Math.sin((i + .5) / n * Math.PI));
      d += 'M' + f(a[0]) + ' ' + f(a[1] + 4) + 'Q' + f(a[0] + dx * .5 + dy / L * k * .6) + ' ' + f(a[1] + dy * .3 - dx / L * k * .6) + ' ' + f(a[0] + dx * .95 + dy / L * k) + ' ' + f(a[1] + dy * .95 - dx / L * k) + 'Q' + f(b[0] + dy / L * 3) + ' ' + f(b[1] - 3) + ' ' + f(b[0]) + ' ' + f(b[1] + 4) + 'Z';
    }
    return d;
  }
  function dragonFind() {
    var sc = '', x, y, j;
    for (j = 0; j < 5; j++) for (x = 0; x < 9; x++) { var sx = 128 + x * 22 + (j % 2) * 11 - j * 5, sy = 150 + j * 19 + Math.abs(x - 4) * 2.5; if (sx > 112 && sx < 300) sc += 'M' + f(sx) + ' ' + f(sy) + 'q8 11 16 0'; }
    var back = [[96, 176], [130, 96], [230, 58], [330, 78]], back2 = [[330, 78], [410, 94], [462, 160], [468, 240]];
    return svg(900, 340, cut('M340 340C380 306 480 296 620 300C760 296 840 310 880 340Z', 'm2', .7)) + glow(380, 20, 480, 340, 'g-light breathe') +
      '<div class="novel-pc" style="left:364px;top:30px;width:510px;height:300px">' +
      pc(0, 0, 510, 300,
        cut(spines(back, 7, 25) + spines(back2, 7, 24), 'ac', .5) +
        cut('M84 292C78 236 92 176 128 132C168 84 246 60 330 78C416 96 470 160 472 236C473 262 468 280 458 292Z', 'd1') +
        ln(sc, 'd3', 2.6, 'opacity=".55"') +
        p('M92 292C96 262 112 240 150 232C210 222 280 240 330 292Z', 'd2'), 'breath') +
      pc(0, 0, 510, 300,
        cut('M206 128C214 66 262 20 344 10C340 24 344 34 356 42C400 84 428 150 436 232C414 206 392 204 374 236C354 204 326 202 306 234C288 204 260 206 244 230C216 204 202 168 206 128Z', 'd2') +
        p('M344 12C300 60 262 130 244 230C216 204 202 168 206 128C214 66 262 20 344 10Z', 'ac', 'opacity=".9"') + p('M350 40C330 100 312 160 306 234C288 204 260 206 244 230C262 140 300 64 346 24Z', 'ac2') + p('M354 42C364 110 372 170 374 236C354 204 326 202 306 234C312 160 330 100 350 40Z', 'ac', 'opacity=".9"') + p('M356 42C400 84 428 150 436 232C414 206 392 204 374 236C372 170 364 110 354 42Z', 'ac2') +
        ln('M206 128C214 66 262 20 344 10M346 24C300 64 262 140 244 230M350 40C330 100 312 160 306 234M355 42C366 110 373 170 374 236M356 42C400 84 428 150 436 232', 'd3', 4) + p('M340 14L352 -4L354 22Z', 'horn'), 'breath breath2') +
      pc(0, 0, 510, 300,
        cut('M468 226C512 268 470 300 396 298C330 296 262 296 214 276C202 288 186 288 170 280C184 276 186 270 182 256C196 258 208 262 214 270C270 284 340 274 400 270C440 268 452 252 446 226Z', 'd1') +
        ln('M430 284l8 -12M396 288l7 -12M360 288l5 -12M324 286l4 -12', 'd3', 2.4, 'opacity=".6"') +
        // neck and head
        cut('M176 176C140 160 116 170 100 188C80 194 48 210 24 224C6 232 2 250 14 260C24 270 60 274 96 274C130 276 170 270 188 246Z', 'd1') +
        cut('M108 190C116 164 142 144 178 142C156 156 146 172 140 196Z', 'horn', .3) + cut('M88 194C90 176 104 160 126 154C114 168 110 180 110 196Z', 'horn', .3) +
        p('M140 200C158 194 176 198 190 210C174 212 168 218 168 230C158 222 146 218 138 220Z', 'ac') +
        p('M16 258C44 262 84 260 110 244C104 262 90 272 66 272C40 272 20 268 14 260Z', 'd2') +
        ln('M10 250C40 256 82 254 108 240', 'd3', 3) + p('M36 254l5 9l5 -8zM58 255l5 9l5 -9z', 'horn') +
        ln('M70 222q13 12 28 1', 'lit', 4.5) + ln('M66 212q16 -10 32 -2', 'd3', 3) + '<ellipse cx="22" cy="234" rx="4.5" ry="3" class="novel-n2"/>' +
        cut('M118 292C112 276 126 266 144 268C164 270 172 282 168 292Z', 'd1', .5) + p('M118 292l-7 -4l6 -7zM131 293l-6 -6l8 -5zM146 293l-6 -6l9 -4z', 'horn')) +
      '</div>' + ['', 'puff2', 'puff3'].map(function (k) { return pc(352, 208, 54, 54, p('M27 48A20 20 0 1 1 46 26A13 13 0 1 1 27 30', 'smoke'), 'puff ' + k); }).join('');
  }
  var FIND = [doorFind, mapFind, dragonFind];

  /* map ribbon, redrawn while it ripples */
  var PANEL = [
    'M0 118C20 100 40 130 80 112|M14 52l12 -20l12 20M34 56l10 -16l10 16|M20 170q10 -8 20 0t20 0M12 184q10 -8 20 0t20 0',
    'M0 112C26 100 46 60 80 76|M20 150v-14M14 138q6 -16 12 0zM42 164v-14M36 152q6 -16 12 0zM60 146v-14M54 134q6 -16 12 0z|M8 26q18 -14 36 0t30 2',
    'M0 76C24 86 50 132 80 126|M16 40l16 -26l16 26M42 44l12 -18l12 18|M10 176h22v-16h-22zM10 160l11 -10l11 10M44 182h20v-14h-20z',
    'M0 126C28 120 40 84 80 92|M40 20l0 40M20 40h40M40 14l5 14h-10z|M14 160q12 -10 24 0t24 0M22 176q12 -10 24 0t20 0',
    'M0 92C20 96 34 118 50 132|M12 34q14 -14 28 0t26 0M12 50q14 -14 28 0t26 0|M14 172l10 -16l10 16M34 176l12 -18l12 18'
  ].map(function (s) { return s.split('|'); });
  function drawMap(node, t) {
    if (!node) return;
    var i, h = '', Y = [], X = [], W = 80;
    for (i = 0; i < 6; i++) { X[i] = 42 + i * W + 5 * Math.sin(t * 1.1 + i * .9); Y[i] = 42 + (i % 2 ? 17 : -8) + 13 * Math.sin(t * 1.7 - i * .95); }
    for (i = 0; i < 5; i++) {
      var w = X[i + 1] - X[i], k = (Y[i + 1] - Y[i]) / W, up = i % 2, P = PANEL[i];
      h += '<g transform="matrix(' + f(w / W * 100) / 100 + ' ' + Math.round(k * 1000) / 1000 + ' 0 1 ' + f(X[i]) + ' ' + f(Y[i]) + ')">' +
        (i === 0 ? '<path d="M2 0C-16 -6 -32 4 -30 14C-28 22 -16 20 -14 12V202C-16 212 -32 208 -30 196V14" class="novel-pa2"/><path d="M2 0C-10 -2 -16 4 -14 14V204C-14 196 -8 198 2 200Z" class="novel-pa1"/>' : '') +
        (i === 4 ? '<path d="M79 0C98 -4 114 4 112 14V200C112 212 98 210 96 202V12C94 4 88 0 79 0Z" class="novel-pa2"/><path d="M79 0C90 0 98 4 96 14V204C96 198 88 200 79 200Z" class="novel-pa1"/>' : '') +
        '<path d="M0 0H80.6V200H0Z" class="novel-' + (up ? 'pa2' : 'pa1') + '"/><path d="M0 5H80.6M0 195H80.6" class="novel-s-ink" stroke-width="1.6" opacity=".5"/>' +
        '<path d="' + P[1] + '" fill="none" class="novel-s-ink" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/>' +
        '<path d="' + P[2] + '" fill="none" class="novel-s-ink" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".5"/>' +
        '<path d="' + P[0] + '" fill="none" class="novel-s-route" stroke-width="5" stroke-dasharray="11 9" stroke-dashoffset="' + f(-(t * 16) % 20) + '" stroke-linecap="round"/>' +
        (i === 4 ? '<path d="M42 124L62 144M62 124L42 144" class="novel-s-route" stroke-width="7" stroke-linecap="round"/>' : '') + '</g>';
    }
    node.innerHTML = h;
  }

  /* ---------- the hero (900 x 390, drawn on the left) ---------- */
  function keeper() {
    function band(y1, y2) { function L(y) { return 148 - (y - 118) * .105; } function R(y) { return 208 + (y - 118) * .105; } return 'M' + f(L(y1)) + ' ' + y1 + 'H' + f(R(y1)) + 'L' + f(R(y2)) + ' ' + y2 + 'H' + f(L(y2)) + 'Z'; }
    return '<div class="novel-beam novel-beamL"></div><div class="novel-beam novel-beamR"></div>' +
      pc(20, 0, 400, 390,
        cut('M0 390C2 350 18 338 40 330L58 306L92 300L112 288H256L286 304L316 308L336 332C356 344 372 366 376 390Z', 'n1') +
        p('M58 306L92 300L112 288L104 312L80 330L62 390H20C24 356 40 344 58 306Z', 'm1') + p('M286 304L316 308L300 330L310 390H262L270 334Z', 'n2') +
        cut(band(118, 294), 'tow') + p('M' + '178 118H208L' + f(208 + 176 * .105) + ' 294H178Z', 'tow2') +
        p(band(142, 176), 'ac') + p(band(210, 244), 'ac') + p('M192 142H' + f(208 + 24 * .105) + 'L' + f(208 + 58 * .105) + ' 176H194Z', 'ac2') + p('M194 210H' + f(208 + 92 * .105) + 'L' + f(208 + 126 * .105) + ' 244H196Z', 'ac2') +
        p('M166 294V270A12 12 0 0 1 190 270V294Z', 'n2') + r(171, 184, 13, 19, 'lit', 6.5) + r(171, 250 - 128, 13, 15, 'lit', 6.5) +
        cut('M136 118V108H220V118Z', 'n1') + ln('M140 108V94M156 108V94M172 108V94M188 108V94M204 108V94M216 108V94M138 94H218', 'n1', 3) +
        r(154, 58, 48, 50, 'lit', 3) + r(166, 58, 24, 50, 'body', 3) + ln('M166 58V108M190 58V108', 'n1', 3) +
        cut('M146 60C150 36 164 24 178 22C192 24 206 36 210 60Z', 'ac') + ln('M178 22V6', 'n1', 4) + c(178, 6, 4, 'lit') +
        // cottage
        cut('M62 306V262H132V300Z', 'm1') + cut('M52 264L70 228H128L142 264Z', 'n2') + r(110, 212, 13, 28, 'n1') + r(74, 274, 17, 18, 'lit', 2) + r(101, 274, 17, 18, 'lit', 2) + ln('M82 274V292M74 283H91M109 274V292M101 283H118', 'm1', 2) +
        // keeper with lantern
        cut('M282 306L290 262C292 250 308 250 311 262L322 306Z', 'm1', .8) + p('M290 262C296 254 306 254 311 262L314 278H288Z', 'ac') + c(300, 244, 10, 'skin') + p('M286 241C288 228 311 226 315 240L322 243L286 245Z', 'n2') + p('M293 249C295 260 306 260 308 249Z', 'body') +
        ln('M308 266L330 272V278', 'n2', 5) + r(323, 278, 14, 18, 'lit', 3) + ln('M322 278H338M322 296H338', 'n2', 3)) +
      glow(270, 222, 160, 160, 'g-lamp flick') + glow(118, 0, 160, 160, 'g-lamp breathe') + pc(130, 176, 60, 60, p('M27 48A16 16 0 1 1 42 28A11 11 0 1 1 27 32', 'smoke'), 'chim');
  }
  function house(x, y, w, k, roofK, rh, lean) {
    lean = lean || 0;
    return cut('M' + x + ' 390V' + y + 'H' + (x + w) + 'V390Z', k) + cut('M' + (x - 12) + ' ' + (y + 6) + 'L' + (x + w / 2 + lean) + ' ' + (y - rh) + 'L' + (x + w + 12) + ' ' + (y + 6) + 'Z', roofK);
  }
  function win(x, y, w, h, on) { return r(x - 2, y - 2, w + 4, h + 4, 'n2', 3) + r(x, y, w, h, on ? 'lit' : 'm2', 2) + ln('M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + 'M' + x + ' ' + (y + h / 2) + 'H' + (x + w), 'n2', 2); }
  function thief() {
    var tiles = '', i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 2 + i * 2; j++) tiles += 'M' + (194 - (1 + i) * 15 + j * 15 - 2) + ' ' + (186 + i * 17) + 'q7 9 14 0';
    return pc(10, 0, 430, 390,
      house(30, 268, 92, 'm1', 'n1', 66, -8) + r(94, 204, 16, 42, 'n1') + r(90, 200, 24, 8, 'n2', 2) + win(48, 292, 20, 26, 1) + win(84, 292, 20, 26, 0) + win(48, 340, 20, 26, 0) + win(84, 340, 20, 26, 1) +
      house(262, 292, 104, 'm1', 'n1', 62, 10) + r(280, 236, 16, 40, 'n1') + r(276, 232, 24, 8, 'n2', 2) + win(282, 314, 22, 28, 1) + win(326, 314, 22, 28, 1) +
      house(130, 252, 126, 'n1', 'ac', 88) + ln(tiles, 'ac2', 2.6) + win(150, 276, 24, 32, 1) + win(212, 276, 24, 32, 1) + '<circle cx="193" cy="230" r="11" class="novel-lit"/>' + ln('M193 219V241M182 230H204', 'n2', 2.4) + p('M178 390V346A15 15 0 0 1 208 346V390Z', 'n2') + win(150, 332, 18, 26, 0) + win(220, 332, 18, 26, 1) +
      cut('M168 170C176 162 212 162 220 170L214 176H174Z', 'n1', .4) +
      ln('M120 262C160 290 220 300 266 288', 'n2', 2) + p('M140 274l12 5l-2 18l-13 -5zM232 292h13l1 17h-15z', 'tow') +
      // cat
      p('M318 236C314 218 324 210 332 210L330 199L338 206L344 206L352 199L351 214C352 220 348 224 344 226L346 238Z', 'n2') + c(338, 214, 1.8, 'lit') + c(346, 214, 1.8, 'lit')) +
      // thief figure
      pc(130, 28, 150, 146,
        p('M66 140L62 108L80 100L82 140ZM88 140L84 104L102 106L104 140Z', 'n2') + p('M58 138H80V144H56ZM86 138H110V144H86Z', 'n2') +
        cut('M52 118C50 84 60 60 82 58C104 58 114 84 112 118C98 126 68 126 52 118Z', 'm1') + p('M84 58C104 60 114 84 112 118C104 122 94 124 86 124Z', 'n1') + p('M54 98C70 106 96 106 112 98V106C96 114 70 114 54 106Z', 'ac') + r(78, 99, 10, 13, 'lit', 2) +
        cut('M56 44C54 22 68 10 84 12C102 12 112 26 110 46C108 60 98 66 84 66C68 66 58 60 56 44Z', 'm1') + p('M70 42C70 30 78 26 88 26C100 27 104 34 104 44C102 56 96 60 88 60C78 60 71 54 70 42Z', 'n2') + c(84, 43, 3.2, 'body') + c(97, 43, 3.2, 'body') +
        ln('M108 78C120 84 128 80 134 70', 'n1', 9) + c(135, 68, 6, 'skin') + ln('M136 62L142 44', 'lit', 3.5) + '<circle cx="144" cy="38" r="6" fill="none" class="novel-s-lit" stroke-width="3.5"/>' +
        cut('M20 104C14 84 28 72 42 76C56 80 58 104 50 114C40 122 24 118 20 104Z', 'pa2', .4) + ln('M42 78C50 70 60 70 68 74', 'n2', 4)) +
      pc(82, 74, 126, 60, cut('M118 14C96 4 82 26 60 16C40 8 26 22 6 14C16 26 8 32 12 42C32 46 44 34 62 40C84 48 100 34 120 32Z', 'ac', .6), 'scarf') +
      pc(362, 196, 40, 60, ln('M4 40C20 42 28 30 22 18C20 12 26 6 32 10', 'n2', 6), 'tail') +
      pc(98, 146, 60, 60, p('M27 48A16 16 0 1 1 42 28A11 11 0 1 1 27 32', 'smoke'), 'chim') + pc(278, 178, 60, 60, p('M27 48A16 16 0 1 1 42 28A11 11 0 1 1 27 32', 'smoke'), 'chim chim2') + glow(110, 160, 200, 180, 'g-lamp flick');
  }
  function robot() {
    return pc(10, 0, 430, 390,
      cut('M0 390C20 336 90 312 190 310C300 310 372 340 396 390Z', 'n1') + p('M40 372C90 338 150 330 210 330C160 342 110 356 80 390H30Z', 'm1', 'opacity=".7"') +
      // sign post
      cut('M322 352L316 214H326L334 352Z', 'n1', .5) + cut('M286 222H350L364 236L350 250H286Z', 'pa2') + cut('M352 258H296L282 271L296 284H352Z', 'pa1') + ln('M302 236H336M306 271H338', 'ink', 3) +
      ln('M44 356q-4 -22 -14 -30M44 356q0 -26 8 -36M44 356q6 -16 18 -22M262 336q-2 -18 -10 -26M262 336q4 -18 14 -24', 'n1', 5)) +
      pc(80, 40, 220, 296,
        // legs
        r(68, 236, 24, 40, 'd3', 6) + r(126, 236, 24, 40, 'd3', 6) + cut('M56 284C56 268 68 264 80 264S104 268 104 284V290H56Z', 'ac2') + cut('M114 284C114 268 126 264 138 264S162 268 162 284V290H114Z', 'ac2') +
        // arm behind
        ln('M52 164C28 176 24 200 34 218', 'd3', 13) + cut('M22 214C22 206 46 206 46 214L44 232H36V224H32V232H24Z', 'ac2', .4) +
        // body
        cut('M50 158C50 144 60 138 74 138H144C158 138 168 144 168 158V226C168 240 158 248 144 248H74C60 248 50 240 50 226Z', 'ac') + p('M128 138H144C158 138 168 144 168 158V226C168 240 158 248 144 248H128Z', 'ac2') +
        r(72, 160, 66, 46, 'n2', 9) + r(77, 165, 56, 36, 'd3', 6) + ln('M83 184H94L100 172L110 194L116 184H127', 'lit', 3.5) + c(66, 150, 2.6, 'n1') + c(152, 150, 2.6, 'n1') + c(66, 236, 2.6, 'n1') + c(152, 236, 2.6, 'n1') + r(82, 218, 46, 6, 'n2', 3) + r(82, 229, 30, 6, 'n2', 3) +
        // neck
        r(94, 124, 30, 18, 'd3', 4) + ln('M96 130H122M96 136H122', 'n2', 2) +
        // head
        r(34, 74, 14, 28, 'd3', 6) + r(170, 74, 14, 28, 'd3', 6) +
        cut('M46 72C46 54 58 44 78 44H140C160 44 172 54 172 72V104C172 120 160 128 140 128H78C58 128 46 120 46 104Z', 'ac') + p('M136 44H140C160 44 172 54 172 72V104C172 120 160 128 140 128H136Z', 'ac2') + r(60, 60, 98, 48, 'n2', 20) +
        ln('M98 116H120', 'n2', 4) + ln('M109 44V22', 'd3', 5) +
        // sprout
        ln('M66 46C64 36 62 32 58 26', 'leaf', 3.5) + p('M58 28C44 30 36 22 34 12C48 10 58 16 58 28Z', 'leaf') + p('M60 32C62 20 72 14 82 16C80 28 72 34 60 32Z', 'leaf')) +
      pc(140, 100, 98, 48, r(20, 13, 18, 24, 'lit', 9) + r(60, 13, 18, 24, 'lit', 9) + c(33, 20, 3.5, 'body') + c(73, 20, 3.5, 'body'), 'blink') +
      pc(176, 46, 26, 26, c(13, 13, 9, 'lit') + c(10, 10, 3, 'body'), 'beep') + glow(139, 9, 100, 100, 'g-lamp beep') +
      pc(224, 176, 120, 110, ln('M8 26C30 40 46 36 62 20', 'd3', 13) + cut('M54 20C50 10 70 0 78 8L70 18L84 14C84 26 66 34 58 28Z', 'ac2', .4) + ln('M68 24V44', 'n2', 3) + r(56, 48, 24, 32, 'lit', 6) + r(62, 48, 12, 32, 'body', 4) + r(53, 43, 30, 7, 'n2', 3) + r(53, 78, 30, 7, 'n2', 3), 'arm') + glow(212, 160, 160, 160, 'g-lamp flick');
  }
  var HERO = [keeper, thief, robot];

  /* ---------- front edge (900 x 130) ---------- */
  function tuft(x, y, s, k) { return ln('M' + x + ' ' + y + 'q' + -s * .2 + ' ' + -s * .7 + ' ' + -s * .55 + ' ' + -s + 'M' + x + ' ' + y + 'q0 ' + -s * .8 + ' ' + s * .15 + ' ' + -s * 1.3 + 'M' + x + ' ' + y + 'q' + s * .2 + ' ' + -s * .6 + ' ' + s * .65 + ' ' + -s * .85, k || 'n1', 5); }
  function fern(x, y, h, dir) {
    var d = '', i, t, px, py;
    for (i = 1; i < 9; i++) { t = i / 9; px = x + dir * h * .55 * t * t; py = y - h * t; var L = h * .3 * (1 - t * .75); d += 'M' + f(px) + ' ' + f(py) + 'q' + f(-L * .6) + ' ' + f(-L * .1) + ' ' + f(-L) + ' ' + f(L * .3) + 'M' + f(px) + ' ' + f(py) + 'q' + f(L * .6) + ' ' + f(-L * .5) + ' ' + f(L) + ' ' + f(-L * .1); }
    return ln('M' + x + ' ' + y + 'Q' + x + ' ' + f(y - h * .6) + ' ' + f(x + dir * h * .55) + ' ' + f(y - h), 'n1', 4) + ln(d, 'n1', 4.5);
  }
  var FRONT = [
    function () {
      return pc(16, 28, 868, 102, cut(waves(4, 858, 44, 24, 78, 102), 'n1', .9), 'wave2') +
        pc(420, 6, 110, 90, cut('M10 54L50 60L100 50L82 80H30Z', 'pa1', .4) + p('M50 60L100 50L82 80H56Z', 'pa2') + p('M52 12L54 58L24 54Z', 'pa1') + p('M52 12L54 58L82 53Z', 'pa2'), 'dip') +
        pc(30, 52, 840, 78, cut(waves(4, 832, 40, 20, 92, 78), 'n2', .8), 'wave1');
    },
    function () {
      return svg(900, 130, tuft(60, 96, 34) + tuft(700, 100, 38) + tuft(845, 104, 30) + tuft(400, 112, 24) +
        cut('M14 130C40 92 120 78 220 96C330 114 430 116 520 104C640 86 780 78 886 130Z', 'n1') +
        cut('M126 104C126 82 146 74 162 80C182 84 190 96 188 108Z', 'm1') + cut('M178 110C178 96 192 92 202 96C212 98 216 106 214 114Z', 'm2') +
        cut('M752 104C750 82 774 72 792 82C808 88 814 100 810 112Z', 'm1')) +
        pc(470, 20, 60, 100, ln('M30 96C30 74 28 60 30 44', 'n1', 5) + ln('M30 76q-14 -4 -18 -16M30 70q12 -4 16 -14', 'n1', 5) + p('M30 44C10 40 8 20 16 12C22 18 26 18 30 8C34 18 40 18 46 12C52 22 48 40 30 44Z', 'ac') + p('M30 44C20 38 20 26 30 18C40 26 40 38 30 44Z', 'lit'), 'swayb');
    },
    function () {
      var coins = '', i, P = [[600, 108], [628, 112], [656, 106], [684, 112], [614, 96], [642, 98], [670, 96], [628, 86], [656, 85], [642, 75]];
      P.reverse(); P.forEach(function (q) { coins += '<ellipse cx="' + q[0] + '" cy="' + (q[1] + 4) + '" rx="17" ry="8" class="novel-coin2"/><ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="17" ry="8" class="novel-lit"/><ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="10" ry="4.4" class="novel-coin2" opacity=".6"/>'; });
      return pc(4, 0, 140, 130, fern(60, 124, 104, .7) + fern(48, 124, 78, -.6), 'swayb') + pc(770, 0, 130, 130, fern(66, 124, 108, -.7) + fern(82, 124, 80, .5), 'swayb swayc') +
        svg(900, 130, coins + cut('M574 92C566 80 566 66 568 58H598C600 66 600 80 592 92L588 104H578Z', 'lit', .3) + p('M583 58H598C600 66 600 80 592 92L588 104H583Z', 'coin2') + c(576, 72, 4, 'ac') +
          cut('M14 130C60 98 150 92 250 106C360 118 460 118 560 110C680 100 800 96 886 130Z', 'n1') +
          cut('M236 108C240 92 238 84 236 78H254C252 86 252 96 256 110Z', 'pa1', .4) + cut('M216 82C216 60 232 50 246 50C262 50 276 62 276 82C262 88 230 88 216 82Z', 'ac') + c(236, 68, 4.5, 'pa1') + c(254, 62, 3.6, 'pa1') + c(260, 76, 4, 'pa1') +
          cut('M290 112C292 102 291 96 290 92H301C300 98 301 104 303 113Z', 'pa1', .4) + cut('M278 94C278 80 288 74 296 74C306 74 314 82 314 94C304 98 288 98 278 94Z', 'ac') + c(292, 85, 3, 'pa1') + c(302, 88, 2.6, 'pa1')) +
        [[640, 60], [606, 92], [690, 84]].map(function (q, i) { return pc(q[0] - 16, q[1] - 16, 32, 32, p(star(16, 16, 13), 'body'), 'tw twf', 'animation-delay:-' + i * .9 + 's'); }).join('');
    }
  ];

  /* ---------- art printed on the pages (900 x 560) ---------- */
  function ground(find) {
    var i, d = '';
    if (find === 0) { for (i = 0; i < 9; i++) d += 'M' + (110 + (i % 3) * 34) + ' ' + (110 + i * 46) + 'q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0'; }
    else if (find === 1) { for (i = 0; i < 6; i++) d += scallop(560 - i * 12, 290, 90 + i * 58, 40 + i * 38, 11 + i, i * .3); }
    else for (i = 0; i < 46; i++) { var x = 90 + (i * 167) % 720, y = 80 + (i * 97) % 410; d += 'M' + x + ' ' + y + 'q-3 -10 -9 -14m9 14q0 -12 4 -18m-4 18q5 -9 11 -11'; }
    return svg(900, 560, p(scallop(450, 285, 425, 252, 34, 0), 'gr1') + p(scallop(450, 285, 372, 212, 28, .1), 'gr2') + p(scallop(450, 285, 300, 164, 22, 0), 'gr3') + ln(d, 'gr', 3), 'gsvg');
  }

  var QUILL = svg(92, 110, '<path d="M4 106C22 74 40 48 60 30" fill="none" stroke="#8a3a12" stroke-width="3" stroke-linecap="round"/><path d="M22 78C16 44 44 10 88 4C86 26 80 40 66 50L74 50C62 66 46 72 34 72L40 78C32 82 26 82 22 78Z" fill="#ff6a2b"/><path d="M22 78C34 48 56 24 88 4C86 26 80 40 66 50L74 50C62 66 46 72 34 72L40 78C32 82 26 82 22 78Z" fill="#ffa05f"/><path d="M4 106L9 92L16 97Z" fill="#3a1708"/>');

  /* ---------- the scene ---------- */
  window.Scenes = window.Scenes || {};
  window.Scenes.novel = function (el) {
    var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
    function still() { return RM && RM.matches; }
    var uid = 'novel' + Math.random().toString(36).slice(2, 7);

    var root = document.createElement('div'); root.className = 'novel-root';
    root.innerHTML =
      '<p class="novel-hint">Change a word. The book changes with it.</p>' +
      '<div class="novel-line">' + SLOTS.map(function (s, i) {
        return '<span class="novel-pre" aria-hidden="true">' + s.pre + '</span><div class="novel-slot" role="radiogroup" aria-label="' + s.label + '">' +
          s.opts.map(function (o, j) { return '<label class="novel-opt"><input type="radio" class="novel-in" name="' + uid + i + '" value="' + j + '"><span class="novel-word">' + o + (i === 1 ? '<i class="novel-punct" aria-hidden="true">,</i>' : i === 2 ? '<i class="novel-punct" aria-hidden="true">.</i>' : '') + '</span></label>'; }).join('') + '</div>';
      }).join('') + '</div>' +
      '<div class="novel-stage"><div class="novel-amb"></div><div class="novel-cam" role="img">' +
      '<div class="novel-shadow"></div><div class="novel-cover"></div><div class="novel-coverF"></div>' +
      '<div class="novel-edge novel-edgeF"></div><div class="novel-edge novel-edgeL"></div><div class="novel-edge novel-edgeR"></div>' +
      '<div class="novel-page novel-pl"><div class="novel-gwrap"></div></div>' +
      '<div class="novel-page novel-pr"><div class="novel-text"></div></div>' +
      '<div class="novel-page novel-pr novel-top novel-topR"><div class="novel-gwrap novel-gr"></div></div>' +
      '<div class="novel-page novel-pl novel-top novel-topL" hidden><div class="novel-title"></div></div>' +
      '<div class="novel-leaf" hidden></div>' +
      '<div class="novel-pop"><div class="novel-haze novel-haze1"></div><div class="novel-haze novel-haze2"></div></div>' +
      '</div><canvas class="novel-fx" aria-hidden="true"></canvas></div>' +
      '<div class="novel-bar"><button type="button" class="novel-btn novel-sur"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 7h3.5c5 0 6 10 11 10H21M3 17h3.5c2 0 3.300-1.600 4.400-3.500M13.300 9.900C14.400 8.300 15.600 7 17.500 7H21M18.500 4.200L21.300 7l-2.800 2.800M18.500 14.200l2.800 2.800-2.800 2.800" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/></svg>Surprise me</button>' +
      '<button type="button" class="novel-btn novel-go"><span class="novel-golab">Turn the page</span><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<p class="novel-note">Story and art made for this page. In the app, you start with your own idea.</p></div>' +
      '<div class="novel-sr" role="status"></div>';
    el.appendChild(root);

    function $(s) { return root.querySelector('.novel-' + s); }
    var stage = $('stage'), cam = $('cam'), pop = $('pop'), leaf = $('leaf'), topR = $('topR'), topL = $('topL'), textEl = $('text'), titleEl = $('title'), go = $('go'), golab = $('golab'), sr = $('sr'), cv = $('fx'), ctx = cv.getContext('2d');
    var gw = root.querySelectorAll('.novel-gwrap'), slots = root.querySelectorAll('.novel-slot');

    var DEPTH = { sky: [28, 430], far: [150, 230], find: [285, 340], hero: [390, 390], front: [525, 130] };
    var layers = {}, cur = [-1, -1, -1], want = [0, 0, 0], mode = 'world', wantMode = 'world', running = false, writeTok = 0, visible = false, seen = false;
    var UP = -84;

    function wait(ms) { return new Promise(function (ok) { setTimeout(ok, still() ? 0 : ms); }); }
    function sentence(a) { return 'A ' + SLOTS[0].opts[a[0]] + ' finds ' + SLOTS[1].opts[a[1]] + ', but ' + SLOTS[2].opts[a[2]] + '.'; }
    var tf = function (a) { return 'rotateX(' + a + 'deg)'; };

    function rise(n, delay) {
      if (still() || !n.animate) return;
      n.animate([{ transform: tf(-4), opacity: 0 }, { transform: tf(-34), opacity: 1, offset: .18 }, { transform: tf(-100), opacity: 1, offset: .5, easing: 'ease-in-out' }, { transform: tf(-76), offset: .7, easing: 'ease-in-out' }, { transform: tf(-88), offset: .86, easing: 'ease-in-out' }, { transform: tf(UP), opacity: 1 }], { duration: 950, delay: delay, easing: 'cubic-bezier(.3,.1,.4,1)', fill: 'backwards' });
    }
    function drop(n, delay, rm) {
      if (still() || !n.animate) { if (rm) n.remove(); else n.style.visibility = 'hidden'; return; }
      var a = n.animate([{ transform: tf(UP), opacity: 1 }, { transform: tf(-34), opacity: 1, offset: .75 }, { transform: tf(-3), opacity: 0 }], { duration: rm ? 300 : 420, delay: delay, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'forwards' });
      a.onfinish = function () { if (rm) n.remove(); else { n.style.visibility = 'hidden'; a.cancel(); } };
    }
    function mount(name, html, delay, quiet) {
      var old = layers[name], n = document.createElement('div'), D = DEPTH[name];
      n.className = 'novel-layer novel-l-' + name; n.style.top = (D[0] - D[1]) + 'px'; n.style.height = D[1] + 'px'; n.innerHTML = html;
      if (old) { if (quiet) old.remove(); else drop(old, 0, true); }
      layers[name] = n; pop.appendChild(n);
      if (quiet) { if (mode === 'read') n.style.visibility = 'hidden'; } else rise(n, delay);
      if (name === 'find') { mapNode = n.querySelector('.novel-map'); drawMap(mapNode, 1.2); }
    }
    var mapNode = null;

    function build(a, quiet) {
      var d = 0, all = cur[0] < 0;
      if (all || a[2] !== cur[2]) { root.setAttribute('data-sky', a[2]); mount('sky', SKY[a[2]](), d, quiet); d += 60; }
      if (all || a[1] !== cur[1]) { gw.forEach(function (g) { g.innerHTML = ground(a[1]); }); mount('far', FAR[a[1]](), d, quiet); mount('find', FIND[a[1]](), d + 70, quiet); mount('front', FRONT[a[1]](), d + 160, quiet); }
      if (all || a[0] !== cur[0]) mount('hero', HERO[a[0]](), d + 40, quiet);
      cur = a.slice();
      cam.setAttribute('aria-label', 'A pop-up book. ' + sentence(a));
    }

    function paintWords() {
      slots.forEach(function (s, i) {
        s.querySelectorAll('.novel-opt').forEach(function (o, j) {
          var k = (j - want[i] + 4) % 3 - 1; // -1 above, 0 in the sentence, 1 below
          o.setAttribute('data-k', k); o.firstChild.checked = k === 0;
        });
      });
    }

    /* page contents */
    function fillPages(a) {
      titleEl.innerHTML = '<div class="novel-med"><div class="novel-medin"></div></div><p class="novel-h">The ' + WHO[a[0]] + ' <span class="novel-and">and the</span> ' + WHAT[a[1]] + '</p>';
      var m = titleEl.querySelector('.novel-medin');
      ['sky', 'far', 'find', 'hero', 'front'].forEach(function (k) { var x = layers[k].cloneNode(true); x.removeAttribute('style'); x.className = 'novel-ml novel-ml-' + k; m.appendChild(x); });
      var words = STORY[a[0]][a[1]][a[2]].split(' ');
      textEl.innerHTML = '<p class="novel-chap">Chapter one</p><p class="novel-story">' + words.map(function (w, i) {
        if (!i) { var q = /^[“]/.test(w) ? 2 : 1; return '<span class="novel-w"><span class="novel-cap">' + w.slice(0, q) + '</span>' + w.slice(q) + '</span>'; }
        return '<span class="novel-w">' + w + '</span>';
      }).join(' ') + '</p><div class="novel-quill">' + QUILL + '</div><p class="novel-folio">1</p>';
    }
    function write() {
      var tok = ++writeTok, ws = textEl.querySelectorAll('.novel-w'), q = textEl.querySelector('.novel-quill'), i = 0;
      sr.textContent = STORY[cur[0]][cur[1]][cur[2]];
      if (still()) { ws.forEach(function (w) { w.classList.add('novel-on'); }); q.style.display = 'none'; return; }
      q.classList.add('novel-on');
      (function step() {
        if (tok !== writeTok) return;
        if (i >= ws.length) { q.classList.add('novel-done'); return; }
        var w = ws[i++]; w.classList.add('novel-on');
        q.style.transform = 'translate(' + (w.offsetLeft + w.offsetWidth) + 'px,' + (w.offsetTop + w.offsetHeight - 112 + (i % 2) * 5) + 'px)';
        setTimeout(step, 38 + w.textContent.length * 8 + (/[.,:?”]$/.test(w.textContent) ? 110 : 0));
      })();
    }

    /* a bending sheet made of hinged strips */
    var NST = 9, SW = 450 / NST, strips = [];
    function makeLeaf() {
      leaf.innerHTML = ''; strips = []; var host = leaf, i;
      for (i = 0; i < NST; i++) {
        var s = document.createElement('div'); s.className = 'novel-strip'; s.style.left = (i ? SW : 0) + 'px'; s.style.width = SW + 'px';
        var a = document.createElement('div'); a.className = 'novel-face novel-page'; var b = document.createElement('div'); b.className = 'novel-face novel-back novel-page';
        var ai = document.createElement('div'); ai.className = 'novel-slice novel-prs'; ai.style.left = -i * SW + 'px'; ai.appendChild(topR.firstChild.cloneNode(true));
        var bi = document.createElement('div'); bi.className = 'novel-slice novel-pls'; bi.style.left = -(NST - 1 - i) * SW + 'px'; bi.appendChild(titleEl.cloneNode(true));
        var sa = document.createElement('div'), sb = document.createElement('div'); sa.className = sb.className = 'novel-shade'; a.appendChild(ai); b.appendChild(bi); a.appendChild(sa); b.appendChild(sb);
        s.appendChild(a); s.appendChild(b); host.appendChild(s); strips.push([s, sa, sb]); host = s;
      }
    }
    function setLeaf(t) {
      var bend = Math.sin(Math.PI * t), base = -180 * t, i, ang = 0;
      for (i = 0; i < NST; i++) {
        var a = i ? bend * 8.5 * (1 - i / NST * .5) * Math.cos(Math.PI * Math.max(0, t - .55)) : base - bend * 24;
        ang += a; strips[i][0].style.transform = 'rotateY(' + a.toFixed(2) + 'deg)';
        var l = Math.abs(Math.cos(ang * Math.PI / 180));
        strips[i][1].style.opacity = ((1 - l) * .5).toFixed(3); strips[i][2].style.opacity = ((1 - l) * .34).toFixed(3);
      }
    }
    function turn(dir) {
      if (still()) return Promise.resolve();
      makeLeaf(); setLeaf(dir > 0 ? 0 : 1); leaf.hidden = false;
      return new Promise(function (ok) {
        var t0 = null, D = 1150;
        (function step(now) {
          if (now != null) { if (t0 == null) t0 = now; var x = Math.min(1, (now - t0) / D), e = x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; setLeaf(dir > 0 ? e : 1 - e); if (x >= 1) { ok(); return; } }
          requestAnimationFrame(step);
        })();
      });
    }
    var ORDER = ['front', 'hero', 'find', 'far', 'sky'];
    async function forward() {
      fillPages(cur); setGo(true); root.classList.add('novel-folding');
      ORDER.forEach(function (k, i) { drop(layers[k], i * 45, false); });
      await wait(430); mode = 'read'; aim(); pop.style.visibility = 'hidden';
      var p1 = turn(1); topR.hidden = true; await p1;
      topL.hidden = false; leaf.hidden = true; leaf.innerHTML = '';
      if (wantMode === 'read' && same(want, cur)) write();
    }
    async function back() {
      writeTok++; setGo(false); build(want, true);
      mode = 'world'; aim();
      var p1 = turn(-1); topL.hidden = true; await p1;
      topR.hidden = false; leaf.hidden = true; leaf.innerHTML = '';
      root.classList.remove('novel-folding'); popAll();
    }
    function popAll() { pop.style.visibility = ''; ORDER.slice().reverse().forEach(function (k, i) { layers[k].style.visibility = ''; rise(layers[k], i * 75); }); }
    function same(a, b) { return a.join() === b.join(); }
    async function sync() {
      if (running) return; running = true;
      try {
        while (true) {
          if (mode === 'read' && (wantMode === 'world' || !same(want, cur))) await back();
          else if (mode === 'world' && !same(want, cur)) { build(want, false); }
          else if (mode === 'world' && wantMode === 'read') await forward();
          else break;
        }
      } finally { running = false; }
    }
    function setGo(read) { golab.textContent = read ? 'Back to pop-up' : 'Turn the page'; go.classList.toggle('novel-isback', read); }
    function pick(a) { want = a; wantMode = 'world'; paintWords(); root.classList.add('novel-used'); sr.textContent = sentence(a); sync(); }

    slots.forEach(function (s, i) { s.addEventListener('change', function (e) { var a = want.slice(); a[i] = +e.target.value; pick(a); }); });
    $('sur').addEventListener('click', function () {
      var a, n = 0; do { a = [0, 1, 2].map(function () { return Math.floor(Math.random() * 3); }); n = a.filter(function (v, i) { return v !== want[i]; }).length; } while (n < 2);
      pick(a);
    });
    go.addEventListener('click', function () { root.classList.add('novel-used'); wantMode = wantMode === 'read' ? 'world' : 'read'; if (wantMode === 'world') writeTok++; sync(); });

    /* camera */
    var W = 0, H = 0, small = false, C = { x: 0, y: 0, s: 1, t: 68, yaw: 0, dx: 0 }, T = { x: 0, y: 0, s: 1, t: 68, dx: 0 }, V = {}, ptr = [0, 0], idle = 1;
    function aim(jump) {
      if (mode === 'world') { T.t = small ? 57 : 71; T.s = Math.min(W / 1050, H / (small ? 585 : 622)); T.y = H * (small ? .675 : .7); T.dx = 0; }
      else if (small) { T.t = 9; T.s = Math.min(W / 480, H / 590); T.y = H * .5; T.dx = -225; }
      else { T.t = 18; T.s = Math.min(W / 960, H / 615); T.y = H * .485; T.dx = 0; }
      T.x = W / 2;
      if (jump || still()) { for (var k in T) C[k] = T[k]; V = {}; put(); }
    }
    function put(sx, sy) { cam.style.transform = 'translate3d(' + C.x.toFixed(2) + 'px,' + C.y.toFixed(2) + 'px,0) scale(' + C.s.toFixed(4) + ') rotateX(' + (C.t + (sy || 0)).toFixed(2) + 'deg) rotateZ(' + (C.yaw || 0).toFixed(2) + 'deg) translate3d(' + C.dx.toFixed(1) + 'px,0,0)'; }
    function size() {
      W = stage.clientWidth; H = stage.clientHeight; small = W < 620; var d = Math.min(1.5, window.devicePixelRatio || 1);
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); seed(); aim(true);
    }
    var drag = null;
    root.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse') { var b = stage.getBoundingClientRect(); ptr = [Math.max(-1, Math.min(1, (e.clientX - b.left) / b.width * 2 - 1)), Math.max(-1, Math.min(1, (e.clientY - b.top) / b.height * 2 - 1))]; idle = 0; }
      else if (drag) { ptr[0] = Math.max(-1.3, Math.min(1.3, drag[1] + (e.clientX - drag[0]) / 130)); idle = 0; }
    }, { passive: true });
    stage.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') drag = [e.clientX, ptr[0]]; }, { passive: true });
    ['pointerup', 'pointercancel'].forEach(function (k) { window.addEventListener(k, function () { drag = null; }, { passive: true }); });
    root.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { ptr = [0, 0]; idle = 1; } });

    /* dust, rain, sparks */
    var dust = [], sparks = [];
    function R(a, b) { return a + Math.random() * (b - a); }
    function seed() { var i; dust = []; sparks = []; for (i = 0; i < (small ? 34 : 64); i++) dust.push([Math.random(), Math.random(), R(.5, 1), R(0, 6)]); for (i = 0; i < (small ? 12 : 22); i++) sparks.push([R(-.5, .5), Math.random(), R(.6, 1.5), R(0, 6)]); }
    function fx(dt, t) {
      ctx.clearRect(0, 0, W, H); var i, q, x, y, k = cur[2], wo = mode === 'world' ? 1 : .35, bw = Math.min(W, 900 * T.s * 1.05), x0 = (W - bw) / 2;
      if (k === 1) { ctx.strokeStyle = 'rgba(190,240,232,' + .34 * wo + ')'; ctx.lineWidth = 1.3; ctx.beginPath(); }
      for (i = 0; i < dust.length; i++) {
        q = dust[i];
        if (k === 1) { q[1] += dt * 1.35 * q[2]; if (q[1] > 1) { q[1] = 0; q[0] = Math.random(); } x = x0 + q[0] * bw - q[1] * 34; y = q[1] * H * .86; ctx.moveTo(x, y); ctx.lineTo(x - 3.500 * q[2], y + 15 * q[2]); }
        else {
          q[1] += dt * (k ? -.035 : .05) * q[2]; if (q[1] > 1) q[1] = 0; if (q[1] < 0) q[1] = 1;
          x = x0 + q[0] * bw + Math.sin(t * .6 + q[3]) * 12; y = q[1] * H * .9;
          ctx.globalAlpha = wo * Math.sin(q[1] * Math.PI) * (.35 + .4 * Math.sin(t * 1.8 + q[3])); if (ctx.globalAlpha < 0) continue;
          ctx.fillStyle = k ? '#ffe3a0' : '#efe8ff'; ctx.beginPath(); ctx.arc(x, y, q[2] * (small ? 1.2 : 1.7), 0, 7); ctx.fill();
        }
      }
      if (k === 1) ctx.stroke();
      ctx.fillStyle = '#ffb45e';
      for (i = 0; i < sparks.length; i++) {
        q = sparks[i]; q[1] += dt * .13 * q[2]; if (q[1] > 1) { q[1] = 0; q[0] = R(-.5, .5); }
        x = W / 2 + q[0] * bw * .8 * (1 + q[1] * .25) + Math.sin(t + q[3]) * 9; y = H * .9 - q[1] * H * .8;
        ctx.globalAlpha = Math.sin(q[1] * Math.PI) * .85 * wo; ctx.beginPath(); ctx.arc(x, y, q[2] * (small ? 1.1 : 1.6), 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    var last = 0, raf = 0, tick = 0, sx = 0, sy = 0;
    function frame(now) {
      raf = 0; if (!visible) return;
      var dt = Math.max(.001, Math.min(.04, (now - last) / 1000 || .016)), t = now / 1000, k; last = now; tick++;
      for (k in T) { var v = V[k] || 0; v += ((T[k] - C[k]) * 34 - v * 11.5) * dt; V[k] = v; C[k] += v * dt; }
      var amp = mode === 'world' ? 1 : .2, tx = (idle ? Math.sin(t * .5) * .42 : ptr[0]) * (small ? -8 : -11) * amp, ty = (idle ? Math.sin(t * .37) * .3 : ptr[1]) * -4 * amp;
      sx += (tx - sx) * Math.min(1, dt * 5); sy += (ty - sy) * Math.min(1, dt * 5); C.yaw = sx; put(sx, sy);
      if (mapNode && mode === 'world' && tick % 2) drawMap(mapNode, t);
      fx(dt, t); raf = requestAnimationFrame(frame);
    }
    function wake() { if (visible && !raf && !still()) { last = performance.now(); raf = requestAnimationFrame(frame); } }

    paintWords(); build(want, true); size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(stage); else window.addEventListener('resize', size);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      visible = es[es.length - 1].isIntersecting; root.classList.toggle('novel-off', !visible);
      if (visible && !seen) { seen = true; if (mode === 'world' && !running) popAll(); }
      wake();
    }, { threshold: .15 }).observe(stage); else { visible = true; wake(); }
    if (RM && RM.addEventListener) RM.addEventListener('change', function () { aim(true); if (still()) ctx.clearRect(0, 0, W, H); else wake(); });
  };
})();
