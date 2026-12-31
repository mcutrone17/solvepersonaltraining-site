import { I } from './theme.js';
import { BIZ, IMG, PAGES, BOOK, img, page, faqSchema } from './shell.js';
import { reviewsBar, faqBlock, ctaBand } from './blocks.js';
import { POSTS, postByRoute } from './posts.js';

const BLOG_URL = `${BIZ.origin}/blog/`;
const postFile = (p) => `${p.route}.html`;
const postUrl = (p) => `${BIZ.origin}/blog/${p.slug}/`;

// Long tables inside prose overflow narrow screens. Wrap them so they scroll
// horizontally instead of pushing the whole page wide.
const wrapTables = (html) =>
  html.replace(/<table class="mini-table">[\s\S]*?<\/table>/g, (m) => `<div class="cmp-scroll">${m}</div>`);

// Category filter on the blog index: label -> URL-safe value (?category=training)
export const catSlug = (c) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const CATEGORIES = ['Getting started', 'Training', 'Studio', 'Longevity', 'Nutrition'];

// Related articles: a post's own `related` list wins; otherwise these
// hand-picked pairs; otherwise the newest posts in the same category.
const RELATED = {
  'blog-muscle-mass': ['blog-balance-falls-over-50', 'blog-walking-vs-strength'],
  'blog-5-signs': ['blog-results-stall', 'blog-trainer-vs-gym'],
  'blog-how-often': ['blog-results-stall', 'blog-busy-schedule'],
  'blog-desk-worker-posture': ['blog-training-through-niggles', 'blog-busy-schedule'],
};
const relatedFor = (p) => {
  const picks = (p.related || RELATED[p.route] || []).map((r) => postByRoute[r]).filter(Boolean);
  const sameCat = POSTS.filter((x) => x.route !== p.route && x.category === p.category && !picks.includes(x));
  const others = POSTS.filter((x) => x.route !== p.route && !picks.includes(x) && !sameCat.includes(x));
  return [...picks, ...sameCat, ...others].slice(0, 2);
};

const niceDate = (iso) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// ---------------- Post card ----------------
export const postCard = (p, { feature = false } = {}) => `
<a class="post-card${feature ? ' feature' : ''}" href="${postFile(p)}" data-cat="${catSlug(p.category)}">
  <div class="post-media">${img(p.image, p.imageAlt)}</div>
  <div class="post-body">
    <span class="post-cat">${p.category}</span>
    <h3>${p.title}</h3>
    <p>${p.excerpt}</p>
    <span class="post-meta">${niceDate(p.date)}<i></i>${p.read}</span>
  </div>
</a>`;

// ---------------- Latest-articles strip (used on service pages) ----------------
// Pass `routes` for a hand-picked feed (service pages); otherwise the newest three.
export const latestPosts = ({ exclude = null, heading = 'From the blog', dark = false, routes = null } = {}) => {
  const list = routes
    ? routes.map((r) => postByRoute[r]).filter(Boolean)
    : POSTS.filter((p) => p.route !== exclude).slice(0, 3);
  return `
<section${dark ? ' class="sec-dark"' : ' class="sec-ivory"'}>
  <div class="wrap${dark ? ' on-dark' : ''}">
    <div class="rev-head" style="margin-bottom:clamp(20px,2.6vw,32px)">
      <div>
        <p class="eyebrow" style="margin-bottom:.4rem">Reading</p>
        <h2 style="margin:0;font-size:clamp(1.5rem,1.2rem + 1.2vw,2.1rem)">${heading}</h2>
      </div>
      <a class="svc-link" href="${PAGES.blog.file}">All articles ${I.arrowRight}</a>
    </div>
    <div class="post-grid">${list.map((p) => postCard(p)).join('')}</div>
  </div>
</section>`;
};

// ---------------- Blog index ----------------
const [featured, ...rest] = POSTS;

const indexBody = `
<section class="phero">
  <div class="wrap phero-in">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${PAGES.home.file}">Home</a> <span>/</span> <span>Blog</span></nav>
    <p class="eyebrow">Training, nutrition &amp; longevity</p>
    <h1>The Solve blog</h1>
    <p class="lede">Practical, evidence-based writing on strength, nutrition and staying capable for the long run — from a coach who trains people on the Northern Beaches every day.</p>
  </div>
</section>

${reviewsBar()}

<section>
  <div class="wrap">
    <div class="cat-filter" role="group" aria-label="Filter articles by topic">
      <button type="button" class="cat-chip" data-filter="all" aria-pressed="true">All</button>
      ${CATEGORIES.map((c) => `<button type="button" class="cat-chip" data-filter="${catSlug(c)}" aria-pressed="false">${c}</button>`).join('')}
    </div>
    <p class="cat-status" aria-live="polite"></p>
    <div class="post-grid" id="posts">
      ${postCard(featured, { feature: true })}
      ${rest.map((p) => postCard(p)).join('')}
    </div>
  </div>
</section>

<script>
(function () {
  var chips = document.querySelectorAll('.cat-chip');
  var cards = document.querySelectorAll('#posts .post-card');
  var status = document.querySelector('.cat-status');
  if (!chips.length || !cards.length) { return; }
  function apply(cat, push) {
    var valid = false;
    chips.forEach(function (c) { if (c.dataset.filter === cat) { valid = true; } });
    if (!valid) { cat = 'all'; }
    var shown = 0;
    cards.forEach(function (card) {
      var on = cat === 'all' || card.dataset.cat === cat;
      card.hidden = !on;
      if (on) { shown++; }
      // the featured (wide) card only stays wide on the unfiltered view
      if (card.classList.contains('feature') || card.dataset.wasFeature) {
        card.dataset.wasFeature = '1';
        card.classList.toggle('feature', cat === 'all');
      }
    });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.filter === cat ? 'true' : 'false'); });
    if (status) { status.textContent = cat === 'all' ? '' : shown + ' article' + (shown === 1 ? '' : 's'); }
    if (push && window.history && history.replaceState) {
      var url = cat === 'all' ? location.pathname : location.pathname + '?category=' + cat;
      history.replaceState(null, '', url);
    }
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () { apply(c.dataset.filter, true); });
  });
  var m = /[?&]category=([a-z0-9-]+)/.exec(location.search);
  if (m) { apply(m[1], false); }
})();
</script>

${ctaBand({
  h: 'Reading about it is the easy part.',
  p: 'A free 45-minute consultation covers your history, your goals and a movement assessment — then a plan you can actually follow.',
})}
`;

export const BLOG_INDEX = {
  key: 'blog',
  title: 'Training & Nutrition Blog | Solve PT Northern Beaches',
  description: 'Evidence-based articles on strength training, nutrition and longevity from Solve Personal Training, Brookvale — Northern Beaches personal training.',
  canonical: BLOG_URL,
  body: indexBody,
  schema: [
    {
      '@type': 'Blog',
      '@id': `${BLOG_URL}#blog`,
      url: BLOG_URL,
      name: 'The Solve blog',
      description: 'Practical, evidence-based writing on strength, nutrition and longevity.',
      publisher: { '@id': `${BIZ.origin}/#business` },
      blogPost: POSTS.map((p) => ({
        '@type': 'BlogPosting',
        '@id': `${postUrl(p)}#article`,
        headline: p.title,
        url: postUrl(p),
        datePublished: p.date,
        description: p.excerpt,
      })),
    },
    {
      '@type': 'CollectionPage', '@id': `${BLOG_URL}#webpage`, url: BLOG_URL,
      name: 'Training & Nutrition Blog | Solve PT Northern Beaches',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: BLOG_URL },
        ],
      },
    },
  ],
};

// ---------------- Single article ----------------
export function articlePage(p) {
  const related = relatedFor(p);

  const body = `
<article>
<section class="art-hero">
  <div class="wrap art-hero-in">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="${PAGES.home.file}">Home</a> <span>/</span>
      <a href="${PAGES.blog.file}">Blog</a> <span>/</span> <a href="${PAGES.blog.file}?category=${catSlug(p.category)}">${p.category}</a>
    </nav>
    <h1>${p.h1}</h1>
    <p class="lede">${p.excerpt}</p>
    <div class="art-meta">
      <span>By <b>Max</b>, Founder &amp; Head Coach</span><i></i>
      <time datetime="${p.date}">${niceDate(p.date)}</time><i></i>
      <span>${p.read}</span>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="article">
      <figure style="margin-top:0">${img(p.image, p.imageAlt)}</figure>
      ${wrapTables(p.body)}

      <div class="author-box">
        <div class="avatar">${img(IMG.maxAvatar, 'Max, founder and head coach at Solve Personal Training')}</div>
        <div>
          <h4>Max</h4>
          <div class="role">Founder &amp; head coach, Solve Personal Training</div>
          <p>Bachelor of Science with Dean’s Award for Academic Excellence and a nationally recognised Nutritionist specialising in sustainable fat loss and body composition. Writes every program and leads the coaching at ${BIZ.venue}, ${BIZ.suburb}. <a href="${PAGES.about.file}">More about Max →</a></p>
        </div>
      </div>
    </div>
  </div>
</section>
</article>

${p.faqs?.length ? faqBlock(p.faqs, { eyebrow: 'Related questions', heading: 'Frequently asked', id: 'faq' }) : ''}

<section${p.faqs?.length ? '' : ' class="sec-ivory"'}>
  <div class="wrap">
    <div class="rev-head" style="margin-bottom:clamp(20px,2.6vw,32px)">
      <div>
        <p class="eyebrow" style="margin-bottom:.4rem">Keep reading</p>
        <h2 style="margin:0;font-size:clamp(1.5rem,1.2rem + 1.2vw,2.1rem)">Related articles</h2>
      </div>
      <a class="svc-link" href="${PAGES.blog.file}">All articles ${I.arrowRight}</a>
    </div>
    <div class="post-grid" style="grid-template-columns:repeat(2,1fr)">
      ${related.map((r) => postCard(r)).join('')}
    </div>
  </div>
</section>

${ctaBand({
  h: 'Want this applied to you specifically?',
  p: 'A free 45-minute consultation covers your training history, your goals and a movement assessment — with no obligation to continue.',
})}
`;

  return {
    key: p.route,
    title: `${p.title} | Solve PT`,
    description: p.description,
    canonical: postUrl(p),
    body,
    schema: [
      {
        '@type': 'BlogPosting',
        '@id': `${postUrl(p)}#article`,
        headline: p.title,
        name: p.title,
        description: p.description,
        url: postUrl(p),
        datePublished: p.date,
        dateModified: p.date,
        inLanguage: 'en-AU',
        image: p.image,
        keywords: p.keywords,
        wordCount: p.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
        author: { '@id': `${BIZ.origin}/#max` },
        publisher: { '@id': `${BIZ.origin}/#business` },
        isPartOf: { '@id': `${BLOG_URL}#blog` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${postUrl(p)}#webpage` },
      },
      ...(p.faqs?.length ? [faqSchema(p.faqs)] : []),
      {
        '@type': 'WebPage', '@id': `${postUrl(p)}#webpage`, url: postUrl(p),
        name: `${p.title} | Solve PT`,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: BLOG_URL },
            { '@type': 'ListItem', position: 3, name: p.title, item: postUrl(p) },
          ],
        },
      },
    ],
  };
}

export const BLOG_PAGES = [BLOG_INDEX, ...POSTS.map(articlePage)];
export { postFile, postUrl };
