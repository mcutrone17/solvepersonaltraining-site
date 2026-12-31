import { I } from './theme.js';
import { BIZ, IMG, PAGES, BOOK, img, page, faqSchema, serviceSchema } from './shell.js';
import { reviewsBar, faqBlock, ctaBand } from './blocks.js';
import { latestPosts } from './blog.js';

const URL = `${BIZ.origin}/weight-loss-nutrition-northern-beaches/`;

const APPROACH = [
  { i: I.chart, h: 'It starts with data', p: 'Before we make any recommendations, we need to know where you are, what you’re already eating and your daily activity levels. From there we set targets that are achievable and sustainable. You’ll track your nutrition consistently enough to give us real data on your eating patterns and behaviours. Plus, you’ll learn more about nutrition and what you’re eating. People who track sustain fat loss longer, because they’ve educated themselves about their own habits along the way.' },
  { i: I.strength, h: 'Weight loss that doesn’t cost you muscle', p: 'One of our highest priorities during this phase is to help you maintain and build muscle throughout your diet. The research is consistent: the single most important variable in a successful fat loss diet is protein intake. High protein preserves the muscle you’ve built or helps build new muscle while you’re in a deficit. This only matters if it’s being paired with strength training, which is why nutrition at Solve <strong>must</strong> be paired with training. You can diet without resistance training, but you’ll lose muscle alongside the fat and end up lighter without being in better shape.' },
  { i: I.nutrition, h: 'No foods are off-limits', p: 'We don’t use elimination diets or rigid, one-size-fits-all plans. Your personalised meal plan has flexibility built in, because the research is clear that dietary flexibility produces better long-term outcomes than restriction. That means you can eat the foods you enjoy, navigate social events without derailing your progress, and build adaptable eating habits you can sustain for months rather than weeks.' },
  { i: I.scale, h: 'Tracking progress properly', p: 'Body weight on a scale is one data point. It’s useful but incomplete: weight fluctuates day to day with hydration, sleep, sodium and training load, and it doesn’t distinguish fat from muscle. We use skinfold caliper measurements alongside scale weight to track body composition directly. That gives you an honest picture of what’s changing, and keeps progress visible even when the scale isn’t moving the way you’d expect.' },
];

const INCLUDES = [
  'Initial nutrition assessment (60-minute consult): current intake, habits, lifestyle factors, goal setting',
  'A personalised meal plan with built-in flexibility and recommended substitutions',
  'Personalised macronutrient targets based on your body, your training load and your goal',
  'Nutrition tracking support and weekly check-ins, with adjustments as your progress develops',
  'Ongoing education on the principles driving your results, so you understand what you’re doing and why',
  'Skinfold measurements at regular intervals to track body composition alongside scale weight',
  'Access to a range of healthy recipes',
];

const WHO = [
  'You want to reduce body fat without losing the muscle you’ve built',
  'You’ve dieted before and found the weight loss hard to sustain, or you’ve lost and regained the same weight more than once',
  'You want an education-based approach to understand why your nutrition is working, not just follow instructions',
  'You’re on GLP-1 medication and want to ensure you’re losing fat rather than muscle',
  'You’ve started training and want to compound the results with a nutrition strategy that supports what you’re doing in the gym',
];

const FAQS = [
  { q: 'Is nutrition coaching available without training?', a: `<p>No – at Solve, nutrition coaching is always bundled with a training package. The most effective approach to body recomposition requires both. A calorie deficit without resistance training tends to produce muscle loss alongside fat loss, which results in a worse body composition outcome and a harder long-term maintenance situation.</p><p>Most clients pair this with <a href="${PAGES.semi.file}">semi-private personal training</a> – 2–3 coached sessions a week gives you enough training stimulus to hold onto the muscle you’re working to protect.</p>` },
  { q: 'Do I have to track my food?', a: `<p>In the early phase, yes – consistently enough to generate data we can act on. Many clients reach a point where they have enough awareness of their intake to manage without a tracker. But in the beginning, tracking is what makes accurate adjustments possible, and it’s what the research consistently shows drives better fat loss outcomes.</p>` },
  { q: 'What if I’m on GLP-1 medication?', a: `<p>GLP-1 medication makes a calorie deficit easier to sustain by reducing appetite. We work comfortably alongside clients using it and tailor the approach to account for lower appetite, while keeping protein intake and training load where they need to be to preserve muscle during the weight loss period.</p>` },
  { q: 'How do you track progress?', a: `<p>We track scale weight weekly and use skinfold caliper measurements at regular intervals to monitor body composition changes directly. Progress isn’t just a number on the scale – energy levels, strength in sessions and how you’re feeling all form part of the picture.</p>` },
  { q: 'How quickly should I expect to lose fat?', a: `<p>A sustainable rate is approximately <strong>0.5–1% of body weight per week</strong>. That’s fast enough to see meaningful progress, slow enough to preserve muscle and maintain training quality. Faster approaches exist, but they come with trade-offs in muscle retention, energy and long-term sustainability that aren’t worth it for most people.</p>` },
  { q: 'What’s the difference between weight loss and body recomposition?', a: `<p>Weight loss means the number on the scale goes down – it doesn’t tell you whether you lost fat or muscle. Body recomposition means reducing fat while preserving or building muscle. Two people can weigh exactly the same and look completely different depending on their ratio of lean mass to fat. At Solve, the goal is always recomposition, not just a lower number.</p>` },
];

const body = `
<section class="phero">
  <div class="wrap phero-in">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${PAGES.home.file}">Home</a> <span>/</span> <span>Weight Loss &amp; Nutrition</span></nav>
    <p class="eyebrow">Add-on service · ${BIZ.suburb}, Northern Beaches</p>
    <h1>Weight Loss and Nutrition Coaching Northern Beaches</h1>
    <p class="lede">Most people who want to lose fat already know the basics: eat less, move more. The problem isn’t information — particularly now that AI can answer any nutrition question you have. Losing weight <em>without losing muscle</em> relies on consistency, and on properly executing and adapting a simple plan.</p>
    <div class="btn-row" style="margin-top:1.6rem">
      <a class="btn btn-primary" href="${BOOK}">Book your free consultation ${I.arrowRight}</a>
      <a class="btn btn-ghost" href="#includes">See what’s included</a>
    </div>
  </div>
</section>

${reviewsBar()}

<section>
  <div class="wrap">
    <div class="split wide-l">
      <div class="prose">
        <p class="eyebrow">The goal</p>
        <h2 style="margin-top:0">Body composition, not just a smaller number</h2>
        <p>The goal at Solve isn’t simply to get the number on the scale to move. It’s to change your <strong>body composition</strong>, which means reducing fat while preserving and/or building muscle. Losing weight this way changes how you look, but more importantly it changes how you feel, your energy levels, and how your metabolism functions long term. It’s possible to lose weight through many different methods, but not all of these will leave you healthier or more capable than before.</p>
        <p class="pullquote">Two people can weigh exactly the same and look completely different. The ratio of muscle to fat and the quality of the nutrition going in really matters.</p>
      </div>
      <div class="split-media tall">${img(IMG.consult, 'Max going through a nutrition plan with a client on an iPad at Solve Personal Training', 'Weight Loss Coaching Northern Beaches — Solve PT')}</div>
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Our approach</p>
      <h2>Our approach to nutrition coaching</h2>
      <p class="lede">We follow current evidence-based sports nutrition research, including the work of Alan Aragon, Layne Norton and Peter Attia on calorie balance, protein and body composition.</p>
    </div>
    <div class="grid g2">
      ${APPROACH.map((a, n) => `<article class="card rel"><span class="card-num">0${n + 1}</span><span class="icon-tile blush">${a.i}</span><h3>${a.h}</h3><p>${a.p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section id="includes">
  <div class="wrap">
    <div class="split wide-r">
      <div>
        <p class="eyebrow">What’s included</p>
        <h2>What the coaching includes</h2>
        <ul class="checklist" style="margin-top:1.4rem">${INCLUDES.map((x) => `<li>${I.check}<span>${x}</span></li>`).join('')}</ul>
        <div class="card" style="margin-top:1.4rem;background:var(--ivory)">
          <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
            <span class="icon-tile blush sm">${I.nutrition}</span>
            <div><span style="font-size:.68rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:var(--sage);display:block">Pricing</span>
            <div class="price" style="margin:.15rem 0 0"><span class="from">From</span><span class="amt" style="font-size:2rem">$300</span><span class="per">per month, in addition to your training package</span></div></div>
          </div>
        </div>
      </div>
      <div>
        <div class="split-media" style="aspect-ratio:4/3">${img(IMG.latPulldown, 'A client on the lat pulldown with Max coaching, training that protects muscle while losing fat', 'Weight Loss Coaching Northern Beaches — Solve PT')}</div>
        <div class="card" style="margin-top:1.2rem;border-color:var(--terracotta);border-width:2px">
          <span class="icon-tile terra">${I.semiPrivate}</span>
          <h3>Nutrition coaching must be paired with training</h3>
          <p>Most clients pair this with our semi-private personal training — 2–3 coached sessions a week gives you enough training stimulus to actually hold onto the muscle you’re working to protect.</p>
          <a class="svc-link" href="${PAGES.semi.file}" style="margin-top:1rem">See semi-private personal training ${I.arrowRight}</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="sec-dark">
  <div class="wrap on-dark">
    <div class="split wide-l" style="align-items:center">
      <div>
        <p class="eyebrow">GLP-1 friendly</p>
        <h2>On Ozempic or Wegovy? We work with you to make the most of this.</h2>
        <p class="lede">GLP-1 medication reduces appetite significantly, which makes a calorie deficit much easier to sustain. What it doesn’t do is preserve muscle mass or improve food quality — that still requires adequate protein and resistance training.</p>
        <p style="color:var(--white)">We regularly work with clients who are on or starting GLP-1 medication. The goal is the same as for everyone else: ensure the weight being lost is predominantly fat, not muscle. Appropriate medication, structured training and evidence-based nutrition together produce far better outcomes than any of those components in isolation.</p>
      </div>
      <div class="grid" style="gap:12px">
        <div class="ratio" style="background:rgba(244,243,241,.07);border-color:var(--white);color:#fff"><span class="icon-tile sm">${I.strength}</span><div><b style="color:#fff">Protein &amp; resistance training</b><span style="color:var(--white)">Protects lean mass while appetite is suppressed</span></div></div>
        <div class="ratio" style="background:rgba(244,243,241,.07);border-color:var(--white);color:#fff"><span class="icon-tile sm">${I.scale}</span><div><b style="color:#fff">Skinfolds, not just scale weight</b><span style="color:var(--white)">So you can see it’s fat coming off, not muscle</span></div></div>
        <div class="ratio" style="background:rgba(244,243,241,.07);border-color:var(--white);color:#fff"><span class="icon-tile sm">${I.handshake}</span><div><b style="color:#fff">Coordinated, not contradicted</b><span style="color:var(--white)">We work alongside your prescriber’s plan</span></div></div>
      </div>
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap-narrow">
    <div class="sec-head center">
      <p class="eyebrow center">Fit check</p>
      <h2>Who this is for</h2>
      <p class="lede">Weight loss and nutrition coaching at Solve suits you if:</p>
    </div>
    <ul class="checklist">${WHO.map((w) => `<li>${I.check}<span>${w}</span></li>`).join('')}</ul>
    <div class="btn-row" style="justify-content:center;margin-top:1.8rem"><a class="btn btn-primary" href="${BOOK}">Book your free consultation ${I.arrowRight}</a></div>
  </div>
</section>

${faqBlock(FAQS, { eyebrow: 'Nutrition FAQs', heading: 'Frequently asked questions', id: 'faq' })}

${latestPosts({ routes: ['blog-protein-fat-loss', 'blog-crash-diets', 'blog-walking-vs-strength'] })}

${ctaBand({ h: 'Let’s find out what’s actually changing.', p: 'A free consultation covers your current intake, your training, and what a realistic rate of fat loss looks like for you — before you commit to anything.' })}
`;

export const PAGE = {
  key: 'nutri',
  title: 'Weight Loss Coaching Northern Beaches | Solve PT',
  description: 'Weight loss and nutrition coaching in Brookvale, Northern Beaches. Evidence-based fat loss built around training, not instead of it. Book a free consult.',
  canonical: URL,
  body,
  schema: [
    faqSchema(FAQS),
    serviceSchema({ name: 'Weight Loss & Nutrition Coaching', description: 'Evidence-based weight loss and nutrition coaching on the Northern Beaches, paired with resistance training. Skinfold tracking, macro targets, GLP-1 friendly.', price: '300', unit: 'month', url: URL }),
    {
      '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL,
      name: 'Weight Loss Coaching Northern Beaches | Solve PT',
      about: { '@id': `${BIZ.origin}/#business` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Weight Loss & Nutrition', item: URL },
        ],
      },
    },
  ],
};

export default page(PAGE);
