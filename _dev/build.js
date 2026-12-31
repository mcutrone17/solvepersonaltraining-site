import fs from 'fs';
import { CSS } from './src/theme.js';
import { PAGES, NAV, BIZ, IMG, page, mobileCta } from './src/shell.js';
import { setReviewData } from './src/blocks.js';

// ---------------------------------------------------------------
// Live Google reviews, baked in at build time.
// fetch-reviews.mjs writes reviews.json; if it isn't there (no API key,
// local build, API hiccup) we fall back to clearly-labelled samples.
// This runs BEFORE the page modules are imported, because each one
// renders its body at import time.
// ---------------------------------------------------------------
if (fs.existsSync('reviews.json')) {
  try {
    const r = JSON.parse(fs.readFileSync('reviews.json', 'utf8'));
    if (r.reviews?.length) {
      setReviewData({
        live: true,
        rating: r.rating,
        count: r.userRatingCount,
        reviews: r.reviews.map((x) => ({
          author: x.author, rating: x.rating, text: x.text, when: x.when,
        })),
      });
      const age = Math.round((Date.now() - new Date(r.fetchedAt)) / 36e5);
      console.log(`✓ reviews: ${r.reviews.length} live from Google · ${r.rating}★ / ${r.userRatingCount} ratings · fetched ${age}h ago`);
    }
  } catch (e) {
    console.warn(`⚠ reviews.json unreadable (${e.message}) — using samples`);
  }
} else {
  console.log('· reviews: no reviews.json — summary line only, no cards (run fetch-reviews.mjs with an API key)');
}

const [{ default: home, PAGE: pHome }, { default: semi, PAGE: pSemi },
       { default: one, PAGE: pOne }, { default: nutri, PAGE: pNutri },
       { default: about, PAGE: pAbout }, { default: contact, PAGE: pContact },
       { BLOG_PAGES }] = await Promise.all([
  import('./src/home.js'), import('./src/semi.js'), import('./src/one.js'),
  import('./src/nutri.js'), import('./src/about.js'), import('./src/contact.js'),
  import('./src/blog.js'),
]);

const out = 'dist';
fs.mkdirSync(out, { recursive: true });

// Self-hosted imagery: anything in assets/ is published to dist/images/.
if (fs.existsSync('assets')) {
  const files = fs.readdirSync('assets').filter((f) => !f.startsWith('.') && !f.endsWith('.md'));
  if (files.length) {
    fs.mkdirSync(`${out}/images`, { recursive: true });
    files.forEach((f) => fs.copyFileSync(`assets/${f}`, `${out}/images/${f}`));
    // Browsers request /favicon.ico from the site root regardless of <link> tags.
    if (files.includes('favicon.ico')) fs.copyFileSync('assets/favicon.ico', `${out}/favicon.ico`);
    console.log(`· images: ${files.length} self-hosted from assets/`);
  } else {
    console.log('· images: assets/ is empty — using remote fallbacks (see IMAGE-MANIFEST.md)');
  }
}

// ---------------------------------------------------------------
// 1. Multi-page build (one file per page) — for the dev handover
// ---------------------------------------------------------------
const META = { home: pHome, semi: pSemi, one: pOne, nutri: pNutri, about: pAbout, contact: pContact };
const html = { home, semi, one, nutri, about, contact };
// Blog index + one page per article, rendered through the same shell.
for (const bp of BLOG_PAGES) { META[bp.key] = bp; html[bp.key] = page(bp); }
console.log(`· blog: ${BLOG_PAGES.length} pages (index + ${BLOG_PAGES.length - 1} articles)`);

for (const [k, doc] of Object.entries(html)) {
  const f = `${out}/${PAGES[k].file}`;
  fs.writeFileSync(f, doc);
  for (const m of doc.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { console.error(`  ✗ BAD JSON-LD in ${f}: ${e.message}`); process.exitCode = 1; }
  }
}

// ---------------------------------------------------------------
// 1a. dist/_dev — the source tree, refreshed on every build.
// It used to be copied by hand and silently went stale (it was still
// carrying the old contact email a rebuild after that changed). Now it
// can't drift: it's wiped and re-copied from source each time.
// ---------------------------------------------------------------
{
  const dev = `${out}/_dev`;
  fs.rmSync(dev, { recursive: true, force: true });
  fs.mkdirSync(dev, { recursive: true });
  const items = ['src', 'assets', 'netlify', 'build.js', 'netlify.toml',
    'fetch-reviews.mjs', 'verify.mjs', 'mobile-check.mjs', 'IMAGE-MANIFEST.md'];
  let n = 0;
  for (const it of items) {
    if (!fs.existsSync(it)) continue;
    fs.cpSync(it, `${dev}/${it}`, { recursive: true });
    n++;
  }
  console.log(`· _dev: ${n} source items refreshed`);
}

// ---------------------------------------------------------------
// 1b. /thanks — where Netlify lands a form POST when JS didn't run.
// With JS the visitor never leaves the contact page (see solveSubmit),
// so this only ever shows for no-JS submits and bookmarked hits.
// Kept out of NAV and the sitemap, and noindexed.
// ---------------------------------------------------------------
fs.writeFileSync(`${out}/thanks.html`, page({
  key: 'thanks',
  title: `Thanks — we’ve got it | ${BIZ.name}`,
  description: 'Your enquiry has been received. We’ll be in touch shortly to book your free consultation.',
  canonical: `${BIZ.origin}/thanks`,
  noindex: true,
  body: `
<section class="phero" style="padding-top:clamp(3rem,2rem + 6vw,6rem)">
  <div class="wrap" style="text-align:center;max-width:640px">
    <p class="eyebrow" style="justify-content:center">Enquiry received</p>
    <h1 style="font-size:clamp(2rem,1.5rem + 2.4vw,3rem)">Thanks — that’s come through.</h1>
    <p class="lede">We’ll be in touch shortly to book your free 45-minute consultation.
      If it’s urgent, call <a href="${BIZ.phoneHref}">${BIZ.phone}</a>.</p>
    <div class="btn-row" style="justify-content:center;margin-top:1.6rem">
      <a class="btn btn-primary" href="${PAGES.home.file}">Back to the site</a>
      <a class="btn btn-ghost" href="${BIZ.phoneHref}">Call ${BIZ.phone}</a>
    </div>
  </div>
</section>`,
}));

// ---------------------------------------------------------------
// 1c. /free-week — Strong Through Menopause lead magnet booking page.
// Campaign-only: not in NAV, the sitemap or the single-file review copy.
// ---------------------------------------------------------------
{
  const { default: freeWeek } = await import('./src/freeweek.js');
  fs.writeFileSync(`${out}/free-week.html`, freeWeek);
  console.log('· free-week: campaign page written (noindex, not in sitemap)');
}

// ---------------------------------------------------------------
// 2. Single-file build — every page in one document, hash-routed
// ---------------------------------------------------------------
const ROUTE = { home: 'home', semi: 'semi-private', one: 'personal-training', nutri: 'weight-loss',
  about: 'about', blog: 'blog', contact: 'contact' };
// Every blog article routes under its own key (blog-xxx) — derived, so new
// posts in src/posts.js don't need a manual entry here.
for (const bp of BLOG_PAGES) if (!ROUTE[bp.key]) ROUTE[bp.key] = bp.key;

// file link -> hash route, preserving any in-page anchor as ~anchor
const toHash = (s) => {
  for (const [k, p] of Object.entries(PAGES)) {
    const esc = p.file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    s = s.replace(new RegExp(`href="${esc}#([\\w-]+)"`, 'g'), `href="#/${ROUTE[k]}~$1"`);
    s = s.replace(new RegExp(`href="${esc}"`, 'g'), `href="#/${ROUTE[k]}"`);
  }
  return s;
};

const navLinks = NAV
  .map((k) => `<a href="#/${ROUTE[k]}" data-nav="${ROUTE[k]}">${PAGES[k].nav}</a>`)
  .join('');

// Reuse the canonical header/footer by rendering an empty shell and slicing it.
const shell = page({ key: 'home', title: 't', description: 'd', canonical: BIZ.origin, body: '<!--BODY-->' });
const headerHTML = toHash(shell.slice(shell.indexOf('<header'), shell.indexOf('</header>') + 9))
  .replace(/<nav class="nav" id="nav">[\s\S]*?<\/nav>/, `<nav class="nav" id="nav">${navLinks}</nav>`);
const footerHTML = toHash(shell.slice(shell.indexOf('<footer'), shell.indexOf('</footer>') + 9));
const mobileCtaHTML = toHash(mobileCta());

const pagesHTML = Object.entries(META)
  .map(([k, m]) => `<div class="pg" data-pg="${ROUTE[k]}" data-title="${m.title.replace(/"/g, '&quot;')}">\n${toHash(m.body)}\n</div>`)
  .join('\n');

const graph = JSON.parse(shell.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
graph['@graph'].push(...pHome.schema);

const single = `<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${pHome.title}</title>
<meta name="description" content="${pHome.description}">
<meta name="robots" content="noindex"><!-- single-file review copy: must never be indexed -->
<meta property="og:type" content="website">
<meta property="og:title" content="${pHome.title}">
<meta property="og:description" content="${pHome.description}">
<meta property="og:image" content="${IMG.gymTall}">
<meta property="og:locale" content="en_AU">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="images/favicon-32.png">
<link rel="apple-touch-icon" href="images/apple-touch-icon.png">
<meta name="theme-color" content="#68756D">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}
.img-missing{min-height:200px;position:relative;background:
  linear-gradient(160deg,rgba(104,117,109,.16),rgba(104,117,109,.08)),var(--ivory-deep);
  display:flex;align-items:center;justify-content:center}
.img-missing::before{content:"";position:absolute;inset:10px;border:1px dashed rgba(104,117,109,.34);border-radius:12px}
.img-missing::after{content:attr(data-ph);position:relative;z-index:1;max-width:78%;text-align:center;
  font-size:.8rem;font-weight:600;line-height:1.4;letter-spacing:.01em;color:var(--accent);
  text-transform:none;padding:0 1rem}
.img-missing:not([data-ph])::after{content:"Image to come"}
</style>
<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${headerHTML}
<main id="main">
${pagesHTML}
</main>
${footerHTML}
${mobileCtaHTML}
<script>
(function () {
  var pages = document.querySelectorAll('.pg');
  var navs = document.querySelectorAll('[data-nav]');
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');

  function show(route, anchor) {
    var found = false;
    pages.forEach(function (p) {
      var on = p.dataset.pg === route;
      p.classList.toggle('active', on);
      if (on) { found = true; document.title = p.dataset.title; }
    });
    if (!found) { return show('home'); }
    navs.forEach(function (a) {
      if (a.dataset.nav === route) { a.setAttribute('aria-current', 'page'); }
      else { a.removeAttribute('aria-current'); }
    });
    if (nav) { nav.classList.remove('open'); }
    if (burger) { burger.setAttribute('aria-expanded', 'false'); }
    // re-run the review marquee duplication for the page now on screen
    document.querySelectorAll('.pg.active .rev-move').forEach(function (m) {
      if (!m.dataset.dup) { m.innerHTML += m.innerHTML; m.dataset.dup = '1'; }
    });
    var target = anchor && document.querySelector('.pg.active #' + anchor);
    if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else { window.scrollTo({ top: 0, behavior: 'auto' }); }
  }

  function route() {
    var h = location.hash;
    if (h.indexOf('#/') !== 0) { if (!document.querySelector('.pg.active')) { show('home'); } return; }
    var parts = h.slice(2).split('~');
    show(parts[0] || 'home', parts[1]);
  }

  window.addEventListener('hashchange', route);
  route();

  // Live Google reviews — same progressive enhancement as the multi-page build.
  fetch('/.netlify/functions/reviews', { headers: { accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || d.error || !d.rating) { return; }
      document.querySelectorAll('[data-rev-rating]').forEach(function (el) { el.textContent = Number(d.rating).toFixed(1); });
      if (d.userRatingCount) {
        document.querySelectorAll('[data-rev-count]').forEach(function (el) {
          el.textContent = 'from ' + d.userRatingCount + ' Google review' + (d.userRatingCount === 1 ? '' : 's');
        });
      }
    })
    .catch(function () {});

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
  }
})();
</script>
</body>
</html>`;

fs.writeFileSync(`${out}/solve-health-fitness-site.html`, single);

// ---------------------------------------------------------------
// 3. sitemap.xml — real URLs, not prototype filenames
// ---------------------------------------------------------------
const today = new Date().toISOString().slice(0, 10);
const urls = Object.values(META).map((m) => ({ loc: m.canonical, mod: m.date || today }));
fs.writeFileSync(`${out}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.mod}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`);
console.log(`· sitemap: ${urls.length} urls`);

// report
const files = fs.readdirSync(out).filter((f) => f.endsWith('.html'));
files.forEach((f) => console.log(f.padEnd(56), (fs.statSync(`${out}/${f}`).size / 1024).toFixed(1) + 'kb'));
