{
const $ = i => document.getElementById(i), S = 'https://apps.apple.com/us/app/id', G = 'https://sites.google.com/view/';
// APPS: edit words, prices, ratings or links here.
const APPS = [
  { id: 'novelai', k: 'novel', n: 'NovelAI', c: '#ff6a2b', line: 'Bring one idea. NovelAI turns it into a story, or a book that grows chapter by chapter.', h: 'Every story starts with “what if”.', l: 'Type an idea, pick a genre and watch it become a story. Then rewrite it, continue it and make it yours. Try it with the book below.', u: S + '6748270137', r: '4.2 stars from 114 ratings. iPhone, iOS 15.6 or later.', p: G + 'novelaiprivacypolicy/home', t: G + 'novelai-termsofuse/home',
    f: [['Stories from one idea', 'Choose a genre and a length, and get a complete short story.'], ['Books that grow', 'Start with a title and a description, then add chapters as you go.'], ['Edit by chatting', 'Ask for a new ending, a braver hero or a darker scene without starting over.'], ['Poems and lyrics', 'Give it a mood or a memory and choose a style.'], ['Your own characters', 'Describe someone, or pick from the library, and put them in a story.'], ['Listen and share', 'Hear it read aloud, change the look, then save the story as text, a picture of the page or a PDF.']],
    m: ['Free to download, with limited free creations.', [['Weekly', '$4.99'], ['Monthly', '$9.99'], ['Yearly', '$49.99']]], q: ['…very useful to get a new piece started whenever inspiration hits', 'Aonishki, US App Store'] },
  { id: 'lessphone', k: 'less', n: 'LessPhone', c: '#cfd6ea', line: 'Your phone, without the noise. LessPhone turns your apps into a calm list of words and puts a breath before the scroll.', h: 'Your phone, only quieter.', l: 'Keep the apps you need as a calm list of words. Lock the ones that pull you in. Hold the button below and feel the difference.', u: S + '6738393609', r: '4.8 stars from 60 ratings. iPhone, iOS 17.6 or later.', p: G + 'lessphone/home', t: G + 'terms-lessphone/home',
    f: [['Words, not icons', 'See your essential apps as plain text in a Home Screen widget.'], ['Lock what distracts you', 'Always, on a schedule, or after a daily time limit.'], ['Breathe to unlock', 'A short breathing exercise comes before a locked app opens.'], ['Lock Screen widgets', 'See favorite apps or tasks at a glance.'], ['Cycle', 'Set tasks that repeat and look back at what you finished.'], ['To Do', 'Keep a simple checklist where you can see it.']],
    m: ['Free to download, with a Pro upgrade.', [['Monthly', '$2.99'], ['Yearly', '$9.99'], ['Lifetime', '$14.99']]] },
  { id: 'qrmaker', k: 'qr', n: 'QR Maker', c: '#5b7bff', line: 'QR codes people want to scan. Style the dots, add your colors and put it on a poster.', h: 'Make the square worth scanning.', l: 'Your link, your colors, your poster. Design one here right now, then point your camera at it.', u: S + '6480269610', r: '4.6 stars from 156 ratings. iPhone, iOS 17 or later.', p: G + 'scannr-privacy', t: G + 'scannr-terms',
    f: [['Templates and styling', 'Start from a ready template, then set the colors, dots, eyes and logo.'], ['Poster Maker', 'Pick from 120+ poster templates for menus, sales and reviews.'], ['AI QR Art', 'Enter a link and describe a style to get an artistic code.'], ['QR Decorator', 'Scan an old, plain code and give it a new look.'], ['Digital vCard', 'Share your contact details with one scan.'], ['Scanner and barcodes', 'Scan one code or a batch, or create EAN, UPC and Code 128 barcodes.']],
    m: ['Free to download, with a Premium upgrade.', [['Weekly', '$3.99'], ['Yearly', '$19.99']]], q: ['The interface is simple and intuitive, making it perfect for anyone.', 'Sajid shanta, US App Store'] }];
// ORDER: the order the apps appear in everywhere. Hero shapes in hero.js and the glow list below follow it.
const ORDER = ['qrmaker', 'novelai', 'lessphone'];
APPS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('apps').innerHTML = APPS.map((a, i) => `<section class="app wrap" id="${a.id}" data-i="${i}" style="--c:${a.c}"><div class="open"><div><div class="name"><img src="img/${a.k}-icon.jpg" width="58" height="58" alt="">${a.n}</div><h2>${a.h}</h2></div><div><p class="lead">${a.l}</p><a class="btn" href="${a.u}">Get it on the App Store ${arrow}</a><p class="rate">${a.r}</p></div></div>
<div data-scene="${a.k}"></div>
<div class="more"><div class="fan">${a.f.map((f, j) => `<img src="img/${a.k}-${j + 1}.jpg" width="458" height="992" loading="lazy" draggable="false" alt="${a.n} screen: ${f[0]}">`).join('')}</div><ul class="feat">${a.f.map((f, j) => `<li><button aria-expanded="${!j}">${f[0]}</button><div><p>${f[1]}</p></div></li>`).join('')}</ul></div>
${a.q ? `<blockquote class="quote">“${a.q[0]}”<cite>${a.q[1]}</cite></blockquote>` : ''}<div class="cost"><p>${a.m[0]}</p>${a.m[1].map(m => `<span>${m[0]}<b>${m[1]}</b></span>`).join('')}</div></section>`).join('');
$('trio').innerHTML = APPS.map(a => `<a href="${a.u}" style="--c:${a.c}"><img src="img/${a.k}-icon.jpg" width="276" height="276" loading="lazy" alt="">${a.n}<span>Get it</span></a>`).join('');
$('pol').innerHTML = '<div><b>Website</b><a href="privacy.html">Website privacy policy</a><a href="terms.html">Website terms of use</a><a href="mailto:info@aventralabsltd.com">info@aventralabsltd.com</a></div>' + APPS.map(a => `<div><b>${a.n}</b><a href="${a.p}">Privacy policy</a><a href="${a.t}">Terms of use</a></div>`).join('');
for (const el of document.querySelectorAll('[data-scene]')) { try { window.Scenes[el.dataset.scene](el) } catch (e) { console.error(el.dataset.scene, e) } }

// each feature has its own screen: tap a line, tap a side phone, or swipe the phones
for (const more of document.querySelectorAll('.more')) {
  const fan = more.querySelector('.fan'), pics = [...fan.children], rows = [...more.querySelectorAll('.feat button')], n = pics.length; let cur = 0, x0 = null;
  const show = i => { cur = (i + n) % n; rows.forEach((b, j) => b.setAttribute('aria-expanded', j === cur)); pics.forEach((p, j) => { let d = j - cur; if (d > n / 2) d -= n; if (d <= -n / 2) d += n; p.dataset.d = Math.abs(d); p.style.setProperty('--d', d); p.setAttribute('aria-hidden', d !== 0) }) };
  rows.forEach((b, j) => b.addEventListener('click', () => show(j)));
  fan.addEventListener('pointerdown', e => { x0 = e.clientX });
  fan.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 36) return show(cur + (dx < 0 ? 1 : -1)); const r = fan.getBoundingClientRect(), side = (e.clientX - r.left) / r.width - .5; if (Math.abs(side) > .2) show(cur + (side > 0 ? 1 : -1)) });
  fan.addEventListener('pointercancel', () => { x0 = null }); show(0);
}
for (const f of document.querySelectorAll('.fan')) f.addEventListener('pointermove', e => { const r = f.getBoundingClientRect(); f.style.setProperty('--rx', ((e.clientX - r.left) / r.width - .5) * 22 + 'deg'); f.style.setProperty('--ry', (.5 - (e.clientY - r.top) / r.height) * 12 + 'deg') });

// the room takes the colour of the app in view
const room = document.querySelector('.room'), glow = ['radial-gradient(70% 70% at 90% 25%,#2f6bff3d,transparent 70%),radial-gradient(70% 60% at 0% 90%,#c22f8a38,transparent 70%)', 'radial-gradient(90% 70% at 85% 20%,#ff5a1a3d,transparent 70%),radial-gradient(70% 60% at 0% 100%,#8a1f0b40,transparent 70%)', 'radial-gradient(70% 70% at 50% 35%,#a9b6df2b,transparent 70%),radial-gradient(60% 50% at 100% 100%,#1c3a8c30,transparent 70%)'];
room.innerHTML = glow.map(g => `<i style="background:${g}"></i>`).join('');
const light = i => [...room.children].forEach((x, j) => x.classList.toggle('on', i === j));

const pick = $('pick'); let hero, timer, top = true;
pick.innerHTML = APPS.map((a, i) => `<button data-i="${i}" style="--c:${a.c}"><img src="img/${a.k}-icon.jpg" width="46" height="46" alt="">${a.n}</button>`).join('');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, auto = () => { clearTimeout(timer); if (pick.classList.contains('auto')) timer = setTimeout(() => { if (top && !document.hidden) hero.go((hero.index + 1) % 3); else auto() }, 7000) }, stop = () => { pick.classList.remove('auto'); clearTimeout(timer) };
if (!still) pick.classList.add('auto');
hero = Hero($('swarm'), i => { const a = APPS[i];[...pick.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j)); $('line').innerHTML = `<span>${a.line}</span>`; $('meet').href = '#' + a.id; $('meet').innerHTML = `Play with ${a.n} <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M3 9l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`; $('meet').style.setProperty('--c', a.c); if (top) light(i); auto() });
pick.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stop(); hero.go(+b.dataset.i) } });
$('swarm').addEventListener('pointerdown', stop);

document.querySelector('nav').insertAdjacentHTML('afterbegin', APPS.map(a => `<a class="ico" href="#${a.id}" aria-label="${a.n}"><img src="img/${a.k}-icon.jpg" width="32" height="32" alt=""></a>`).join(''));
const links = document.querySelectorAll('nav a'), io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { const i = e.target.dataset.i; top = e.target.className === 'hero'; if (top || i) light(top ? hero.index : +i); links.forEach(l => l.hash === '#' + e.target.id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')) } }, { rootMargin: '-45% 0px -50%' });
for (const s of document.querySelectorAll('.hero,.app,.help')) io.observe(s);
const bar = () => document.querySelector('header').classList.toggle('in', scrollY > 40); addEventListener('scroll', bar, { passive: true }); bar();
}
