import { I } from './theme.js';
import { BIZ, GBP, IMG, PAGES, BOOK, img, page, faqSchema, serviceSchema } from './shell.js';
import { reviewsBar, faqBlock, ctaBand } from './blocks.js';
import { latestPosts } from './blog.js';

const URL = `${BIZ.origin}/personal-training-northern-beaches/`;

const WHO = [
  { i: I.shieldCheck, h: 'Complex rehabilitation', p: 'If you’re working through a significant injury, post-surgery recovery, or a condition that requires careful load management and close observation, 1-on-1 is the appropriate format. Your coach adjusts every set in real time with every rep scrutinised to maximise progress and safety. For clients managing chronic pain or working alongside a physio, this is the fastest path back, and often a bridge into semi-private once you’ve overcome the circumstances.' },
  { i: I.mobility, h: 'Significant movement restrictions', p: 'If your movement history means a standard program needs constant modification – or you need a coach’s eyes on you consistently throughout every exercise – 1-on-1 gives you that without interruption.' },
  { i: I.target, h: 'Specific short-term goals', p: 'If you have a defined, time-bound goal that requires concentrated coaching, such as a competition, a specific performance target or preparation for an event, 1-on-1 training makes sense for that focused training window.' },
  { i: I.refresh, h: 'A foundation before moving to semi-private', p: 'Some clients start with a block of 1-on-1 before moving into semi-private. It’s common where someone has come through rehab and is rebuilding confidence with movement, or needs more groundwork before training alongside others. Usually a bridge, not a permanent arrangement.' },
];

const HOW = [
  { i: I.clipboardCheck, h: 'Initial assessment', p: 'Your free consultation includes an initial assessment: a functional movement screen plus your training history, injury history and what you’re working toward. That assessment informs your program from day one.' },
  { i: I.coach, h: 'Your session, start to finish', p: 'You arrive, your coach is ready, and your full 45 minutes are yours. The session is planned in advance and your coach watches and adjusts form on every set, from the first warm-up movement to the last. The format allows for more detailed movement work than a group setting. If something needs breaking down, rebuilding from the ground up, or progressing carefully over multiple sets under close observation, there’s time and space to do that. You leave knowing what you did, why you did it, and what comes next.' },
  { i: I.handshake, h: 'Working alongside your health team', p: 'If you’re being managed by a physiotherapist or specialist, we prefer to coordinate with them to work within the parameters they’ve set, sharing session notes, and keeping your training aligned with everything else in your health management. We’re passionate about collaboration between healthcare, specialists and physiotherapists, because this multidisciplinary approach gets the best results from training.' },
];

const FAQS = [
  { q: 'How long are 1-on-1 sessions?', a: `<p>45 minutes.</p>` },
  { q: 'What’s the difference between 1-on-1 and semi-private?', a: `<p>In a <a href="${PAGES.semi.file}">semi-private session</a>, you train alongside two other clients who are each running their own individual program – your coach is managing three people. In a 1-on-1 session, they’re managing only you.</p>` },
  { q: 'Can I transition to semi-private later?', a: `<p>Yes. Some clients use 1-on-1 as a starting point, particularly after injury, or where they need more groundwork before training in a group, and then move into semi-private once they’re ready.</p>` },
  { q: 'Do you work with physiotherapists or specialists?', a: `<p>Yes. If you’re working with a physio or under guidance from another health professional, we’re happy to coordinate and train within the parameters they’ve set.</p>` },
  { q: 'Do I need training experience to start?', a: `<p>No. Your program is built around where you are right now, whether you’re new to structured training, returning after a gap, or working through an injury.</p>` },
  { q: 'Where are you based?', a: `<p>Solve is based at ${BIZ.venue}, ${BIZ.street}, ${BIZ.suburb}. All sessions are held in a private gym — no commercial gym floor, no waiting for equipment. Parking is available on site and we’re open 6:00am – 6:30pm. <a href="${GBP.url}" rel="noopener">Get directions →</a></p>` },
];

const body = `
<section class="phero">
  <div class="wrap phero-in">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${PAGES.home.file}">Home</a> <span>/</span> <span>1-on-1 Personal Training</span></nav>
    <p class="eyebrow">Specialist format · ${BIZ.suburb}, Northern Beaches</p>
    <h1>1-on-1 Personal Training Northern Beaches</h1>
    <p class="lede">Most people at Solve train in our semi-private sessions, a small group of three, each with their own individual program, coached in real time. For most goals, that format works exceptionally well. But there are situations where full, undivided attention is the right approach. This is for those situations.</p>
    <div class="btn-row" style="margin-top:1.6rem">
      <a class="btn btn-primary" href="${BOOK}">Book your free consultation ${I.arrowRight}</a>
      <a class="btn btn-ghost" href="${PAGES.semi.file}">Compare with semi-private</a>
    </div>
  </div>
</section>

${reviewsBar()}

<section>
  <div class="wrap">
    <div class="split wide-l">
      <div class="prose">
        <p class="eyebrow">The format</p>
        <h2 style="margin-top:0">What is 1-on-1 personal training?</h2>
        <p>1-on-1 personal training is exactly what it sounds like: one client, one coach, for the full 45-minute session.</p>
        <p>At Solve, 1-on-1 carries the same longevity focus as everything else we do. The goal is always to build strength, improve mobility and maintain physical capacity for the long term. The difference is the level of attention you receive throughout.</p>
        <div class="card" style="margin-top:1.6rem;background:var(--ivory);border-color:var(--line)">
          <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
            <span class="icon-tile terra sm">${I.oneOnOne}</span>
            <div><span style="font-size:.68rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--sage);display:block">Pricing</span>
            <div class="price" style="margin:.15rem 0 0"><span class="from">From</span><span class="amt" style="font-size:2rem">$165</span><span class="per">per 45-minute session</span></div></div>
          </div>
        </div>
      </div>
      <div class="split-media tall">${img(IMG.bandRot, 'Max demonstrating a banded shoulder rotation for a client in a 1-on-1 session', '1-on-1 Personal Trainer Northern Beaches — Solve PT')}</div>
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Fit check</p>
      <h2>Who is 1-on-1 personal training for?</h2>
      <p class="lede">Four situations where undivided attention genuinely earns its cost.</p>
    </div>
    <div class="grid g2">
      ${WHO.map((w, n) => `<article class="card rel"><span class="card-num">0${n + 1}</span><span class="icon-tile terra">${w.i}</span><h3>${w.h}</h3><p>${w.p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">How it works</p>
      <h2>How 1-on-1 training works at Solve</h2>
    </div>
    <div class="grid g3">
      ${HOW.map((h) => `<article class="card"><span class="icon-tile">${h.i}</span><h3>${h.h}</h3><p>${h.p}</p></article>`).join('')}
    </div>
    <div class="split" style="margin-top:clamp(36px,4.5vw,64px)">
      <div class="split-media">${img(IMG.plank, 'Max assessing a client’s plank and logging it on his iPad', 'Personal Trainer Brookvale — Solve PT')}</div>
      <div class="prose">
        <p class="eyebrow">Choosing between them</p>
        <h2 style="margin-top:0;font-size:clamp(1.6rem,1.2rem + 1.5vw,2.3rem)">1-on-1 vs semi-private — which format is right for you?</h2>
        <p><strong>Semi-private is our flagship format.</strong> For clients whose goals sit around strength, body composition, mobility or general longevity training, and who don’t have significant movement restrictions, it delivers the same quality of programming and real coaching attention at a cost that makes three sessions better value for money.</p>
        <p><strong>1-on-1 is a specialist format.</strong> It’s the right choice when the complexity of your situation genuinely requires that level of focus, or when a defined short-term goal makes concentrated coaching worth the investment.</p>
        <p class="pullquote">If you’re not sure which format suits you, book a free consultation. We’ll tell you what we think — including if we think semi-private is the better fit for where you are right now.</p>
        <div class="cmp-scroll" style="margin-top:1.4rem">
          <table class="cmp">
            <thead><tr><th></th><th class="col-hi">1-on-1</th><th>Semi-Private</th></tr></thead>
            <tbody>
              <tr><td>From</td><td class="col-hi"><strong>$165 / session</strong></td><td>$60 / session at 3&times;/week</td></tr>
              <tr><td>Session length</td><td class="col-hi">45 minutes</td><td>45 minutes</td></tr>
              <tr><td>People per coach</td><td class="col-hi">1</td><td>2–3</td></tr>
              <tr><td>Individual program</td><td class="col-hi">Yes</td><td>Yes</td></tr>
              <tr><td>Coach attention</td><td class="col-hi">Every set, uninterrupted</td><td>Almost every set</td></tr>
              <tr><td>Cost at 3&times;/week</td><td class="col-hi">$495/week</td><td>$180/week</td></tr>
            </tbody>
          </table>
        </div>
        <div class="btn-row" style="margin-top:1.4rem"><a class="btn btn-dark" href="${PAGES.semi.file}">See semi-private training ${I.arrowRight}</a></div>
      </div>
    </div>
  </div>
</section>

${faqBlock(FAQS, { eyebrow: '1-on-1 FAQs', heading: 'Frequently asked questions', id: 'faq' })}

${latestPosts({ routes: ['blog-semi-vs-1on1', 'blog-training-through-niggles', 'blog-balance-falls-over-50', 'blog-first-session', 'blog-choose-trainer', 'blog-desk-worker-posture'] })}

${ctaBand({ h: 'Tell us what you’re working around.', p: 'A free 45-minute consultation covers your history, your restrictions and your goals — then we’ll recommend the format that fits, whether that’s 1-on-1 or not.' })}
`;

export const PAGE = {
  key: 'one',
  title: '1-on-1 Personal Trainer Northern Beaches | Solve PT',
  description: '1-on-1 personal training in Brookvale, Northern Beaches. Expert coaching for rehab, complex movement needs and specific goals. Book a free consult.',
  canonical: URL,
  body,
  schema: [
    faqSchema(FAQS),
    serviceSchema({ name: '1-on-1 Personal Training', description: 'Private one-on-one personal training on the Northern Beaches for rehabilitation, movement restrictions and defined short-term goals.', price: '165', unit: 'session', url: URL }),
    {
      '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL,
      name: '1-on-1 Personal Trainer Northern Beaches | Solve PT',
      about: { '@id': `${BIZ.origin}/#business` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` },
          { '@type': 'ListItem', position: 2, name: '1-on-1 Personal Training', item: URL },
        ],
      },
    },
  ],
};

export default page(PAGE);
