import { I } from './theme.js';
import { BIZ, IMG, PAGES, BOOK, PRICING, HOURS, img, page, faqSchema, serviceSchema } from './shell.js';
import { reviewsBar, faqBlock, ctaBand, tiers } from './blocks.js';
import { latestPosts } from './blog.js';

const URL = `${BIZ.origin}/semi-private-personal-training-northern-beaches/`;
const fig = (cls = '') => I.personSimple.replace('<svg', `<svg class="${cls}"`);

const HOW = [
  { i: I.program, h: 'A program designed around you', p: 'Your own program, written from your assessment, your goals, your injury history. Not a class where everyone does the same thing.' },
  { i: I.calendarCheck, h: 'You stop cancelling on yourself', p: 'Two other people are booked into your slot and your coach is expecting you. That’s what makes you show up for yourself week in, week out.' },
  { i: I.coach, h: 'More than a plan on paper', p: 'You arrive, grab your iPad and get started. From there your coach is watching almost every set for technique and intensity, not calling instructions to a room of twenty. If something is off in your form, you hear about it immediately, before it becomes a habit or an injury.' },
  { i: I.stopwatch, h: 'In and out in 45 minutes', p: 'In a private gym, with a well-planned program and no queue for equipment, you get a comprehensive workout in 45 minutes.' },
  { i: I.groupUp, h: 'Train harder than you would alone', p: 'Something changes when other people are working next to you. You push a little further and the session goes faster.' },
  { i: I.handshake, h: 'Train with a friend, partner or colleague', p: 'Work out with a friend. If you come on your own, you’ll train alongside members at every level — you’re measuring yourself against last week, not competing against each other.' },
];

const STEPS = [
  { h: 'Your free consultation', p: 'A 45-minute session covering your training history, injury history and goals, plus a functional movement assessment and a walk through the gym. Everything we need to build your program around your body — all in the one appointment.' },
  { h: 'Your program is written', p: 'Based on your assessment, we write a program built specifically for you. You’ll receive a full breakdown and explanation of your plan before you start.' },
  { h: 'Access your dashboard', p: 'You’ll be set up on your dashboard where you can view your program, track progress, and see your upcoming sessions.' },
  { h: 'Show up and be coached', p: 'From your first session, your coach guides you through every workout and explains and adjusts each exercise in detail.' },
];

const WHO = [
  'You want professional coaching, but 1-on-1 pricing isn’t sustainable in the long run',
  'You’ve been training alone and feel like you’ve plateaued, lost direction, or aren’t sure what you’re doing is working',
  'You’re returning to training after time away – injury, a busy period at work, or years of other priorities',
  'You want a training approach that takes longevity seriously: building and maintaining muscle mass, protecting joints, addressing structural imbalances',
  'You value having a program you can trust rather than improvising your way through each session',
  'You want the energy of training alongside others, without the noise of a large class or a coach who doesn’t know your name or doesn’t have the time to cater to your specific needs',
];

const FAQS = [
  { q: 'How many people are in a semi-private session?', a: `<p>Sessions run with a maximum of 3 people per coach. That cap is what preserves the coaching quality that makes the format work. Your coach can watch and adjust every person in the session, with enough capacity to give you all detailed attention.</p>` },
  { q: 'Can we all train at the same time if we book together?', a: `<p>Yes, with one thing to know about how sessions are structured. Normally clients start on a staggered schedule, with a new person beginning every 15 minutes, so the coach can give each person focused attention during their warm-up and early sets.</p><p>If you want to book with a friend, partner or colleague, you can both start in the same slot rather than staggered. You’ll be in the gym at the same time, training alongside each other, but your programs stay individual. It’s not a couples class, it’s two people getting coached simultaneously, in the same space.</p>` },
  { q: 'Do I need training experience to start?', a: `<p>No. Your starting point is assessed in your free consultation. Beginners and experienced lifters both use this format; the programs look very different, but the structure and coaching quality are the same.</p>` },
  { q: 'How is this different from a group fitness class?', a: `<p>In a group class, everyone follows the same workout. In a semi-private session, every person has their own program. Your exercises, your load, your progressions, all of it based on your assessment, your history and your goals.</p>` },
  { q: 'Is semi-private training right for me if I’m over 40?', a: `<p>Yes, and it’s often the most appropriate format at this stage. Training in your 40s and 50s looks very different to training in your 20s, and it requires more precision than most people realise: managing joint load carefully, building bone density, preserving and increasing muscle mass, identifying structural imbalances before they become problems. Semi-private coaching provides that level of attention in a way independent training or group classes can’t.</p>` },
  { q: 'What does a typical session involve?', a: `<p>A structured training block built around compound movements and mobility work relevant to your goals. You’ll typically complete 5–8 exercises per session. Conditioning is included where appropriate.</p>` },
];

const body = `
<section class="phero">
  <div class="wrap phero-in">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${PAGES.home.file}">Home</a> <span>/</span> <span>Semi-Private Personal Training</span></nav>
    <p class="eyebrow">Flagship offer · ${BIZ.suburb}, Northern Beaches</p>
    <h1>Semi-Private Personal Training Northern Beaches — Personalised Coaching, Shared Experience</h1>
    <p class="lede">Personal training, shared with a small number of people. Your own program, written from your own assessment, coached in real time — from $60 a session when you train three times a week.</p>
    <div class="btn-row" style="margin-top:1.6rem">
      <a class="btn btn-primary" href="${BOOK}">Book your free consultation ${I.arrowRight}</a>
      <a class="btn btn-ghost" href="#cost">See the cost comparison</a>
    </div>
  </div>
</section>

${reviewsBar()}

<!-- HERO VISUAL: the best-of-both-worlds spectrum -->
<section>
  <div class="wrap">
    <div class="sec-head center">
      <p class="eyebrow center">Where semi-private sits</p>
      <h2>Between a group class and a private session — with the strengths of both</h2>
      <p class="lede">You get your own program and a coach watching your technique, the way you would one-on-one — at a price closer to a class than a private session.</p>
    </div>
    <div class="spectrum">
      <div class="spec-col">
        <span class="spec-lbl">Group fitness class</span>
        <h3>One workout, everyone</h3>
        <div class="spec-figs">${fig('coach')}<span class="sep">:</span>${fig().repeat(6)}<span style="font-size:.85rem;font-weight:600">+</span></div>
        <ul class="spec-meta">
          <li>Cost per session <b>$15–$45</b></li>
          <li>Your own program <b>No</b></li>
          <li>Form corrected <b>Rarely</b></li>
          <li>Progression tracked <b>No</b></li>
        </ul>
        <p class="spec-verdict">Affordable and social, but the workout isn’t yours and nobody is watching your technique.</p>
      </div>
      <div class="spec-col hi">
        <span class="spec-lbl">Semi-private at Solve</span>
        <h3>Three people, three programs</h3>
        <div class="spec-figs">${fig('coach')}<span class="sep">:</span>${fig().repeat(3)}</div>
        <ul class="spec-meta">
          <li>Cost per session <b>$60 at 3&times;/wk</b></li>
          <li>Your own program <b>Yes</b></li>
          <li>Form corrected <b>Almost every set</b></li>
          <li>Progression tracked <b>Yes — dashboard</b></li>
        </ul>
        <p class="spec-verdict"><strong>The coaching quality of 1-on-1 at a price that makes three sessions a week realistic — which is where results actually compound.</strong></p>
        <a class="btn btn-primary" href="${BOOK}" style="margin-top:auto">Book a free consult</a>
      </div>
      <div class="spec-col">
        <span class="spec-lbl">1-on-1 personal training</span>
        <h3>Undivided attention</h3>
        <div class="spec-figs">${fig('coach')}<span class="sep">:</span>${fig()}</div>
        <ul class="spec-meta">
          <li>Cost per session <b>$120–$165</b></li>
          <li>Your own program <b>Yes</b></li>
          <li>Form corrected <b>Every set</b></li>
          <li>Progression tracked <b>Yes</b></li>
        </ul>
        <p class="spec-verdict">The right format for complex rehab or a defined short-term goal — but hard to sustain at three sessions a week. <a href="${PAGES.one.file}" style="color:var(--accent);font-weight:600">See 1-on-1 →</a></p>
      </div>
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap">
    <div class="split wide-l">
      <div class="prose">
        <p class="eyebrow">The format</p>
        <h2 style="margin-top:0">What is semi-private personal training?</h2>
        <p>Semi-private personal training means personal training, shared with a small number of people. You get an individualised program tailored to your goals and experience, guided by experts to give you the best training for your health and longevity.</p>
        <p>Sessions at Solve run with <strong>2–3 people per coach</strong>. The group is small enough that your movement is being watched, your form is being corrected, and you’re being guided for the entire session.</p>
        <p class="pullquote">It’s not a class you follow. It’s your program, coached — with two other people in the room doing theirs.</p>
      </div>
      <div class="split-media tall">${img(IMG.trio, 'Max coaching two clients at once, each working through her own exercise', 'Semi-Private PT Northern Beaches — Solve PT')}</div>
    </div>
  </div>
</section>

<section id="compare" class="sec-ivory">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">How it compares</p>
      <h2>Same weekly spend. Three coached sessions instead of one.</h2>
      <p class="lede">This is the best-value way to train effectively rather than the cheapest way to have a gym membership.</p>
    </div>
    <div class="cmp-scroll">
      <table class="cmp">
        <thead><tr>
          <th scope="col"></th>
          <th scope="col">Gym alone</th>
          <th scope="col">Group training</th>
          <th scope="col">Gym + 1 PT session</th>
          <th scope="col" class="col-hi">Semi-private at Solve</th>
        </tr></thead>
        <tbody>
          <tr><td>A program written for your body &amp; goals</td><td><span class="no">✕</span></td><td><span class="no">✕</span></td><td><span class="yes">✓</span></td><td class="col-hi"><span class="yes">✓</span></td></tr>
          <tr><td>Technique corrected while you train</td><td><span class="no">✕</span></td><td><span class="maybe">sometimes</span></td><td><span class="yes">✓</span></td><td class="col-hi"><span class="yes">✓</span></td></tr>
          <tr><td>Coached every session you train</td><td><span class="no">✕</span></td><td><span class="yes">✓</span></td><td><span class="no">✕</span></td><td class="col-hi"><span class="yes">✓</span></td></tr>
          <tr><td>Built-in accountability</td><td><span class="no">✕</span></td><td><span class="yes">✓</span></td><td><span class="maybe">sometimes</span></td><td class="col-hi"><span class="yes">✓</span></td></tr>
          <tr><td>Private gym</td><td><span class="no">✕</span></td><td><span class="no">✕</span></td><td><span class="no">✕</span></td><td class="col-hi"><span class="yes">✓</span></td></tr>
          <tr><td>In and out in 45 minutes</td><td><span class="no">✕</span></td><td><span class="yes">✓</span></td><td><span class="no">✕</span></td><td class="col-hi"><span class="yes">✓</span></td></tr>
        </tbody>
        <tfoot>
          <tr><td>Sessions per week</td><td>3</td><td>3</td><td>1</td><td class="col-hi">3</td></tr>
          <tr><td>Coached sessions</td><td>0</td><td>3</td><td>1</td><td class="col-hi">3</td></tr>
          <tr><td>Cost per week</td><td>$30–$50</td><td>$45–$90</td><td>$30 membership<br>+ $120–$150 per session</td><td class="col-hi"><strong>$180</strong></td></tr>
        </tfoot>
      </table>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">The difference</p>
      <h2>Why you’ll love semi-private personal training</h2>
    </div>
    <div class="grid g2">
      ${HOW.map((h) => `<article class="card"><span class="icon-tile">${h.i}</span><h3>${h.h}</h3><p>${h.p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap">
    <div class="split wide-r">
      <div>
        <p class="eyebrow">Getting started</p>
        <h2>Four steps from first call to first session</h2>
        <p class="lede">Nothing is programmed until we’ve seen how you move — and that happens inside the free consult, so you can start straight after.</p>
        <div class="split-media" style="margin-top:1.6rem;aspect-ratio:16/9">${img(IMG.sledCoached, 'A client pushing the sled while Max coaches, with other clients training in the background', 'Small Group Training Northern Beaches — Solve PT')}</div>
      </div>
      <div class="steps">
        ${STEPS.map((s) => `<article class="step"><h3>${s.h}</h3><p>${s.p}</p></article>`).join('')}
      </div>
    </div>
  </div>
</section>

<!-- COST COMPARISON -->
<section id="cost">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Semi-private vs 1-on-1</p>
      <h2>Cost comparison &amp; value</h2>
      <p class="lede">1-on-1 offers the highest level of individual attention, and it’s the right format for complex rehabilitation, highly specific performance goals, or a period where concentrated coaching is necessary. The problem is sustaining it.</p>
    </div>

    <div class="split">
      <div class="prose">
        <p>At 1-on-1 rates, most people can’t train often enough or for long enough to see what’s actually possible, or they can afford a single session a week and are left to exercise alone for the rest of it. They buy a block, the budget runs out, and they’re back to managing things on their own before they’ve built the habits or the foundation they need.</p>
        <p>Three semi-private sessions a week at Solve costs $180. Compare that to the most common alternative: a gym membership at around $30 a week, plus a single 1-on-1 PT session at $120–$150. You’ve already spent $150–$180 and you’ve got one coached session to show for it, plus a membership you may or may not use.</p>
        <p class="pullquote">For people who aren’t going to the gym independently, that model is a poor return. Semi-private delivers the same coaching quality at a cost that makes three coached sessions a week achievable. That frequency is where results compound.</p>
        <p>At Solve there’s <strong>no membership to pay for</strong> — facility access is included in the session price.</p>
      </div>
      <div>
        <div class="card" style="padding:clamp(1.4rem,2.4vw,2rem)">
          <h3 style="margin-bottom:.2rem">Same weekly spend. Very different week.</h3>
          <p style="font-size:.88rem;color:var(--muted);margin-bottom:0">Per week, Northern Beaches</p>
          <div class="bars">
            <div class="bar-row bar-a">
              <div class="bar-lbl"><span>Gym membership + 1 × PT session</span><b>$150–$180</b></div>
              <div class="bar-track"><i style="width:36%"></i></div>
              <p class="bar-note">${I.check.replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;color:var(--evergreen)"')} 1 coached session ·
              <span style="color:#A05B4A">✕ 6 days unsupervised</span></p>
            </div>
            <div class="bar-row bar-b">
              <div class="bar-lbl"><span>3 × semi-private at Solve</span><b>$180</b></div>
              <div class="bar-track"><i style="width:36%"></i></div>
              <p class="bar-note">${I.check.replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;color:var(--evergreen)"')} 3 coached sessions · own program each time · progress tracked · no membership required</p>
            </div>
            <div class="bar-row bar-a" style="opacity:.72">
              <div class="bar-lbl"><span>3 × 1-on-1 at Solve</span><b>$495</b></div>
              <div class="bar-track"><i style="width:100%;background:var(--evergreen)"></i></div>
              <p class="bar-note">Excellent coaching — but few people sustain it long enough for the habit to stick.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div style="margin-top:clamp(34px,4.5vw,56px)">
      <h3 style="margin-bottom:.35rem">What it costs</h3>
      <p style="color:var(--muted);font-size:.95rem;margin-bottom:1.3rem;max-width:62ch">Semi-private is billed weekly, based on how often you train. The more you train, the less each session costs.</p>
      ${tiers()}
    </div>

    <div style="margin-top:clamp(30px,4vw,50px)">
      <h3>Who benefits most from each format</h3>
      <div class="grid g2" style="margin-top:1rem">
        <div class="card" style="border-color:var(--terracotta);border-width:2px">
          <span class="icon-tile terra">${I.semiPrivate}</span>
          <h3>Semi-private suits you if…</h3>
          <p>Your goals sit in the territory of strength, body composition, longevity, mobility or general conditioning and you don’t have any major training restrictions that require constant attention.</p>
        </div>
        <div class="card">
          <span class="icon-tile">${I.oneOnOne}</span>
          <h3>1-on-1 suits you if…</h3>
          <p>You’re working through complex rehabilitation, have significant movement restrictions requiring full-session attention, or have a specific short-term performance goal. Some clients use 1-on-1 for a defined period and then transition into semi-private as their foundation builds.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap-narrow">
    <div class="sec-head center">
      <p class="eyebrow center">Fit check</p>
      <h2>Who is semi-private training for?</h2>
      <p class="lede">Semi-private training at Solve is the right fit if:</p>
    </div>
    <ul class="checklist">${WHO.map((w) => `<li>${I.check}<span>${w}</span></li>`).join('')}</ul>
    <p style="margin-top:1.4rem;text-align:center;color:var(--muted);font-size:.95rem">If you’re newer to structured training, semi-private is an appropriate starting point.</p>
  </div>
</section>

${faqBlock(FAQS, { eyebrow: 'Semi-private FAQs', heading: 'Semi-private training questions', id: 'faq' })}

<section>
  <div class="wrap-narrow" style="text-align:center">
    <p class="eyebrow center">Next step</p>
    <h2>Book your semi-private session</h2>
    <p class="lede">The first step is a free 1-on-1, 45-minute consultation. We’ll look at where you are now, what you’re working toward, and whether semi-private training is the right format for your goals and your schedule.</p>
    <div class="btn-row" style="justify-content:center;margin-top:1.4rem">
      <a class="btn btn-primary" href="${BOOK}">Book your free consultation ${I.arrowRight}</a>
    </div>
  </div>
</section>

${latestPosts({ routes: ['blog-semi-vs-1on1', 'blog-semi-private-vs-group', 'blog-busy-schedule', 'blog-how-often', 'blog-pt-cost', 'blog-getting-to-the-studio'] })}

${ctaBand({ h: 'Not sure it’s the right format?', p: 'Book the free consult and we’ll tell you what we think — including if we think 1-on-1 is the better fit for where you are right now.' })}
`;

export const PAGE = {
  key: 'semi',
  title: 'Semi-Private PT Northern Beaches | Solve PT',
  description: 'Semi-private personal training in Brookvale, Northern Beaches. Train with a friend or small group — personalised programs, real coaching. Book a free consult.',
  canonical: URL,
  body,
  schema: [
    faqSchema(FAQS),
    serviceSchema({ name: 'Semi-Private Personal Training', description: '1-on-3 semi-private personal training on the Northern Beaches. Individual programs, real-time coaching, 45-minute sessions.', price: '60', unit: 'session', url: URL }),
    {
      '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL,
      name: 'Semi-Private PT Northern Beaches | Solve PT',
      about: { '@id': `${BIZ.origin}/#business` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Semi-Private Personal Training', item: URL },
        ],
      },
    },
  ],
};

export default page(PAGE);
