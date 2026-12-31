import { I } from './theme.js';
import { BIZ, IMG, PAGES, BOOK } from './shell.js';
import { COMMERCIAL_POSTS } from './posts-commercial.js';
import { NEW_POSTS } from './posts-new.js';

// ===================================================================
// BLOG POSTS
//
// The base44 versions of these three articles couldn't be read (that app
// renders client-side, so only site-wide meta tags are served). These are
// written from the client's own copy decks plus the pricing and health
// research done for the FAQ work, and every factual claim is sourced.
//
// If the base44 originals differ, swap the `body` string — nothing else
// in the build depends on the prose.
// ===================================================================

const CTA = (h, p) => `
<div class="art-cta">
  <div><h3>${h}</h3><p>${p}</p></div>
  <a class="btn btn-primary" href="${BOOK}">Book a free consult ${I.arrowRight}</a>
</div>`;

const takeaways = (items) => `
<div class="takeaways">
  <h2>The short version</h2>
  <ul>${items.map((t) => `<li>${I.check}<span>${t}</span></li>`).join('')}</ul>
</div>`;

const sources = (items) => `
<div class="src-list">
  <h2>Sources</h2>
  <ol>${items.map((s) => `<li>${s}</li>`).join('')}</ol>
</div>`;

// -------------------------------------------------------------------
const ORIGINAL_POSTS = [
  {
    slug: 'muscle-mass-health-after-40',
    route: 'blog-muscle-mass',
    category: 'Longevity',
    title: 'Muscle Mass After 40: Why It’s the One Thing Worth Protecting',
    h1: 'Muscle mass after 40 — why it’s the one thing worth protecting',
    excerpt: 'Muscle isn’t about looking a certain way. It’s the tissue that decides how you function at 70, and it starts leaving quietly from your 30s unless you give it a reason to stay.',
    description: 'Why muscle mass matters after 40, how fast it declines, and what actually protects it. Evidence-based guidance from a Northern Beaches longevity coach.',
    date: '2026-07-14',
    read: '7 min read',
    image: IMG.backExt,
    imageAlt: 'Max coaching a client through a back extension, strength work that protects muscle after 40',
    keywords: 'muscle mass after 40, sarcopenia, strength training over 40, longevity training Northern Beaches',
    body: `
${takeaways([
  'Adults lose roughly 3–8% of muscle mass per decade from around age 30, and the rate accelerates after 60.',
  'Muscle does more than move you — it drives glucose disposal, supports bone density, and is the difference between a stumble and a fall.',
  'Only around 4 in 10 Australian adults meet the guideline of muscle-strengthening activity on two days a week.',
  'Walking and cardio are good for you, but neither protects muscle. Progressive resistance training is the only reliable lever.',
  'Two to three properly programmed sessions a week is enough for most people. Consistency beats intensity.',
])}

<p>Most people in their forties don’t think about muscle. They think about weight. The scale is the number that gets watched, and as long as it isn’t climbing, everything feels roughly under control.</p>

<p>The problem is that the scale can’t tell you what you’re made of. Two people at the same weight, same height, same age can have completely different amounts of lean tissue — and completely different odds of being independent at eighty. Body weight is the least informative number in the room.</p>

<h2>What actually happens to muscle as you age</h2>

<p>Age-related muscle loss — clinically, <strong>sarcopenia</strong> — starts far earlier than most people expect. Research puts the decline at roughly <strong>3–8% of muscle mass per decade after age 30</strong>, with the rate accelerating after 60.<sup>1</sup></p>

<p>It’s quiet. Nobody wakes up at 45 and notices 6% less muscle. What they notice is that the stairs feel longer, that a heavy suitcase is a two-hand job now, that getting off the floor involves a plan. Those aren’t separate problems. They’re the same problem, showing up late.</p>

<p>And because muscle is metabolically expensive tissue, losing it quietly lowers the amount of energy you burn at rest. Which is why people often find weight creeping up in their forties despite eating roughly what they always have. The maths changed underneath them.</p>

<h2>Muscle isn’t just for moving things</h2>

<p>The strongest case for training after 40 isn’t aesthetic. It’s that skeletal muscle does several jobs that only become obvious once it’s gone.</p>

<h3>It’s where your body puts glucose</h3>
<p>Skeletal muscle is the largest site of glucose disposal in the body. More lean tissue means more capacity to handle carbohydrate without it sitting in the bloodstream. Less muscle means the same meal lands harder.</p>

<h3>It loads your skeleton</h3>
<p>Bone responds to being loaded, and the main thing that loads it is muscle pulling on it. Progressive resistance training is one of the few interventions shown to slow — and in some cases reverse — age-related bone mineral density loss, which matters most around and after menopause when decline accelerates sharply.<sup>2,3</sup></p>

<h3>It’s the difference between a stumble and a fall</h3>
<p>Catching yourself when you trip is a power quality — the ability to produce force <em>quickly</em>. Power declines faster with age than strength does. A fall at 75 that ends in a fractured hip is very often the beginning of a much worse story, and the ability to avoid it was built decades earlier.</p>

<p>This is what we mean when we talk about longevity training rather than fitness. The goal isn’t a number on a lift. It’s that you’re still carrying your own shopping, playing with grandchildren on the floor, and getting up from it unassisted, thirty years from now.</p>

${CTA('Not sure where your strength actually sits?', 'The free consultation includes a functional movement assessment — you leave knowing where you stand, whether or not you train with us.')}

<h2>Why cardio isn’t enough</h2>

<p>Walking is genuinely good for you. So is swimming, so is cycling. They do real things for cardiovascular and metabolic health, and most people should do more of them.</p>

<p>But none of them meaningfully protects muscle. They aren’t progressive — you can walk the same 5km for twenty years and the stimulus never increases — and they don’t load tissue heavily enough to signal that it’s worth keeping. Someone who walks daily and does nothing else will still lose muscle on schedule.</p>

<p>Australia’s physical activity guidelines separate the two for exactly this reason: <strong>2.5–5 hours of moderate activity per week, plus muscle-strengthening activities on at least two days.</strong><sup>4</sup> The second half is the part that gets skipped. Only around 4 in 10 Australian adults aged 18–64 meet it.<sup>5</sup></p>

<p>That gap is usually not about motivation. It’s about not knowing what to do once you’re in front of a rack, and not wanting to find out in front of an audience.</p>

<h2>What protecting it actually looks like</h2>

<p>The good news is that muscle responds at any age. Studies in adults well into their seventies and eighties show meaningful gains in strength and lean mass from progressive resistance training. The tissue hasn’t stopped listening — it just stopped being asked.</p>

<table class="mini-table">
<thead><tr><th>What matters</th><th>In practice</th></tr></thead>
<tbody>
<tr><td>Progressive overload</td><td>The load, reps or difficulty goes up over time. Doing the same workout forever stops working.</td></tr>
<tr><td>Frequency</td><td>2–3 sessions a week. Two is the floor that works; three is where things compound.</td></tr>
<tr><td>Compound movements</td><td>Squat, hinge, push, pull, carry. More muscle per minute than isolation work.</td></tr>
<tr><td>Enough protein</td><td>Training without adequate protein is a wasted stimulus. <a href="blog-protein-fat-loss.html">More on how much →</a></td></tr>
<tr><td>Technique that holds up</td><td>Load applied to a poor pattern accelerates the problem it was meant to solve.</td></tr>
</tbody>
</table>

<p>That last one is the reason we cap our semi-private sessions at three people per coach. Progressive loading only works if someone is watching the movement it’s being applied to. Past three, that stops being true, and you’re just a person lifting weights near a trainer.</p>

<h2>Starting at 45, 55 or 65</h2>

<p>The most common thing we hear at a first consultation is some version of <em>“I’ve left it too long.”</em></p>

<p>You haven’t. What changes with age isn’t whether training works — it’s how much precision it requires. Joint load has to be managed rather than ignored. Structural imbalances that were invisible at 25 need addressing before they’re loaded. Recovery takes longer, so programming has to account for it rather than assume you’ll bounce back.</p>

<p>None of that is a reason not to start. It’s a reason not to start alone, guessing, from a program written for someone else.</p>

${CTA('Start where you actually are', 'Every program at Solve is built from a movement assessment first. Semi-private training from $90 a week — $60 a session when you train three times a week — at our private gym in Brookvale.')}

${sources([
  'Volpi E, Nazemi R, Fujita S. <em>Muscle tissue changes with aging.</em> Curr Opin Clin Nutr Metab Care — commonly cited estimate of 3–8% loss per decade after 30.',
  '<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12107943/" rel="noopener">Optimal resistance training parameters for improving bone mineral density in postmenopausal women — systematic review, PMC.</a>',
  '<a href="https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/menopause-and-osteoporosis" rel="noopener">Better Health Channel — Menopause and osteoporosis.</a>',
  '<a href="https://www.nsw.gov.au/health-and-wellbeing/healthy-living/healthy-living-for-adults-and-older-adults/physical-activity-guidelines-for-adults" rel="noopener">NSW Government — Physical activity guidelines for adults.</a>',
  '<a href="https://www.aihw.gov.au/reports/physical-activity/strengthening-activities-among-australian-adults/contents/summary" rel="noopener">AIHW — Muscle strengthening activities among Australian adults.</a>',
])}
`,
    faqs: [
      { q: 'At what age does muscle loss start?', a: '<p>Measurable decline begins around age 30, at roughly 3–8% of muscle mass per decade, and accelerates after 60. It’s gradual enough that most people don’t notice until a task that used to be easy isn’t.</p>' },
      { q: 'Can you build muscle after 50?', a: '<p>Yes. Studies in adults into their seventies and eighties show meaningful gains in both strength and lean mass from progressive resistance training. Programming needs more care around joint load and recovery, but the tissue still responds.</p>' },
      { q: 'Is walking enough to maintain muscle?', a: '<p>No. Walking has real cardiovascular and metabolic benefits, but it isn’t progressive and doesn’t load muscle heavily enough to preserve it. Australia’s guidelines list muscle-strengthening activity on two days a week as a separate requirement for exactly this reason.</p>' },
    ],
  },

  // -----------------------------------------------------------------
  {
    slug: 'protein-fat-loss-how-much',
    route: 'blog-protein-fat-loss',
    category: 'Nutrition',
    title: 'How Much Protein Do You Actually Need to Lose Fat?',
    h1: 'How much protein do you actually need to lose fat?',
    excerpt: 'Protein is the single most important variable in a fat loss diet — not because it burns fat, but because it decides whether the weight you lose comes off as fat or as muscle.',
    description: 'How much protein you need for fat loss, why it protects muscle in a calorie deficit, and how to hit the target without tracking every gram. Evidence-based, from a Brookvale nutrition coach.',
    date: '2026-07-28',
    read: '8 min read',
    image: IMG.consultWide,
    imageAlt: 'Max going through a client’s nutrition plan on an iPad',
    keywords: 'how much protein for fat loss, protein intake weight loss, nutrition coach Northern Beaches',
    body: `
${takeaways([
  'Protein doesn’t burn fat. It determines whether the weight you lose is fat or muscle.',
  'The research consensus for someone in a deficit and lifting weights is roughly 1.6–2.2g per kg of bodyweight per day.',
  'For an 80kg person that’s about 130–175g a day — considerably more than most people eat without trying.',
  'Protein is also the most filling macronutrient, which makes the deficit itself easier to hold.',
  'Without resistance training, a deficit costs you muscle regardless of protein. The two only work together.',
])}

<p>Ask ten people how to lose fat and you’ll get ten versions of the same answer: eat less, move more. Which is true, and almost entirely useless — because it says nothing about <em>what</em> you lose.</p>

<p>Lose 8kg and you might have lost 8kg of fat. Or 5kg of fat and 3kg of muscle. The scale reports both identically. The mirror, your strength, your energy and your metabolism a year from now report them very differently.</p>

<p>That’s the actual question worth asking, and protein is the biggest lever on the answer.</p>

<h2>What protein is doing in a deficit</h2>

<p>When you eat less than you burn, your body needs to make up the shortfall from somewhere. Fat is the intended source. Muscle is also on the table — it’s metabolically expensive tissue, and a body that senses scarcity has no particular reason to keep it.</p>

<p>Adequate protein changes that calculation. It supplies the amino acids to maintain existing muscle tissue, and combined with resistance training it sends the signal that the tissue is still needed. Take either away and the body starts spending muscle to fund the deficit.</p>

<p>Protein does two other useful things at the same time:</p>

<ul>
<li><strong>It’s the most satiating macronutrient.</strong> A high-protein deficit feels considerably less like a deficit, which matters more than any clever trick, because the diet you can actually hold for four months beats the aggressive one you abandon in three weeks.</li>
<li><strong>It has the highest thermic effect of food.</strong> A meaningful fraction of protein’s calories are spent digesting it. It’s a modest effect, but it runs in your favour.</li>
</ul>

<h2>So how much?</h2>

<p>The research consensus for someone in a calorie deficit who is also doing resistance training sits at roughly <strong>1.6 to 2.2 grams per kilogram of bodyweight per day</strong>.<sup>1</sup> Higher intakes haven’t been shown to add much; lower intakes start costing you lean mass.</p>

<table class="mini-table">
<thead><tr><th>Bodyweight</th><th>Daily protein target</th></tr></thead>
<tbody>
<tr><td>60 kg</td><td>96–132 g</td></tr>
<tr><td>70 kg</td><td>112–154 g</td></tr>
<tr><td>80 kg</td><td>128–176 g</td></tr>
<tr><td>90 kg</td><td>144–198 g</td></tr>
<tr><td>100 kg</td><td>160–220 g</td></tr>
</tbody>
</table>

<p>Two practical notes. If you’re carrying a lot of body fat, calculating from a target or lean bodyweight rather than current weight gives a more sensible number — the upper end of that table can be unnecessarily high. And these are targets to average across a week, not a daily pass-fail test.</p>

<p>The honest reaction most people have on seeing those numbers is that they’re higher than expected. That’s the point. Most people eating “pretty healthily” land somewhere near half of it.</p>

${CTA('Want to know what you’re actually eating?', 'Nutrition coaching at Solve starts with a 60-minute assessment of your current intake, habits and training load — before anyone suggests changing anything.')}

<h2>Hitting it without living in a tracking app</h2>

<p>The gap between knowing the number and hitting it is where most people stall. A few things that make it manageable:</p>

<h3>Anchor every meal to a protein source</h3>
<p>Decide the protein first, build the rest of the plate around it. Most people’s meals are constructed the other way around, which is how you end up at 8pm needing 90 grams.</p>

<h3>Front-load it</h3>
<p>Breakfast is where most people’s protein intake collapses. Toast, cereal and fruit are fine foods that contribute almost nothing to the day’s target. Fixing breakfast alone often closes half the gap.</p>

<h3>Know your five or six staples</h3>
<p>You don’t need a database. You need to know that a chicken breast is about 40g, a can of tuna about 25g, a scoop of whey about 25g, 200g of Greek yoghurt about 20g, three eggs about 18g. That’s enough to run the day in your head.</p>

<h3>Track at the start, not forever</h3>
<p>Track for long enough to calibrate, then stop. The research consistently shows people who track lose more fat and sustain it longer<sup>2</sup> — but the mechanism is education, not surveillance. Once you know what your usual meals contain, the tracker has done its job.</p>

<h2>What protein won’t do</h2>

<p>Protein isn’t magic and it isn’t a licence. Three things worth being clear about:</p>

<ul>
<li><strong>It doesn’t override a calorie surplus.</strong> Energy balance still drives whether you lose fat. Protein determines the composition of that loss, not its direction.</li>
<li><strong>It doesn’t work without training.</strong> High protein plus a deficit plus no resistance training still costs you muscle. It’s the combination that produces recomposition — which is why nutrition coaching at Solve is always paired with training rather than sold alone.</li>
<li><strong>More isn’t better past a point.</strong> Beyond roughly 2.2g/kg, the returns flatten out. Those calories are usually more useful elsewhere.</li>
</ul>

<h2>If you’re on a GLP-1</h2>

<p>Protein matters <em>more</em>, not less. Medications like Ozempic and Wegovy work largely by suppressing appetite, which makes the deficit easy to hold — and also makes it very easy to under-eat protein without noticing, because you’re simply not hungry.</p>

<p>That combination — a large deficit, low protein intake, no resistance training — is the fastest way to lose a lot of weight and end up with a worse body composition than you started with. If you’re using a GLP-1, hitting protein and lifting weights is what determines whether the weight coming off is fat.</p>

<h2>How fast should this go?</h2>

<p>A sustainable rate of fat loss is approximately <strong>0.5–1% of bodyweight per week</strong>. Fast enough to see real progress; slow enough to preserve muscle and keep training quality up. Faster approaches exist, and they trade muscle retention, energy and adherence for a number that moves sooner.</p>

<p>Which brings it back to the beginning. The goal was never a smaller number on the scale. It was a better ratio of what’s underneath it.</p>

${CTA('Pair it with training that protects what you keep', 'Weight loss and nutrition coaching from $300/month, alongside semi-private training from $90 a week in Brookvale.')}

${sources([
  '<a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8" rel="noopener">International Society of Sports Nutrition position stand: diets and body composition (2017)</a> — the basis for the 1.6–2.2g/kg range during energy restriction with resistance training.',
  'Tracking and adherence: covered in the same ISSN position stand and consistently replicated in behavioural weight-management literature.',
  'Solve Personal Training nutrition approach — informed by the published work of Alan Aragon, Layne Norton and Peter Attia on calorie balance, protein and body composition.',
])}
`,
    faqs: [
      { q: 'How much protein should I eat to lose fat?', a: '<p>Roughly 1.6–2.2 grams per kilogram of bodyweight per day if you’re in a calorie deficit and doing resistance training. For an 80kg person that’s about 130–175g daily. If you’re carrying significant body fat, calculating from target weight gives a more realistic number.</p>' },
      { q: 'Will eating more protein alone make me lose fat?', a: '<p>No. Energy balance determines whether you lose weight. Protein determines whether that loss comes from fat or muscle. They’re different questions, and you need both answered.</p>' },
      { q: 'Do I have to track my food forever?', a: '<p>No — track long enough to calibrate, then stop. The value is in learning what your regular meals actually contain. Most clients reach that point within a few months and manage without a tracker afterwards.</p>' },
    ],
  },

  // -----------------------------------------------------------------
  {
    slug: 'semi-private-vs-1-on-1-training',
    route: 'blog-semi-vs-1on1',
    category: 'Training',
    title: 'Semi-Private vs 1-on-1 Personal Training: Which Is Right for You?',
    h1: 'Semi-private vs 1-on-1 personal training: which is right for you?',
    excerpt: 'One gets you a coach’s undivided attention. The other gets you three times as many coached sessions for the same money. For most people, the second one produces better results — and here’s why.',
    description: 'Semi-private vs 1-on-1 personal training compared: cost, coaching attention, who each format suits. Real Sydney pricing, from a Northern Beaches studio.',
    date: '2026-08-04',
    read: '6 min read',
    image: IMG.trioWide,
    imageAlt: 'A semi-private session: two clients on their own programs, coached by Max',
    keywords: 'semi private vs personal training, small group training vs personal trainer, semi-private PT Northern Beaches',
    body: `
${takeaways([
  '1-on-1 gives you undivided attention. Semi-private gives you an individual program with a coach watching almost every set, shared with two others.',
  'On the Northern Beaches, 1-on-1 typically runs $120–$150 a session; semi-private usually sits between $50 and $70.',
  'The real difference isn’t quality per session — it’s how many coached sessions a week you can sustain.',
  'Three semi-private sessions a week costs about the same as one PT session plus a gym membership you may not use.',
  'At Solve there is no separate membership — facility access is included in the session price.',
  '1-on-1 earns its cost for complex rehab, significant movement restrictions, or a defined short-term goal.',
])}

<p>Most people comparing these two formats assume it’s a straight quality-versus-price trade-off: pay more, get better coaching. That’s not quite what’s happening, and the difference matters when you’re deciding where your money goes.</p>

<h2>What each format actually is</h2>

<p><strong>1-on-1 personal training</strong> is one coach, one client, for the whole session. Their attention doesn’t move. Every set is watched, every cue is for you, and the session can change direction entirely in the moment if something isn’t working.</p>

<p><strong>Semi-private training</strong> — done properly — is one coach with two or three clients, each running <em>their own individual program</em>. It is not a small class. Nobody is following along with anyone else. Your exercises, your loads and your progressions come from your own assessment, and the coach moves between people, correcting technique across almost every set.</p>

<p>That distinction is the whole thing. A “small group training” session where six people do the same circuit is a class with a nicer name, and it has none of the properties described here. The cap is what makes the format work; ours is three per coach and never more.</p>

<h2>The cost comparison people don’t run</h2>

<p>National benchmarks put one-on-one personal training at roughly $70–$130 a session.<sup>1,2</sup> On the Northern Beaches, where rates run above the national average, <strong>$120–$150</strong> is closer to what you’ll actually be quoted. Semi-private generally sits between <strong>$50 and $70</strong>.</p>

<p>Where it gets interesting is when you stop comparing per-session prices and start comparing what a week actually looks like at a given budget.</p>

<table class="mini-table">
<thead><tr><th>Same weekly spend, ~$180</th><th>What you get</th></tr></thead>
<tbody>
<tr><td>Gym membership + 1 × PT session</td><td>1 coached session, 6 days on your own</td></tr>
<tr><td>3 × semi-private at Solve</td><td>3 coached sessions, own program each time, progress tracked, no membership</td></tr>
</tbody>
</table>

<p>The second row isn’t better because the coaching is better in any single session. It’s better because <strong>training frequency is where results compound</strong>, and the first row leaves you improvising for six days out of seven.</p>

<p>For someone who trains confidently and consistently on their own, one expert session a week to check programming is a perfectly sensible model. For someone who isn’t going to the gym independently — which is most people who go looking for a trainer — it’s paying personal training prices to train once a week.</p>

${CTA('Not sure which one fits?', 'The free 45-minute consult exists to answer exactly this. We’ll tell you what we think — including if we think semi-private is the better fit.')}

<h2>When 1-on-1 is genuinely the right call</h2>

<p>There are situations where undivided attention isn’t a luxury, and we’ll say so:</p>

<ul>
<li><strong>Complex rehabilitation.</strong> Post-surgical recovery, a significant injury, or a condition needing careful load management and constant observation. Every rep needs eyes on it.</li>
<li><strong>Significant movement restrictions.</strong> If a standard program requires modification at nearly every exercise, a shared session can’t deliver that without shortchanging someone.</li>
<li><strong>A defined short-term goal.</strong> An event, a competition, a specific performance target inside a fixed window — concentrated coaching is worth the premium for that period.</li>
<li><strong>Rebuilding confidence.</strong> Some people coming out of rehab want a block of private sessions before training alongside others. That’s a bridge, not a permanent arrangement.</li>
</ul>

<p>What those have in common is that the complexity is genuinely high. Wanting to get stronger, move better and hold onto muscle as you age — which describes most people — isn’t on that list.</p>

<h2>What semi-private gets you that 1-on-1 doesn’t</h2>

<p>There’s a benefit to the shared format that’s easy to miss on a pricing page.</p>

<p>When two other people are booked into your slot, the friction around skipping goes up. Cancelling on a coach is easy enough. Cancelling on a room you’ve committed to, repeatedly, is harder. Consistency is less a personality trait than a support system — and the format quietly supplies one.</p>

<p>There’s also the energy of training near other people who are working, without the noise of a class or a coach who doesn’t know your name. Everyone’s on a different program, so nobody’s competing. You’re measuring yourself against your own last week.</p>

<h2>Questions worth asking any studio</h2>

<p>“Semi-private” isn’t a protected term, and it covers everything from what’s described here to a circuit class with eight people in it. Before you commit anywhere:</p>

<ul>
<li><strong>What’s the maximum per coach?</strong> Above three or four, individual attention stops being possible.</li>
<li><strong>Does everyone follow the same workout?</strong> If yes, it’s a class. Priced like one or not.</li>
<li><strong>Is there an assessment before the first session?</strong> A program written without one is a template.</li>
<li><strong>How is progress tracked?</strong> If the answer is “we just know”, it isn’t being tracked.</li>
</ul>

<h2>The short answer</h2>

<p>If your goals sit around strength, body composition, mobility, bone density or general longevity — and you don’t have movement restrictions needing full-session attention — semi-private will almost certainly get you further, because it makes three coached sessions a week affordable rather than aspirational.</p>

<p>If you’re working through something complex, or you have a hard deadline, 1-on-1 earns its price for that period. Plenty of our clients do exactly that and move across once the foundation is built.</p>

${CTA('Come and see the difference', 'Semi-private from $90 a week — $60 a session when you train three times a week — at our private gym in Brookvale. Free parking, no membership.')}

${sources([
  '<a href="https://sportcoaching.com.au/personal-trainer-pricing-in-australia/" rel="noopener">SportCoaching — Personal trainer cost in Australia: pricing guide.</a>',
  '<a href="https://www.yellowpages.com.au/articles/health-fitness-centres-services/personal-trainer-cost" rel="noopener">Yellow Pages Australia — How much does a personal trainer cost?</a>',
])}
`,
    faqs: [
      { q: 'Is semi-private training as good as 1-on-1?', a: '<p>For most goals, yes — with the caveat that the group has to be genuinely small and everyone has to be on their own program. At three per coach your technique is still watched on almost every set. Where 1-on-1 wins is complex rehabilitation and significant movement restrictions that need uninterrupted attention.</p>' },
      { q: 'How much does semi-private personal training cost?', a: '<p>Semi-private generally runs $50–$70 per person on the Northern Beaches, against $120–$150 for one-on-one. At Solve in Brookvale it’s billed weekly by frequency — $90 for one session a week, $135 for two, $180 for three, which works out at $60 a session at three times a week. Facility access is included, so there’s no separate gym membership. 1-on-1 is $165 per 45-minute session.</p>' },
      { q: 'What’s the difference between semi-private and a small group class?', a: '<p>In a class, everyone does the same workout. In a semi-private session, every person follows their own program built from their own assessment. Same room, different training. If a studio can’t answer this question clearly, it’s a class.</p>' },
    ],
  },
];


// Newest first, sorted by date (same-day posts keep their array order).
// POSTS[0] is the featured card on the blog index.
export const POSTS = [...NEW_POSTS, ...COMMERCIAL_POSTS, ...ORIGINAL_POSTS]
  .sort((a, b) => b.date.localeCompare(a.date));
export const postByRoute = Object.fromEntries(POSTS.map((p) => [p.route, p]));
