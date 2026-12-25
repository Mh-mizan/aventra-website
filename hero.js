// Hero: one swarm of light that becomes a QR code, a book and an eclipse. Raw WebGL, no library.
window.Hero = function (cv, onChange) {
  const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  const small = innerWidth < 760, N = small ? 11000 : 21000, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let cur = 0;
  if (!gl) { cv.style.display = 'none'; return { go(i) { cur = i; onChange(i) }, get index() { return cur } } }
  const R = Math.random, TAU = Math.PI * 2, mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  function book() {
    const p = new Float32Array(N * 3), c = new Float32Array(N * 4), hot = [1, .34, .08], gold = [1, .72, .3], cream = [1, .93, .8];
    const words = Array.from({ length: 60 }, () => .05 + R() * .09);
    for (let i = 0; i < N; i++) {
      const k = R(); let x, y, z, col, s = 1, lift = u => .3 * Math.sin(Math.PI * Math.pow(Math.abs(u), .62)) - .1 * Math.abs(u);
      if (k < .5) { // printed lines
        const row = Math.floor(R() * 13), side = R() < .5 ? -1 : 1; let u = .1 + R() * .78;
        const w = words[(row * 3 + (side > 0 ? 7 : 0)) % 60]; if ((u / w) % 1 > .8) u -= w * .2; if (row === 12) u = .1 + u * .5;
        x = side * u * 1.12; z = -.62 + row * .103 + (R() - .5) * .018; y = lift(u) + .006; col = mixc(gold, cream, R()); s = 1.05
      } else if (k < .72) { // page edges and stacked leaves
        const u = R() * 2 - 1, layer = Math.floor(R() * 6), e = R();
        if (e < .5) { x = u * 1.2; z = .78 * (R() < .8 ? 1 : -1) } else { x = 1.2 * (R() < .5 ? -1 : 1); z = (R() * 2 - 1) * .78 }
        y = lift(x / 1.2) - layer * .035; col = mixc(hot, gold, R()); s = .85
      } else if (k < .78) { x = (R() - .5) * .03; z = (R() * 2 - 1) * .78; y = -.05 + R() * .05; col = hot; s = 1 }
      else if (k < .96) { // story rising from the spine
        const t = Math.pow(R(), .8), a = t * 7.5 + (i % 3) * TAU / 3, r = .08 + t * .52;
        x = Math.sin(a) * r + (R() - .5) * .07; z = Math.cos(a) * r * .7 + (R() - .5) * .07; y = .02 + t * 1.35; col = mixc(cream, hot, t * .9); s = 1.35 - t * .5
      } else { x = (R() - .5) * 3; z = (R() - .5) * 2; y = R() * 1.7 - .1; col = gold; s = .7 }
      p.set([x, y - .42, z], i * 3); c.set([...col, s], i * 4)
    } return { p, c }
  }
  function moon() {
    const p = new Float32Array(N * 3), c = new Float32Array(N * 4), pale = [.93, .91, .86], blue = [.25, .5, 1];
    for (let i = 0; i < N; i++) {
      const k = R(), a = R() * TAU; let x, y, z, col, s;
      if (k < .4) { const r = 1.08 + (R() + R() - 1) * .05, q = .5 + .5 * Math.cos(a - .7); x = Math.cos(a) * r; y = Math.sin(a) * r; z = (R() - .5) * .07; col = mixc([.6, .62, .68], [1, .98, .92], q); s = .9 + q * .55 }
      else if (k < .84) { const h = R() * 2 - 1, q = Math.sqrt(1 - h * h), r = .8; let nx = q * Math.cos(a), nz = q * Math.sin(a); const lit = Math.max(0, nx * .86 + h * .2 + nz * .1); x = nx * r + .06; y = h * r; z = nz * r; const cr = .8 + .2 * Math.sin(nx * 9 + h * 7) * Math.sin(nz * 8); col = pale.map(v => v * (.16 + lit * cr * 1.5)); s = 1.05 }
      else { const r = 1.2 + Math.pow(R(), 2) * 1.3; x = Math.cos(a) * r; y = Math.sin(a) * r * .96; z = (R() - .5) * 1; col = mixc(pale, blue, R()).map(v => v * .55); s = .6 }
      p.set([x, y, z], i * 3); c.set([...col, s], i * 4)
    } return { p, c }
  }
  function code() {
    const p = new Float32Array(N * 3), c = new Float32Array(N * 4), q = qrcode(0, 'M'); q.addData('https://aventralabsltd.com'); q.make();
    const n = q.getModuleCount(), cells = []; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) cells.push([x, y]);
    const stops = [[1, .45, .12], [1, .22, .55], [.55, .28, 1], [.13, .52, 1]], u = 2.05 / n;
    for (let i = 0; i < N; i++) {
      const [x, y] = cells[i % cells.length], fx = R(), fy = R(), t = Math.min(2.999, (x + y) / (2 * n) * 3), j = Math.floor(t), eye = (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
      const col = mixc(stops[j], stops[j + 1], t - j), front = R();
      p.set([(x + .06 + fx * .88 - n / 2) * u, (n / 2 - y - .06 - fy * .88) * u, front < .72 ? .1 : .1 - R() * (eye ? .3 : .2)], i * 3);
      c.set([...col.map(v => v * (front < .72 ? 1 : .4)), 1], i * 4)
    } return { p, c }
  }
  const shapes = [code(), book(), moon()], dust = { p: new Float32Array(N * 3), c: new Float32Array(N * 4) };
  for (let i = 0; i < N; i++) { const a = R() * TAU, r = 1 + R() * 3; dust.p.set([Math.cos(a) * r, (R() - .5) * 3, Math.sin(a) * r], i * 3); dust.c.set([.4, .35, .5, .5], i * 4) }
  const seeds = new Float32Array(N * 3).map(R);

  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `
attribute vec3 a,b,s;attribute vec4 ca,cb;uniform float m,t,asp,dpr,sc,burst,live;uniform vec2 rot,off,mouse;varying vec4 v;
void main(){
 float d=clamp(m*1.7-s.x*.7,0.,1.);d=d*d*(3.-2.*d);float mid=sin(d*3.14159);
 vec3 p=mix(a,b,d);
 float an=mid*(1.6+s.y*2.2);p.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*p.xz;
 p+=mid*(s-.5)*vec3(1.5,1.7,1.5);
 p+=live*.012*vec3(sin(t*1.3+s.x*40.),cos(t*1.1+s.y*40.),sin(t+s.z*40.));
 p*=1.+burst*(.25+s.y*1.1);
 float cy=cos(rot.x),sy=sin(rot.x);p.xz=mat2(cy,sy,-sy,cy)*p.xz;
 float cx=cos(rot.y),sx=sin(rot.y);p.yz=mat2(cx,sx,-sx,cx)*p.yz;
 float w=3.9-p.z;vec2 q=p.xy*sc*3.4/w;q.x/=asp;q+=off;
 vec2 g=(q-mouse)*vec2(asp,1.);float l=length(g);q+=normalize(g+1e-5)/vec2(asp,1.)*.13*exp(-l*l*26.);
 gl_Position=vec4(q,0.,1.);v=mix(ca,cb,d);v.rgb*=(.78+.22*sin(t*2.+s.z*60.)*live)*clamp(1.45-w*.115,.35,1.2);
 gl_PointSize=v.a*dpr*sc*(2.6+s.z*1.9+mid*1.2)*3.9/w*2.1;v.a=1.;
}`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.0,d);k=k*k*.75+smoothstep(.45,.2,d)*.5;gl_FragColor=vec4(v.rgb*k,k*.0);}`));
  gl.linkProgram(pr); gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b };
  for (const s of [...shapes, dust]) { s.bp = buf(s.p); s.bc = buf(s.c) } const bs = buf(seeds);
  const at = (n, b, k) => { const l = gl.getAttribLocation(pr, n); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 0, 0) };
  const U = {}; for (const n of ['m', 't', 'asp', 'dpr', 'sc', 'burst', 'live', 'rot', 'off', 'mouse']) U[n] = gl.getUniformLocation(pr, n);
  const pose = [[-.42, .16], [.45, .5], [-.35, .08]];
  let from = dust, to = shapes[0], m = still ? 1 : 0, W, H, d, yaw = pose[0][0], pit = pose[0][1], dy = 0, dp = 0, vy = 0, burst = 0, mx = 9, my = 9, tx = 9, ty = 9, drag = null, vis = true, last = 0, queue = null, raf = 0;
  const bind = () => { at('a', from.bp, 3); at('b', to.bp, 3); at('ca', from.bc, 4); at('cb', to.bc, 4); at('s', bs, 3) }; bind();
  const size = () => { d = Math.min(devicePixelRatio || 1, 1.75); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; gl.viewport(0, 0, cv.width, cv.height); if (still) draw(0) };
  function draw(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    if (!still) { m = Math.min(1, m + dt / 2); burst *= Math.pow(.02, dt); if (!drag) { dy += vy * dt; vy *= Math.pow(.1, dt); dy *= Math.pow(.55, dt); dp *= Math.pow(.4, dt) } mx += (tx - mx) * Math.min(1, dt * 9); my += (ty - my) * Math.min(1, dt * 9) }
    if (m >= 1 && queue != null) { const q = queue; queue = null; start(q) }
    const P = pose[cur]; yaw += (P[0] - yaw) * Math.min(1, dt * 2.2); pit += (P[1] - pit) * Math.min(1, dt * 2.2);
    if (still) { yaw = P[0]; pit = P[1]; dy = dp = 0 } const wide = W > 900, tight = !wide && H < 820, t = now / 1000;
    gl.uniform1f(U.m, m); gl.uniform1f(U.t, t); gl.uniform1f(U.asp, W / H); gl.uniform1f(U.dpr, d); gl.uniform1f(U.live, still ? 0 : 1); gl.uniform1f(U.burst, burst);
    gl.uniform1f(U.sc, wide ? Math.min(.62, W / H * .36) : Math.min(.4, W / H * (tight ? .66 : .78))); gl.uniform2f(U.off, wide ? .42 : 0, wide ? .02 : tight ? .48 : .4);
    gl.uniform2f(U.rot, yaw + dy + (still ? 0 : Math.sin(t * .45) * .22), pit + dp); gl.uniform2f(U.mouse, mx, my);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N); if (vis && !still) raf = requestAnimationFrame(draw)
  }
  function start(i) { from = shapes[cur]; cur = i; to = shapes[i]; m = still ? 1 : 0; bind(); onChange(i); if (still) draw(0) }
  const nx = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2] };
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 }; cv.setPointerCapture(e.pointerId) });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || drag) [tx, ty] = nx(e); if (mx > 5) { mx = tx; my = ty } if (drag) { const ax = e.clientX - drag.x, ay = e.clientY - drag.y; dy += ax * .008; vy = ax * .25; dp = Math.max(-.7, Math.min(.7, dp + (e.pointerType === 'mouse' ? ay * .005 : 0))); drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(ax) + Math.abs(ay) } });
  const up = e => { if (drag && drag.moved < 6 && e.type === 'pointerup') burst = 1; drag = null; if (e.pointerType !== 'mouse') tx = ty = 9 };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => { if (!drag) tx = ty = 9 });
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(draw) }).observe(cv);
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vis = false; cv.style.opacity = 0 });
  addEventListener('resize', size); size(); onChange(0); if (!raf) raf = requestAnimationFrame(draw);
  return { go(i) { queue = null; if (i === cur) { burst = .8; onChange(i); return } if (m < .75) { queue = i; onChange(i) } else start(i) }, get index() { return cur } }
};
