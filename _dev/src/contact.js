import { I } from './theme.js';
import { BIZ, GBP, ADDRESS, SUBURBS, IMG, PAGES, HOURS, img, page, faqSchema } from './shell.js';
import { faqBlock, MAP_EMBED } from './blocks.js';

const URL = `${BIZ.origin}/contact/`;

const STEPS = [
  { i: I.calendarCheck, h: 'Pick a time that suits', p: 'Send the form or give us a call and we’ll come back to you, usually the same day, to lock in a time.' },
  { i: I.clipboardCheck, h: 'Your free 45-minute consult', p: 'Goals, training history, injuries and schedule, plus a functional movement assessment and a walk through the gym. No sales pitch.' },
  { i: I.filePen, h: 'Start straight after', p: 'The movement assessment happens inside the consult, so there’s no separate appointment before session one. You leave knowing which format fits, what it costs, and what your first block looks like.' },
];

const FAQS = [
  { q: 'Is the consultation really free?', a: `<p>Yes — 45 minutes, no cost, no obligation to book anything afterwards. It exists because the right format genuinely depends on your history and your goals, and neither of us can work that out over a pricing page.</p>` },
  { q: 'What should I bring or wear?', a: `<p>Something you can move in, and shoes you’d train in. There’s a movement assessment involved, so you’ll be squatting, hinging and reaching. If you have recent scans, physio notes or a specialist’s guidance, bring those too.</p>` },
  { q: 'Where do I park?', a: `<p>Free parking on site at ${BIZ.street}, ${BIZ.suburb}. No circling for a spot before an early session — we’re open from 6:00am.</p>` },
  { q: 'Do I need a gym membership as well?', a: `<p>No. Facility access is included in your session price, so there’s nothing else to pay for.</p>` },
  { q: 'How quickly can I start?', a: `<p>Straight after your consult. The movement assessment happens inside the free 45-minute consultation, so there’s no separate appointment to book before your first session.</p>` },
];

const body = `
<section class="phero">
  <div class="wrap phero-in">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${PAGES.home.file}">Home</a> <span>/</span> <span>Contact</span></nav>
    <p class="eyebrow">Free 45-minute consultation</p>
    <h1>Book your free consultation</h1>
    <p class="lede">Tell us where you are and what you’re working toward. We’ll come back to you — usually the same day — and book a time that fits your week.</p>
    <div class="btn-row" style="margin-top:1.6rem">
      <a class="btn btn-primary" href="${BIZ.phoneHref}">${I.phone} Call ${BIZ.phone}</a>
      <a class="btn btn-ghost" href="mailto:${BIZ.email}">${I.mail} Email us</a>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="split wide-l" style="align-items:start">

      <!-- FORM -->
      <div class="loc-card">
        <p class="eyebrow">Enquiry</p>
        <h2 style="font-size:clamp(1.5rem,1.2rem + 1.2vw,2rem)">Send us a few details</h2>
        <p style="font-size:.94rem;color:var(--muted)">Everything except your name and one contact method is optional — the more you tell us, the more useful the consult is.</p>

        <form class="form-grid" style="margin-top:1.4rem" name="enquiry" method="POST"
              action="https://formsubmit.co/ajax/max@solvepersonaltraining.com.au"
              onsubmit="return solveSubmit(event,this)">
          <input type="hidden" name="_subject" value="New consult enquiry — Solve PT">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_captcha" value="false">
          <p hidden><label>Leave this empty: <input name="_honey"></label></p>
          <div class="field"><label for="f-name">Name <span class="req">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
          <div class="field"><label for="f-phone">Phone <span class="req">*</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
          <div class="field full"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"></div>

          <div class="field"><label for="f-format">Which format are you interested in?</label>
            <select id="f-format" name="format">
              <option>Not sure — help me choose</option>
              <option>1-on-3 Semi-Private ($90–$180 a week)</option>
              <option>1-on-1 Personal Training (from $165/session)</option>
              <option>Weight Loss &amp; Nutrition (from $300/month)</option>
            </select>
          </div>
          <div class="field"><label for="f-goal">Main goal</label>
            <select id="f-goal" name="goal">
              <option>Get stronger &amp; stay capable long term</option>
              <option>Lose fat / change body composition</option>
              <option>Fix pain, stiffness or an old injury</option>
              <option>Get back into training after time away</option>
              <option>Improve mobility and balance</option>
              <option>Something else</option>
            </select>
          </div>

          <div class="field"><label for="f-freq">How often would you like to train?</label>
            <select id="f-freq" name="frequency">
              <option>2 sessions a week</option>
              <option>3 sessions a week</option>
              <option>1 session a week</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div class="field"><label for="f-when">Best time to reach you</label>
            <select id="f-when" name="callback">
              <option>Any time</option>
              <option>Morning (before 10am)</option>
              <option>Midday (10am–2pm)</option>
              <option>Afternoon (2pm–5pm)</option>
              <option>Evening (after 5pm)</option>
            </select>
          </div>

          <div class="field full"><label for="f-notes">Anything we should know? <span style="text-transform:none;letter-spacing:0;font-weight:400">— injuries, conditions, past training, or what hasn’t worked before</span></label>
            <textarea id="f-notes" name="notes" placeholder="e.g. Lower back plays up when I sit too long. Haven’t trained properly since 2019."></textarea></div>

          <div class="full btn-row" style="justify-content:space-between;align-items:center">
            <button class="btn btn-primary" type="submit">Request my free consult ${I.arrowRight}</button>
            <p class="form-note">We’ll never pass your details on.</p>
          </div>
        </form>

        <div id="form-done" style="display:none">
          <div style="display:flex;gap:1rem;align-items:flex-start;background:rgba(104,117,109,.1);border-radius:var(--r-md);padding:1.2rem 1.3rem;margin-top:1.4rem">
            <span class="icon-tile sm">${I.check}</span>
            <div><b style="display:block;margin-bottom:.2rem">Thanks — that’s come through.</b>
            <span style="font-size:.92rem;color:var(--muted)">We’ll be in touch shortly to book your consultation. If it’s urgent, call ${BIZ.phone}.</span></div>
          </div>
          <p class="form-note" style="margin-top:1rem">A copy goes straight to ${BIZ.email}.</p>
        </div>
      </div>

      <!-- DETAILS -->
      <div>
        <div class="loc-card">
          <p class="eyebrow">Find us</p>
          <h2 style="font-size:clamp(1.4rem,1.15rem + 1vw,1.8rem)">${BIZ.venue}, ${BIZ.suburb}</h2>
          <ul class="nap" style="margin-top:1.2rem">
            <li>${I.mapPin}<div><b>Address</b><a href="${GBP.url}" rel="noopener">${BIZ.venue}<br>${BIZ.street}, ${BIZ.suburb} ${BIZ.state} ${BIZ.post}</a></div></li>
            <li>${I.phone}<div><b>Phone</b><a href="${BIZ.phoneHref}">${BIZ.phone}</a></div></li>
            <li>${I.mail}<div><b>Email</b><a href="mailto:${BIZ.email}">${BIZ.email}</a></div></li>
            <li>${I.parking}<div><b>Parking</b><span>Free, on site</span></div></li>
          </ul>
          <iframe class="map-embed" src="${MAP_EMBED}" title="Map showing Solve Personal Training at ${ADDRESS}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>

        <div class="loc-card" style="margin-top:1.2rem">
          <p class="eyebrow">Opening hours</p>
          <ul class="hours">
            <li><span>Monday – Friday</span><b>${HOURS.display}</b></li>
            <li><span>Saturday</span><b>Closed</b></li>
            <li><span>Sunday</span><b>Closed</b></li>
          </ul>
          <p style="font-size:.85rem;color:var(--muted);margin:1rem 0 0">Sessions start every 15 minutes through the day.</p>
        </div>

        <div class="loc-card" style="margin-top:1.2rem">
          <p class="eyebrow">Suburbs we serve</p>
          <div class="suburbs">${SUBURBS.map((s, i) => `<span class="suburb${i === 0 ? ' home' : ''}">${s}${i === 0 ? ' · home' : ''}</span>`).join('')}</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="sec-ivory">
  <div class="wrap">
    <div class="sec-head center">
      <p class="eyebrow center">What happens next</p>
      <h2>Three steps, no pressure at any of them</h2>
    </div>
    <div class="grid g3">
      ${STEPS.map((s, n) => `<article class="card rel"><span class="card-num">0${n + 1}</span><span class="icon-tile terra">${s.i}</span><h3>${s.h}</h3><p>${s.p}</p></article>`).join('')}
    </div>
    <!-- Booking widget block removed until a real booking calendar is connected (see build notes). -->
  </div>
</section>

${faqBlock(FAQS, { eyebrow: 'Before you book', heading: 'Common questions', id: 'faq' })}

<script>
/* Enquiry form submit.

   The visitor is meant to LAND ON /thanks after submitting — a real page view,
   not an inline message. That distinct URL is what makes the enquiry trackable
   as a conversion in GA4 and Google Ads, and it gives people something they can
   screenshot or go back to.

   So on the live site this does nothing at all: it returns true, the browser
   POSTs the form natively, Netlify stores the submission, emails it on, and
   303-redirects to the form's action (/thanks). No JavaScript in the path means
   nothing to break.

   The one exception is the offline single-file review copy opened from disk,
   where there is no server to POST to. There we show the inline confirmation
   so the client can still walk the whole journey. */
function solveSubmit(e, form) {
  if (!window.fetch) return true;
  e.preventDefault();
  var btn = form.querySelector('button[type=submit]');
  if (btn) { btn.disabled = true; btn.style.opacity = '.6'; }
  fetch(form.action, {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: new FormData(form)
  }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
    .then(function (res) {
      if (!res.ok && !(res.d && res.d.success)) throw new Error('send-failed');
      form.style.display = 'none';
      var done = document.getElementById('form-done');
      done.style.display = 'block';
      done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.style.opacity = ''; }
      form.removeAttribute('onsubmit');
      form.action = 'https://formsubmit.co/max@solvepersonaltraining.com.au';
      form.submit();
    });
  return false;
}
</script>
`;

export const PAGE = {
  key: 'contact',
  title: 'Contact & Book a Free Consult | Solve PT Brookvale',
  description: 'Book a free 45-minute consultation with Solve Personal Training, Unit 1/27 Dale St Brookvale. Open 6am–6:30pm, parking on site. Call 0400 799 613.',
  canonical: URL,
  body,
  schema: [
    faqSchema(FAQS),
    {
      '@type': 'ContactPage', '@id': `${URL}#webpage`, url: URL,
      name: 'Contact & Book a Free Consult | Solve PT Brookvale',
      about: { '@id': `${BIZ.origin}/#business` },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BIZ.origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: URL },
        ],
      },
    },
  ],
};

export default page(PAGE);
