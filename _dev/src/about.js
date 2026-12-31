import { I } from './theme.js';
import { BIZ, ADDRESS, IMG, PAGES, BOOK, img, page, faqSchema } from './shell.js';
import { reviewsBar, faqBlock, ctaBand } from './blocks.js';

const URL = `${BIZ.origin}/about/`;

// Credentials taken verbatim from the "Standards" section of the current solvehf.com.au
const CREDS = [
  { i: I.book, h: 'Bachelor of Science', p: 'Awarded the Dean’s Award for Academic Excellence — programs grounded in rigorous evidence, not fitness trends.' },
  { i: I.nutrition, h: 'Nationally recognised Nutritionist', p: 'With specialist training in sustainable fat loss and body composition.' },
  { i: I.users3, h: 'Certified Personal Trainer', p: 'Including time at Ultimate Performance, about as rigorous as commercial personal training gets.' },
  { i: I.handshake, h: 'Trained under elite coaches', p: 'Olympians, S&C staff from professional rugby clubs, sprint coaches who’d worked with NFL teams, and international-level rugby coaches.' },
];

const PRINCIPLES = [
  { i: I.users3, h: 'Three people. Never more.', p: 'The cap is three because past that, coaching stops being coaching. It’s the constraint the whole business is built around, and it’s the one thing we won’t stretch to fit another booking in.' },
  { i: I.filePen, h: 'Every program is written by Max.', p: 'Any coach delivering a session works to the same standard and to Max’s programming. The plan doesn’t change depending on who’s on the floor that morning.' },
  { i: I.chart, h: 'If we can’t measure it, we don’t claim it.', p: 'Strength, mobility, balance, body composition and bone density are all tracked. You should be able to see progress, not take it on faith.' },
  { i: I.handshake, h: 'We stay in our lane.', p: 'We look after the physical pillars of longevity. Bloods, sleep studies and clinical optimisation belong with your doctor, and we’ll happily coordinate with them rather than talk over them.' },
];

const FAQS = [
  { q: 'Who will actually be coaching me?', a: `<p>Every program is written by Max, and he delivers the majority of sessions himself. Other coaches work in some sessions and cover when he’s away — and any coach delivering a session works to the same standard and to Max’s programming.</p><p>It’s also why the semi-private cap is three rather than eight: beyond that, the format stops delivering what it promises, regardless of who’s coaching.</p>` },
  { q: 'What are Max’s qualifications?', a: `<p>A Bachelor of Science (awarded the Dean’s Award for Academic Excellence), a personal training certification, and accreditation as a nationally recognised Nutritionist. Coaching practice was developed under elite industry mentors and specialists.</p>` },
  { q: 'Why longevity rather than general fitness?', a: `<p>Because the things that determine how well you function at 70 – strength, muscle mass, bone density, mobility and balance – are trainable now and much harder to recover later. Chasing a number on the scale or a single personal best doesn’t protect any of them. <a href="${PAGES.home.file}#longevity">See what we track and measure →</a></p>` },
  { q: 'Where is Solve based?', a: `<p>At ${BIZ.venue}, ${BIZ.street}, ${BIZ.suburb} ${BIZ.state} ${BIZ.post}, with free parking on site. We’re open 6:00am – 6:30pm. Solve previously operated out of Freshwater, and we still train plenty of clients from Freshwater, Curl Curl, Queenscliff and Manly — it’s a short drive down the hill.</p>` },
];

const body = `
<section class="phero">
  <div class="wrap phero-in">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${PAGES.home.file}">Home</a> <span>/</span> <span>About Max</span></nav>
    <p class="eyebrow">Founder &amp; head coach</p>
    <h1>Meet Max</h1>
    <p class="lede">“I started Solve because I know firsthand how transformative focusing on health and fitness can be, not just for your body, but for everything in your life.”</p>
    <div class="btn-row" style="margin-top:1.6rem">
      <a class="btn btn-primary" href="${BOOK}">Book a free consultation ${I.arrowRight}</a>
      <a class="btn btn-ghost" href="${PAGES.semi.file}">See how we train</a>
    </div>
  </div>
</section>

${reviewsBar()}

<section>
  <div class="wrap">
    <div class="split wide-l">
      <div class="prose">
        <p class="eyebrow">The story</p>
        <h2 style="margin-top:0">About Max</h2>
        <p>Max has been training seriously for fifteen years, most of it under some amazing coaches, including Olympians, strength and conditioning staff out of professional rugby clubs, sprint coaches who’d worked with NFL teams, and international-level rugby coaches running the programs he came up through. From these environments, Max has learned how elite training programs are able to build four or five qualities at once: strength, power, aerobic base, movement quality and recovery, all year round, knowing when to dial each component up or down.</p>
        <p>That’s the actual skill in longevity training, and it’s why most six-week transformation coaching doesn’t transfer to it. Getting someone lean is a single-variable goal. Keeping someone strong, mobile, balanced and independent into their seventies is a multi-variable goal that requires planning on a yearly scale rather than a six-week scale, and it’s the problem Max has spent his whole career around.</p>
        <p>He’s also been to both ends of the physical spectrum himself. Playing front row in rugby he got up to <strong>108kg</strong> and was the strongest he’d ever been, and genuinely fit with it, because he finally had good coaching and was eating to support it. Three years later he and three mates ran <strong>80 marathons in 79 days</strong> down the east coast of the United States for cancer research, and he came out of that with less muscle on him than he’d had since he was fifteen. Same body, opposite stimulus, completely different outcome.</p>
        <p>Neither end is a good place to live. Very heavy and very strong isn’t sustainable and doesn’t age well. Very lean and very aerobic leaves you fragile and susceptible to a range of health issues. What he’s spent the last few years doing, on himself and with clients, is working out how to hold a sensible middle ground to live a balanced and healthy life.</p>
        <p>The mistakes taught him a lot about training and nutrition. He spent years under-eating through pre-season because he wanted to look a certain way, and trained worse for it. He later ran a fat loss phase far more aggressively than he’d ever put a client through, got very lean, and felt terrible doing it. He now builds phases the way he wishes someone had built them for him, which is slower, in blocks, with maintenance periods in between so the result actually holds.</p>
        <p>On the formal side of qualifications, Max has a Bachelor of Science and a nationally recognised nutrition qualification, and he is a certified personal trainer. He’s worked at Ultimate Performance, an elite personal training business that’s about as rigorous as commercial PT gets, and has coached teams through HYROX and triathlons.</p>
      </div>
      <div class="split-media tall">${img(IMG.maxConsult, 'Max, founder and head coach at Solve Personal Training, Brookvale', 'Meet Max — Solve PT')}</div>
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">The standards</p>
      <h2>What’s behind the coaching</h2>
      <p class="lede">Evidence first, then experience — and the willingness to say when something sits outside our scope.</p>
    </div>
    <div class="grid g4">
      ${CREDS.map((c) => `<article class="card"><span class="icon-tile terra">${c.i}</span><h3>${c.h}</h3><p>${c.p}</p></article>`).join('')}
    </div>
    <div class="stat-row" style="margin-top:clamp(28px,3.5vw,44px)">
      <div class="stat"><b>23kg+</b><span>Lost and kept off</span></div>
      <div class="stat"><b>80</b><span>Marathons in 79 days</span></div>
      <div class="stat"><b>12+ yrs</b><span>Building training habits</span></div>
      <div class="stat"><b>1:3</b><span>Coach to client, never more</span></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">How we work</p>
      <h2>Four things we won’t compromise on</h2>
    </div>
    <div class="grid g2">
      ${PRINCIPLES.map((p, n) => `<article class="card rel"><span class="card-num">0${n + 1}</span><span class="icon-tile">${p.i}</span><h3>${p.h}</h3><p>${p.p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="sec-dark">
  <div class="wrap on-dark">
    <div class="split wide-l" style="align-items:center">
      <div>
        <p class="eyebrow">Who we work with</p>
        <h2>Busy, capable people who don’t have time for trial and error</h2>
        <p class="lede">People who want to improve their health, strength and body composition — and would rather follow a plan built by someone who knows what they’re doing than keep guessing.</p>
        <p style="color:var(--white)">Plenty of our clients arrive with little or no gym experience. We meet you where you are, build confidence with the fundamentals, and progress at your pace. Others arrive strong but stiff, or fit but plateaued, or coming back from an injury they’ve been training around for years. Every one of them starts with the same movement assessment.</p>
        <div class="btn-row" style="margin-top:1.5rem">
          <a class="btn btn-primary" href="${BOOK}">Book a free consultation ${I.arrowRight}</a>
        </div>
      </div>
      <div class="split-media">${img(IMG.shoulderCue, 'Max cueing shoulder position for a client on a seated machine at Solve Personal Training', 'Personal Training Brookvale — Solve PT')}</div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="split wide-r">
      <div class="split-media tall">${img(IMG.gymFloor, `The training floor at ${BIZ.venue}, ${BIZ.suburb}, where Solve Personal Training runs its sessions`, `Personal Trainer ${BIZ.suburb} — Solve PT`)}</div>
      <div class="prose">
        <p class="eyebrow">The move to Brookvale</p>
        <h2 style="margin-top:0">A private gym, not a gym floor</h2>
        <p>Solve now trains out of <strong>${BIZ.venue}</strong> at ${BIZ.street}, ${BIZ.suburb} – a private, fully equipped space with parking on site. No commercial gym floor, no queue for a rack, no music you didn’t choose.</p>
        <p>We moved from Freshwater to get the room and the equipment the semi-private format actually needs. Most of our Freshwater, Curl Curl and Queenscliff clients made the move with us; it’s a few minutes down the hill.</p>
        <a class="btn btn-dark" href="${BOOK}">Come and see it ${I.arrowRight}</a>
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head center">
      <p class="eyebrow center">Inside Solve</p>
      <h2>What a session actually looks like</h2>
      <p class="lede">Real sessions at ${BIZ.venue}, ${BIZ.suburb}. Every movement watched, every client on their own program.</p>
    </div>
    <div class="grid g4">
      <div class="split-media tall">${img(IMG.kneelingCue, 'Max cueing a client through a half-kneeling position')}</div>
      <div class="split-media tall">${img(IMG.handsOn, 'Max giving hands-on feedback during a banded shoulder exercise while another client deadlifts behind')}</div>
      <div class="split-media tall">${img(IMG.ankleAssess, 'Max checking ankle position during slant-board work')}</div>
      <div class="split-media tall">${img(IMG.kneelingSmile, 'A client smiling mid-session as Max coaches her kneeling drill')}</div>
    </div>
  </div>
</section>

${faqBlock(FAQS, { eyebrow: 'About Solve', heading: 'Questions about Max and Solve', id: 'faq' })}

${ctaBand({ h: 'Come in and meet him.', p: 'The free consultation is 45 minutes with Max – your history, your goals, a movement assessment, and a walk through the gym. No obligation to continue.' })}
`;

export const PAGE = {
  key: 'about',
  title: 'About Max — Personal Trainer Brookvale | Solve PT',
  description: 'Meet Max, founder and head coach at Solve Personal Training in Brookvale. BSc with Dean’s Award, nationally recognised Nutritionist, fifteen years under elite coaches.',
  canonical: URL,
  body,
  schema: [
    faqSchema(FAQS),
    {
      '@type': 'Person',
      '@id': `${BIZ.origin}/#max`,
      name: 'Max',
      jobTitle: 'Founder & Head Coach',
      worksFor: { '@id': `${BIZ.origin}/#business` },
      image: `${BIZ.origin}/${IMG.maxAvatar}`,
      knowsAbout: ['Longevity training', 'Strength training', 'Sports nutrition', 'Body composition', 'Semi-private personal training'],
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Bachelor of Science (Dean’s Award for Academic Excellence)' },
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: 'Nationally recognised Nutritionist' },
      ],
    },
    {
      '@type': 'AboutPage', '@id': `${URL}#webpage`, url: URL,
      name: 'About Max — Personal Trainer Brookvale | Solve PT',
      about: { '@id': `${BIZ.origin}/#business` },
      mainEntity: { '@id': `${BIZ.origin}/#max` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` },
          { '@type': 'ListItem', position: 2, name: 'About Max', item: URL },
        ],
      },
    },
  ],
};

export default page(PAGE);
