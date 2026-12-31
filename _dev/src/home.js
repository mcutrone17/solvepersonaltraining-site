import { I, stars } from './theme.js';
import { BIZ, GBP, ADDRESS, IMG, PAGES, BOOK, img, page, faqSchema, serviceSchema } from './shell.js';
import { reviewsBar, faqBlock, locationBlock, ctaBand, servicesBlock } from './blocks.js';
import { latestPosts } from './blog.js';


// ---- 6 reasons semi-private works ----
const REASONS = [
  { i: I.program, h: 'Personalised programming', p: 'We program and adjust everything according to your body and your goals. You just need to turn up and let us guide you through your plan.' },
  { i: I.stopwatch, h: 'Time efficient', p: 'No shared equipment, no queues. You’re in and out in 45 minutes, every session.' },
  { i: I.calendarCheck, h: 'Built-in accountability', p: 'A booked session with a coach expecting you means you can’t cancel on yourself — so you train consistently enough to see and feel progress.' },
  { i: I.groupUp, h: 'A room that pulls you up', p: 'Training next to a couple of others is more motivating and more fun than going it alone. You get the buzz of a group without being just another face in a class.' },
  { i: I.privateSpace, h: 'Private and well equipped', p: 'A private, focused and safe space to work on yourself without the chaos or egos of a busy commercial gym. Parking available on site.' },
  { i: I.flexTime, h: 'Flexible timing', p: 'Appointments available every 15 minutes during gym opening hours, so training fits the week you actually have.' },
];

// ---- 6 longevity pillars (the Solve Longevity Dashboard) ----
const PILLARS = [
  { i: I.strength, h: 'Strength', p: 'How strong you are, and whether your strength is balanced across your body.', m: 'Key lifts · left/right balance', w: 78 },
  { i: I.mobility, h: 'Mobility', p: 'Moving freely through a full range and minimising stiffness or pain.', m: 'Range of motion screen', w: 64 },
  { i: I.balance, h: 'Balance', p: 'As we age this becomes increasingly important to actively train.', m: 'Single-leg + stability tests', w: 52 },
  { i: I.heart, h: 'Heart & metabolic health', p: 'Intermittent assessment of blood pressure and waist-hip ratio (optional).', m: 'Blood pressure · waist-hip ratio', w: 70 },
  { i: I.bodyComp, h: 'Muscle, fat & bone', p: 'Lean muscle, healthy body fat %, bone mineral density (optional).', m: 'Skinfolds · lean mass · BMD', w: 61 },
];

const FAQS = [
  {
    q: 'How much does a personal trainer cost on the Northern Beaches?',
    a: `<p>Across Sydney, 1-on-1 personal training typically runs <strong>$120–$150 per session</strong>. Semi-private training generally sits between $50 and $70 per session.</p>
    <table class="mini-table"><thead><tr><th>At Solve, ${BIZ.suburb}</th><th>From</th></tr></thead><tbody>
    <tr><td>1-on-3 Semi-Private Longevity Training (45 min)</td><td>$90–$180 / week</td></tr>
    <tr><td>1-on-1 Personal Training (45 min)</td><td>$165 / session</td></tr>
    <tr><td>Weight Loss & Nutrition Coaching</td><td>$300 / month</td></tr></tbody></table>
    <p>Semi-private is billed weekly by how often you train: <strong>$90 for one session a week, $135 for two, $180 for three</strong> — which works out at $60 a session at three times a week. Facility access is included; there’s no separate gym membership.</p>
    <p>Three semi-private sessions a week costs $180 – roughly what most people pay for a single 1-on-1 session plus a gym membership. Every new client starts with a free consultation, so you can confirm the right format before paying anything.</p>`,
  },
  {
    q: 'What is longevity training, and how is it different from a normal gym program?',
    a: `<p>Longevity training targets the physical qualities that determine how well you function in your 60s, 70s and beyond: strength, mobility, balance, bone density and body composition. The programs are built to protect the physical capacities that keep you independent, active and free from pain.</p>
    <p>In practice that means progressive strength work as the foundation, with mobility and balance trained deliberately according to your needs. <a href="#longevity">See what we track and measure →</a></p>`,
  },
  {
    q: 'Should I choose semi-private or 1-on-1 personal training?',
    a: `<p>Semi-private is our flagship format and where most of our clients train. One coach works with three people at once, each following their own individual program, at $60 a session when you train three times a week. You get coached technique, real-time correction and progression at a price that makes three sessions a week cost the same as one PT session a week plus a gym membership.</p>
    <p>1-on-1 at $165 gives you undivided attention for the full session. It’s the right call for complex rehabilitation, significant movement restrictions, or a defined short-term performance goal. Some clients use 1-on-1 for a block and then move into semi-private once their foundation is built. If you’re not sure, the free consultation exists to answer exactly this.</p>`,
  },
  {
    q: 'I’m in my 50s and haven’t trained in years – is it too late to start?',
    a: `<p>No. Strength, mobility, bone density and balance all respond to training at any age – and the later you start, the more each of those matters for staying independent.</p>
    <p>Everyone begins with a free consultation and a functional movement assessment, so your program is built around what your body can do right now, not what it could do twenty years ago. Semi-private sessions cap at three clients per coach, which means your technique is watched and corrected every session rather than left to chance.</p>`,
  },
  {
    q: 'What if I have an injury or a health condition?',
    a: `<p>Most people who come to us are managing some sort of injury. Your free consultation covers training history, injury history and current limitations before a single exercise is programmed, and movements are selected and loaded to work with the issue rather than around it.</p>
    <p>If you’re being managed by a physiotherapist or specialist, we like to coordinate with them, work within the parameters they’ve set and share session notes.</p>`,
  },
  {
    q: 'How many times a week should I strength train?',
    a: `<p>For most people seeking to improve strength, muscle mass and mobility for longevity rather than for sports competition, two to three coached sessions a week is the sweet spot – enough stimulus to build strength and bone density, and sustainable alongside work and family.</p>
    <p>The semi-private format exists precisely so that frequency is affordable.</p>`,
  },
  {
    q: 'Does strength training really improve bone density?',
    a: `<p>Yes, progressive resistance training is one of the few interventions shown to slow, and in some cases reverse, age-related bone mineral density loss. This matters more after the age of 35, with muscle mass declining at 3–8% per decade without strength training.</p>
    <p>A caveat is that strength training <strong>must</strong> be loaded and progressed over time for there to be significant benefits.</p>`,
  },
  {
    q: 'What happens at the free consultation?',
    a: `<p>It’s a 45-minute conversation. We go through your goals, training history, injuries and schedule, run a functional movement assessment, walk you through the gym, and tell you which format we think fits for you.</p>
    <p>The assessment happens inside the consult, so there’s no separate appointment before your first session — most people start straight after. You leave knowing exactly what training with us would look like, what it costs, and what your first block would involve. No obligation to continue.</p>`,
  },
  {
    q: 'Where are you based, and is there parking?',
    a: `<p>We’re at ${BIZ.venue}, ${BIZ.street}, ${BIZ.suburb} ${BIZ.state} ${BIZ.post}, with free parking on site. It’s a private gym, not a commercial gym floor, so there’s no waiting for equipment. We’re open 6:00am – 6:30pm.</p>
    <p>We train clients from right across the Northern Beaches, including Freshwater, Curl Curl, Dee Why, Manly, Queenscliff, Balgowlah, Seaforth, Collaroy and Narrabeen. <a href="${GBP.url}" rel="noopener">Get directions →</a></p>`,
  },
];

const body = `
<!-- ============ 1. HERO ============ -->
<section class="hero on-dark" style="padding:0">
  <div class="hero-bg">
    <img src="${IMG.hero}" alt="Max coaching a client through an overhead dumbbell press while another client trains alongside, Solve Personal Training, Brookvale" fetchpriority="high" decoding="async">
  </div>
  <div class="wrap hero-inner">
    <div>
      <p class="eyebrow">Longevity personal training · ${BIZ.suburb}, Northern Beaches</p>
      <h1>Longevity-Focused Personal Training <span class="thin">on the Northern Beaches</span></h1>
      <p class="lede">Train to build strength and mobility for lasting health. Stay strong, mobile and free from pain. Real, personalised coaching delivered in a small group of 3 at a private gym in ${BIZ.suburb}.</p>
      <div class="btn-row" style="margin-top:1.7rem">
        <a class="btn btn-primary" href="${BOOK}">Book your free consultation ${I.arrowRight}</a>
        <a class="btn btn-ghost" href="#services">See training options &amp; pricing</a>
      </div>
      <div class="stat-row">
        <div class="stat"><b>1:3</b><span>Coach to client ratio</span></div>
        <div class="stat"><b>45 min</b><span>Complete session</span></div>
        <div class="stat"><b>From $60</b><span>Per session, 3&times;/week</span></div>
        <div class="stat"><b><a href="${GBP.reviewsUrl}" rel="noopener" style="color:inherit;text-decoration:none;border-bottom:1px solid rgba(244,243,241,.35)">5.0 &#9733;</a></b><span>Rated on Google</span></div>
      </div>
    </div>
  </div>
</section>

<!-- ============ 2. GOOGLE REVIEWS BAR ============ -->
${reviewsBar()}

<!-- ============ 3. SEMI-PRIVATE CORE OFFER ============ -->
<section id="semi-private">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">The core offer</p>
      <h2>Semi-private longevity training in ${BIZ.suburb}</h2>
      <p class="lede">With one trainer per three people, you get the attention to detail, accountability and personalised programming of personal training, but at a lower cost.</p>
    </div>

    <div class="grid g3">
      ${REASONS.map((r, n) => `
      <article class="card rel">
        <span class="card-num">0${n + 1}</span>
        <span class="icon-tile">${r.i}</span>
        <h3>${r.h}</h3>
        <p>${r.p}</p>
      </article>`).join('')}
    </div>

    <!-- Strength & mobility trained together -->
    <div class="split" style="margin-top:clamp(40px,5vw,72px)">
      <div class="split-media">${img(IMG.squat, 'Max coaching a client through a back squat at Solve Personal Training, Brookvale', 'Strength Training Northern Beaches — Solve PT')}</div>
      <div>
        <p class="eyebrow">How we train</p>
        <h2 style="font-size:clamp(1.6rem,1.2rem + 1.5vw,2.3rem)">Strength and mobility, trained together — not bolted on</h2>
        <p>Most programs treat mobility as a warm-up you rush through and strength as the real work. That’s why people get stronger in a narrower and narrower range, and end up stiff, sore and cautious.</p>
        <p>We train them as one system. Range comes first, then we load it — so the movement you gain is movement you can actually use and defend under weight.</p>
        <div class="grid g2" style="margin-top:1.6rem">
          <div class="card"><span class="icon-tile terra sm" style="margin-bottom:.8rem">${I.mobility}</span>
            <h3 style="font-size:1.05rem">Loaded mobility</h3>
            <p>Range of motion trained under load, so new range becomes usable strength rather than a stretch that disappears by Thursday.</p></div>
          <div class="card"><span class="icon-tile terra sm" style="margin-bottom:.8rem">${I.strength}</span>
            <h3 style="font-size:1.05rem">Progressive strength</h3>
            <p>Compound movements loaded in a planned progression, with 5–8 exercises per session and conditioning added where it fits your goals.</p></div>
        </div>
        <div class="btn-row" style="margin-top:1.5rem">
          <a class="btn btn-dark" href="${PAGES.semi.file}">How semi-private training works ${I.arrowRight}</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ 4. SERVICES ============ -->
${servicesBlock()}

<!-- ============ 5. THE METHOD — TRAINING FOR LONGEVITY ============ -->
<section id="longevity" class="sec-dark">
  <div class="wrap on-dark">
    <div class="split wide-r" style="align-items:end;margin-bottom:clamp(26px,3.5vw,44px)">
      <div>
        <p class="eyebrow">The method</p>
        <h2 style="margin-bottom:0">Training for Longevity</h2>
      </div>
      <div>
        <p class="lede" style="margin:0">Fitness is a core component of health and longevity. We look after the physical pillars of longevity: strength, muscle, bone density, mobility and healthy weight.</p>
      </div>
    </div>

    <div class="split wide-l" style="align-items:center;margin-bottom:clamp(30px,4vw,50px)">
      <div>
        <p style="color:var(--white);margin:0">While we care about longevity, we’re only one component of your longevity plan. For sleep studies, blood work and clinical longevity-oriented optimisation, speak to your doctor, or we can recommend alternative service providers. We stick to what we do best: helping you move, look and feel better for the long run.</p>
      </div>
      <div class="split-media">${img(IMG.ankleMob, 'Max coaching ankle mobility on a slant board at Solve Personal Training, Brookvale', 'Training for Longevity — Solve PT')}</div>
    </div>

    <div class="dash">
      <div class="dash-chrome">
        <span class="dots"><i></i><i></i><i></i></span>
        <span class="dash-title">As you train, we track and measure</span>
        <span class="dash-live"><i></i>Every block</span>
      </div>
      <div class="dash-grid">
        ${PILLARS.map((p, n) => `
        <article class="pillar${p.opt ? ' optional' : ''}">
          <div class="pillar-top">
            <span class="pillar-ico">${p.i}</span>
            <span class="pillar-n">0${n + 1}</span>
          </div>
          <h3>${p.h}</h3>
          <p>${p.p}</p>
          <div class="meter"><i style="width:${p.w}%"></i></div>
          <span class="metric">${p.m}</span>
        </article>`).join('')}
      </div>
    </div>
    <p style="margin-top:1.2rem;font-size:.82rem;color:var(--white);text-align:center">Meter positions are illustrative.</p>
  </div>
</section>

<!-- ============ 6. MEET MAX ============ -->
<section class="sec-ivory">
  <div class="wrap">
    <div class="split wide-r">
      <div class="split-media tall">${img(IMG.maxConsult, `Max, founder and head coach at Solve Personal Training, going through a program with a client in ${BIZ.suburb}`, 'Meet Max — Solve PT')}</div>
      <div>
        <p class="eyebrow">Meet your coach</p>
        <h2>Max — founder &amp; head coach</h2>
        <p class="lede">“I started Solve because I know firsthand how transformative focusing on health and fitness can be, not just for your body, but for everything in your life.”</p>
        <p><strong>Every program is written by Max</strong>, and any coach delivering a session works to the same standard and to his programming. That’s the reason the semi-private cap is three and not eight — past that, the coaching stops being coaching.</p>
        <ul class="ticks green" style="margin-bottom:1.4rem">
          <li>${I.check}<span><strong>Bachelor of Science</strong>, Dean’s Award for Academic Excellence — programs grounded in evidence, not trends</span></li>
          <li>${I.check}<span><strong>Nationally recognised Nutritionist</strong>, with specialist training in sustainable fat loss and body composition</span></li>
          <li>${I.check}<span>Developed under elite industry mentors and specialists</span></li>
          <li>${I.check}<span>Comfortable working alongside your physio or specialist</span></li>
        </ul>
        <a class="btn btn-dark" href="${PAGES.about.file}">Learn more about Max ${I.arrowRight}</a>
      </div>
    </div>
  </div>
</section>

<!-- ============ 7. LOCATION ============ -->
${locationBlock()}

<!-- ============ 8. FAQ ============ -->
${faqBlock(FAQS, {
  eyebrow: 'Questions, answered',
  heading: 'Personal training on the Northern Beaches — FAQ',
  intro: 'Built from what people actually ask us about cost, format, age and injury.',
})}

<!-- ============ 9. FROM THE BLOG ============ -->
${latestPosts()}

<!-- ============ 10. FINAL CTA ============ -->
${ctaBand()}
`;

export const PAGE = {
  key: 'home',
  title: 'Personal Trainer Northern Beaches | Solve PT',
  description: 'Semi-private longevity personal training in Brookvale, Northern Beaches. Build strength, mobility and lasting health with expert coaching in a private gym.',
  canonical: `${BIZ.origin}/`,
  body,
  schema: [
    faqSchema(FAQS),
    serviceSchema({ name: 'Semi-Private Personal Training', description: '1-on-3 semi-private longevity personal training, 45-minute sessions, individual programs.', price: '60', unit: 'session', url: `${BIZ.origin}/semi-private-personal-training-northern-beaches/` }),
    serviceSchema({ name: '1-on-1 Personal Training', description: 'Private one-on-one personal training for rehabilitation, movement restrictions and specific goals.', price: '165', unit: 'session', url: `${BIZ.origin}/personal-training-northern-beaches/` }),
    serviceSchema({ name: 'Weight Loss & Nutrition Coaching', description: 'Evidence-based fat loss and nutrition coaching paired with resistance training. GLP-1 friendly.', price: '300', unit: 'month', url: `${BIZ.origin}/weight-loss-nutrition-northern-beaches/` }),
    {
      '@type': 'WebPage',
      '@id': `${BIZ.origin}/#webpage`,
      url: `${BIZ.origin}/`,
      name: 'Personal Trainer Northern Beaches | Solve PT',
      about: { '@id': `${BIZ.origin}/#business` },
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` }] },
    },
  ],
};

export default page(PAGE);
