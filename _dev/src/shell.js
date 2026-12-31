import fs from 'node:fs';
import { CSS, I } from './theme.js';

// ---------------------------------------------------------------
// Business constants — single source of truth for NAP consistency
// ---------------------------------------------------------------
export const BIZ = {
  // Renamed Aug 2026: was "Solve Health & Fitness".
  // ⚠ Two things still carry the OLD name and need updating outside this repo:
  //   1. The Google Business Profile listing (see GBP.name below)
  //   2. The logo SVG itself, which reads "SOLVE HEALTH & FITNESS"
  name: 'Solve Personal Training',
  short: 'Solve PT',           // used in <title> tags to keep them under ~60 chars
  venue: 'Evexia Wellbeing',
  street: 'Unit 1/27 Dale St',
  suburb: 'Brookvale',
  state: 'NSW',
  post: '2100',
  phone: '0400 799 613',
  phoneHref: 'tel:+61400799613',
  email: 'max@solvepersonaltraining.com.au',
  // Live domain. Every canonical, schema @id, sitemap entry and og:url is built
  // from this, so it has to match what the site is actually served on — it was
  // still pointing at the old solvehf.com.au after the site went live here.
  origin: 'https://solvepersonaltraining.com.au',
  abn: '72 139 330 365',
};

// ---------------------------------------------------------------
// Google Business Profile — real identifiers for the reviews widget,
// the map embed and LocalBusiness schema. Taken from the live listing.
// ---------------------------------------------------------------
export const GBP = {
  // ⚠ STALE: the listing still reads "Solve Health and Fitness". It must be renamed
  // to "Solve Personal Training" so the site, the profile and citations agree.
  // Left as-is here so the map embed keeps resolving until the rename happens.
  name: 'Solve Health and Fitness',
  cid: '16580277769672545925',            // decimal CID
  ftid: '0x6b12abee75092f57:0xe618fac912a35685',
  kgmid: '/g/11xktbwjf9',
  lat: -33.7633245,
  lng: 151.269262,
  // Short, stable listing URL. Preferred over the long /maps/place/... form,
  // which carries session parameters that expire.
  url: 'https://maps.google.com/?cid=16580277769672545925',
  // Full canonical listing URL (session params stripped).
  placeUrl: 'https://www.google.com/maps/place/Solve+Health+and+Fitness/@-33.76332,151.2666871,17z/data=!3m1!4b1!4m6!3m5!1s0x6b12abee75092f57:0xe618fac912a35685!8m2!3d-33.7633245!4d151.269262!16s%2Fg%2F11xktbwjf9',
  reviewsUrl: 'https://maps.google.com/?cid=16580277769672545925#lrd=0x6b12abee75092f57:0xe618fac912a35685,1',
  // Shown until the live Places API feed is switched on. Change here, not in markup.
  // [CONFIRM] Keep in step with the real listing — it's a public claim about your rating.
  rating: 5.0,
  reviewCount: null,   // set once known, e.g. 23 → "5.0 from 23 Google reviews"
  writeReviewUrl: 'https://maps.google.com/?cid=16580277769672545925#lrd=0x6b12abee75092f57:0xe618fac912a35685,3',
};
export const ADDRESS = `${BIZ.venue}, ${BIZ.street}, ${BIZ.suburb} ${BIZ.state} ${BIZ.post}`;

// ---------------------------------------------------------------
// Opening hours — confirmed by client Aug 2026: 6:00am – 6:30pm.
// Mon–Fri only. Closed weekends (confirmed by Max, Oct 2026).
// Must match the page, the schema below, and the Google Business Profile exactly.
// ---------------------------------------------------------------
export const HOURS = {
  open: '06:00',
  close: '18:30',
  display: '6:00am – 6:30pm',
  weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
};

// ---------------------------------------------------------------
// Pricing — confirmed by client Aug 2026.
// Facility access is INCLUDED. No separate gym membership.
// Semi-private is billed weekly by frequency, so "$60 a session" is only
// true at three sessions a week and must always carry that qualifier.
// ---------------------------------------------------------------
export const PRICING = {
  semiTiers: [
    { sessions: 1, week: 90, per: 90 },
    { sessions: 2, week: 135, per: 67.5 },
    { sessions: 3, week: 180, per: 60 },
  ],
  semiFrom: 60,
  semiQualifier: 'when you train three times a week',
  oneOnOne: 165,
  nutritionMonthly: 300,
};

export const SUBURBS = ['Brookvale', 'Freshwater', 'Curl Curl', 'Dee Why', 'Manly', 'Queenscliff',
  'Fairlight', 'Balgowlah', 'Balgowlah Heights', 'Seaforth', 'Collaroy', 'Narrabeen', 'Mona Vale'];

// ---------------------------------------------------------------
// IMAGERY
//
// Every photo resolves LOCAL-FIRST. Drop a file into assets/ with the
// filename below and the build serves it from /images/ — self-hosted,
// no external dependency, nothing to break.
//
// Until a file exists, the remote URL is used as a stand-in. Those are
// hot-links to the client's WordPress media library and to Unsplash;
// both have proven unreliable, which is why local wins.
//
// After dropping files in, just re-run `node build.js`.
// ---------------------------------------------------------------
const asset = (file, fallback) =>
  fs.existsSync(`assets/${file}`) ? `images/${file}` : fallback;

export const IMG = {
  // Solve Personal Training lockup (July 2026 files). Evergreen for light
  // backgrounds (header), ivory for dark (footer).
  logo:        asset('logo.png',        'https://solvehf.com.au/wp-content/uploads/2025/08/Solve_Health_and_Fitness_Logo.svg'),
  logoWhite:   asset('logo-white.png',  'https://solvehf.com.au/wp-content/uploads/2025/08/Solve_Health_and_Fitness_Logo.svg'),
  // Real photography from Evexia Wellbeing, Brookvale (Oct 2026 iPhone shoot),
  // cropped per slot, resized and stripped of metadata. See IMAGE-MANIFEST.md.
  hero:          'images/hero.jpg',
  maxConsult:    'images/max-consult.jpg',
  maxAvatar:     'images/max-avatar.jpg',
  squat:         'images/squat-coaching.jpg',
  ankleMob:      'images/ankle-mobility.jpg',
  ankleAssess:   'images/ankle-assessment.jpg',
  group:         'images/semi-private-group.jpg',
  trio:          'images/semi-private-trio.jpg',
  trioWide:      'images/semi-private-trio-wide.jpg',
  gymFloor:      'images/gym-floor.jpg',
  shoulderCue:   'images/shoulder-cue.jpg',
  consult:       'images/consult.jpg',
  consultWide:   'images/consult-wide.jpg',
  latPulldown:   'images/lat-pulldown.jpg',
  bandRot:       'images/band-rotation-1on1.jpg',
  plank:         'images/plank-assessment.jpg',
  sledCoached:   'images/sled-push-coached.jpg',
  backExt:       'images/back-extension.jpg',
  kneelingCue:   'images/kneeling-cue.jpg',
  kneelingSmile: 'images/kneeling-smile.jpg',
  handsOn:       'images/hands-on-cue.jpg',
};

// Image with graceful brand-coloured fallback if the CDN file has moved.
// Short human label for the placeholder, taken from the alt text.
const phLabel = (alt) => {
  const first = String(alt).split(/[,—–|]/)[0].trim();
  return (first.length > 46 ? first.slice(0, 44).trim() + '…' : first).replace(/"/g, '&quot;');
};

// If an image fails, the container becomes a branded placeholder that names
// what belongs there — so a missing asset reads as pending, not broken.
export const img = (src, alt, title = '') =>
  `<img src="${src}" alt="${alt}"${title ? ` title="${title}"` : ''} loading="lazy" decoding="async"
     onerror="var p=this.parentElement;p.classList.add('img-missing');p.setAttribute('data-ph','${phLabel(alt)}');this.remove()">`;

export const PAGES = {
  home: { file: 'index.html', nav: 'Home' },
  semi: { file: 'semi-private-personal-training-northern-beaches.html', nav: 'Semi-Private PT' },
  one: { file: 'personal-training-northern-beaches.html', nav: '1-on-1 PT' },
  nutri: { file: 'weight-loss-nutrition-northern-beaches.html', nav: 'Weight Loss' },
  about: { file: 'about.html', nav: 'About Max' },
  blog: { file: 'blog.html', nav: 'Blog' },
  contact: { file: 'contact.html', nav: 'Contact' },
  // Blog articles — file names match the `route` in src/posts.js
  'blog-muscle-mass': { file: 'blog-muscle-mass.html', nav: 'Muscle mass after 40' },
  'blog-protein-fat-loss': { file: 'blog-protein-fat-loss.html', nav: 'Protein for fat loss' },
  'blog-semi-vs-1on1': { file: 'blog-semi-vs-1on1.html', nav: 'Semi-private vs 1-on-1' },
  // Commercial / decision-stage set added Oct 2026 — see src/posts-commercial.js
  // Dec 2026 articles
  'blog-walking-vs-strength': { file: 'blog-walking-vs-strength.html', nav: 'Walking vs strength training' },
  'blog-balance-falls-over-50': { file: 'blog-balance-falls-over-50.html', nav: 'Balance after 50' },
  'blog-results-stall': { file: 'blog-results-stall.html', nav: 'Why results stall' },
  'blog-training-through-niggles': { file: 'blog-training-through-niggles.html', nav: 'Training through a niggle' },
  'blog-busy-schedule': { file: 'blog-busy-schedule.html', nav: 'Training around a busy week' },
  'blog-semi-private-vs-group': { file: 'blog-semi-private-vs-group.html', nav: 'Semi-private vs group classes' },
  'blog-how-often': { file: 'blog-how-often.html', nav: 'How often to see a trainer' },
  'blog-where-to-train': { file: 'blog-where-to-train.html', nav: 'Where to train' },
  'blog-trainer-vs-gym': { file: 'blog-trainer-vs-gym.html', nav: 'Trainer if you already go to the gym?' },
  'blog-health-insurance': { file: 'blog-health-insurance.html', nav: 'Private health insurance' },
  'blog-getting-to-the-studio': { file: 'blog-getting-to-the-studio.html', nav: 'Getting to the studio' },
  'blog-first-session': { file: 'blog-first-session.html', nav: 'Your first session' },
  'blog-choose-trainer': { file: 'blog-choose-trainer.html', nav: 'How to choose a trainer' },
  'blog-pt-cost': { file: 'blog-pt-cost.html', nav: 'What PT costs' },
  'blog-5-signs': { file: 'blog-5-signs.html', nav: '5 signs you need a trainer' },
  'blog-strength-training-40s': { file: 'blog-strength-training-40s.html', nav: 'Strength training in your 40s' },
  'blog-crash-diets': { file: 'blog-crash-diets.html', nav: 'Why crash diets don’t work' },
  'blog-desk-worker-posture': { file: 'blog-desk-worker-posture.html', nav: 'Desk worker posture' },
};

// Order shown in the top nav. Contact lives in the CTA button, not the nav.
export const NAV = ['home', 'semi', 'one', 'nutri', 'about', 'blog'];
export const BOOK = PAGES.contact.file;

function header(active) {
  const links = NAV
    .map((k) => `<a href="${PAGES[k].file}"${k === active ? ' aria-current="page"' : ''}>${PAGES[k].nav}</a>`)
    .join('');
  return `
<header class="site-header">
  <div class="wrap hdr">
    <a class="brand" href="${PAGES.home.file}" aria-label="${BIZ.name} — home">
      <img src="${IMG.logo}" alt="${BIZ.name}" width="593" height="180" onerror="this.parentElement.innerHTML='<span class=\\'brand-mark\\'>S</span><span class=\\'brand-word\\'><b>SOLVE</b><span>Personal Training</span></span>'">
    </a>
    <nav class="nav" id="nav">${links}</nav>
    <div class="hdr-cta">
      <a class="hdr-phone" href="${BIZ.phoneHref}">${I.phone}${BIZ.phone}</a>
      <a class="btn btn-primary" href="${BOOK}">Book a free consult</a>
      <button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav">${I.menu}</button>
    </div>
  </div>
</header>`;
}

function footer() {
  return `
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <img src="${IMG.logoWhite}" alt="${BIZ.name}" width="590" height="180" loading="lazy" onerror="this.style.display='none'">
        <p>Longevity-focused personal training on the Northern Beaches. Strength, mobility, balance and body composition — coached, measured and built to last.</p>
      </div>
      <div>
        <h4>Training</h4>
        <ul>
          <li><a href="${PAGES.semi.file}">Semi-Private PT Northern Beaches</a></li>
          <li><a href="${PAGES.one.file}">1-on-1 Personal Training</a></li>
          <li><a href="${PAGES.nutri.file}">Weight Loss &amp; Nutrition</a></li>
          <li><a href="${PAGES.home.file}#longevity">Training for Longevity</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="${PAGES.about.file}">About Max</a></li>
          <li><a href="${PAGES.blog.file}">Blog</a></li>
          <li><a href="${PAGES.home.file}#faq">FAQ</a></li>
          <li><a href="${BOOK}">Book a free consultation</a></li>
        </ul>
      </div>
      <div>
        <h4>Find us</h4>
        <ul>
          <li><strong style="color:#fff">${BIZ.name}</strong></li>
          <li><a href="${GBP.url}" rel="noopener">${BIZ.venue}<br>${BIZ.street},<br>${BIZ.suburb} ${BIZ.state} ${BIZ.post}</a></li>
          <li><a href="${BIZ.phoneHref}">${BIZ.phone}</a></li>
          <li><a href="mailto:${BIZ.email}">${BIZ.email}</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© ${new Date().getFullYear()} ${BIZ.name}. Serving ${SUBURBS.slice(0, 8).join(', ')} &amp; the Northern Beaches.</span>
      <span>ABN ${BIZ.abn}</span>
    </div>
  </div>
</footer>`;
}

const localBusiness = {
  '@type': ['LocalBusiness', 'HealthAndBeautyBusiness', 'ExerciseGym'],
  '@id': `${BIZ.origin}/#business`,
  name: BIZ.name,
  image: `${BIZ.origin}/${IMG.hero}`,
  logo: `${BIZ.origin}/images/logo.png`,
  url: `${BIZ.origin}/`,
  telephone: '+61400799613',
  email: BIZ.email,
  priceRange: '$$',
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: HOURS.weekdays.map((d) => `https://schema.org/${d}`),
    opens: HOURS.open,
    closes: HOURS.close,
  }],
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${BIZ.venue}, ${BIZ.street}`,
    addressLocality: BIZ.suburb,
    addressRegion: BIZ.state,
    postalCode: BIZ.post,
    addressCountry: 'AU',
  },
  geo: { '@type': 'GeoCoordinates', latitude: GBP.lat, longitude: GBP.lng },
  hasMap: GBP.url,
  areaServed: SUBURBS.map((s) => ({ '@type': 'City', name: `${s}, NSW` })),
  sameAs: [GBP.url, GBP.placeUrl],
};

export function faqSchema(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.plain || f.a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() },
    })),
  };
}

export function serviceSchema({ name, description, price, unit, url }) {
  return {
    '@type': 'Service',
    name,
    description,
    serviceType: name,
    provider: { '@id': `${BIZ.origin}/#business` },
    areaServed: SUBURBS.map((s) => ({ '@type': 'City', name: `${s}, NSW` })),
    url,
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'AUD',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price, priceCurrency: 'AUD', unitText: unit,
        valueAddedTaxIncluded: true,
      },
    },
  };
}

export const mobileCta = () => `
<div class="mobile-cta">
  <a class="mc-call" href="${BIZ.phoneHref}" aria-label="Call ${BIZ.name} on ${BIZ.phone}">${I.phone}</a>
  <a class="mc-book" href="${BOOK}">Book your free consult ${I.arrowRight}</a>
</div>`;

export function page({ key, title, description, canonical, body, schema = [], bodyClass = '', noindex = false }) {
  const graph = [localBusiness, ...schema];
  return `<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">${noindex ? '\n<meta name="robots" content="noindex,follow">' : ''}
<link rel="canonical" href="${canonical}">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="images/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="images/icon-192.png">
<link rel="apple-touch-icon" href="images/apple-touch-icon.png">
<meta name="theme-color" content="#68756D">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${BIZ.origin}/${IMG.hero}">
<meta property="og:locale" content="en_AU">
<meta name="geo.region" content="AU-NSW">
<meta name="geo.placename" content="Brookvale, Northern Beaches">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}
.img-missing{min-height:200px;position:relative;background:
  linear-gradient(160deg,rgba(104,117,109,.16),rgba(104,117,109,.07)),var(--ivory-deep);
  display:flex;align-items:center;justify-content:center}
.img-missing::before{content:"";position:absolute;inset:10px;border:1px dashed rgba(104,117,109,.34);border-radius:12px}
.img-missing::after{content:attr(data-ph);position:relative;z-index:1;max-width:80%;text-align:center;
  font-size:.82rem;font-weight:600;line-height:1.45;color:var(--accent);padding:0 1rem}
.img-missing:not([data-ph])::after{content:"Image to come"}
</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
${header(key)}
<main id="main">
${body}
</main>
${footer()}
${mobileCta()}
<script>
(function(){
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
  var m=document.querySelector('.rev-move');
  if(m&&m.children.length){m.innerHTML+=m.innerHTML}
})();

/* Live Google reviews.
   The rating and count are baked in at build time so they render instantly and
   are crawlable. This refreshes them in the browser so the numbers stay current
   between deploys. Fails silently — if the endpoint isn't there, the baked
   values simply stay. */
(function(){
  var bar=document.querySelector('.reviews-bar');
  if(!bar) return;
  var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var star='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.11 6.5L12 17.5l-5.81 3.05L7.3 14.05 2.6 9.45l6.5-.95L12 2.6Z"/></svg>';
  var stars=function(n){var o='';for(var i=0;i<n;i++)o+=star;return o;};

  fetch('/.netlify/functions/reviews',{headers:{accept:'application/json'}})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){
      if(!d||d.error||!d.rating) return;
      var rt=document.querySelector('[data-rev-rating]');
      var ct=document.querySelector('[data-rev-count]');
      var st=document.querySelector('[data-rev-stars]');
      if(rt) rt.textContent=Number(d.rating).toFixed(1);
      if(st) st.innerHTML='<span class="stars" role="img" aria-label="'+Math.round(d.rating)+' out of 5 stars">'+stars(Math.round(d.rating))+'</span>';
      if(ct&&d.userRatingCount) ct.textContent='from '+d.userRatingCount+' Google review'+(d.userRatingCount===1?'':'s');

      if(d.reviews&&d.reviews.length){
        var track=document.querySelector('[data-rev-track]');
        var move=track&&track.querySelector('.rev-move');
        if(move){
          move.innerHTML=d.reviews.map(function(r){
            var t=r.text.length>190?r.text.slice(0,r.text.lastIndexOf(' ',190))+'\u2026':r.text;
            return '<figure class="rev-card"><span class="stars" role="img" aria-label="'+(r.rating||5)+' out of 5 stars">'+stars(r.rating||5)+'</span>'
              +'<p>\u201c'+esc(t)+'\u201d</p><cite>'+esc(r.author)+(r.when?' \u00b7 '+esc(r.when):'')+'</cite></figure>';
          }).join('');
          move.innerHTML+=move.innerHTML;
          track.hidden=false;
          bar.classList.remove('is-summary');
          bar.setAttribute('data-live','1');
        }
      }
    })
    .catch(function(){});
})();
</script>
</body>
</html>`;
}
