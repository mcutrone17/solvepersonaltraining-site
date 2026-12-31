import { I } from './theme.js';
import { BIZ, GBP, HOURS, BOOK, page, faqSchema } from './shell.js';
import { faqBlock } from './blocks.js';

// ---------------------------------------------------------------
// Free Week: Strong Through Menopause
// Dedicated campaign page for the lead magnet. Only linked from the
// guide, the workout PDF and the Brevo emails, so every request that
// comes through this form can be traced back to the lead magnet.
// Not in the nav, not in the sitemap, noindexed.
// Live URL: https://solvepersonaltraining.com.au/free-week
// ---------------------------------------------------------------

const URL = `${BIZ.origin}/free-week`;
const SUBJECT = 'Free Week: Strong Through Menopause';

const FAQS = [
  { q: 'Do I need to have finished the guide first?', a: `<p>No. You can book your free week whether you're on day 1 or week 5. The first session covers your Strong Check and the moves from the guide either way.</p>` },
  { q: 'I have an injury, osteoporosis or pelvic floor issues. Can I still come?', a: `<p>Yes. Let us know in the form and we'll plan around it. We work alongside your physio if you have one.</p>` },
  { q: 'What should I bring?', a: `<p>Something you can move in, shoes you'd train in and a water bottle. If you have physio notes or recent scans, bring those too. Free parking on site.</p>` },
  { q: 'Is there a catch?', a: `<p>No lock-in and no credit card. At the end of the week we'll talk through what training at Solve would look like for you, and it's completely up to you.</p>` },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const body = `
<style>
.fw-days{display:flex;flex-wrap:wrap;gap:.5rem}
.fw-days label{position:relative;cursor:pointer}
.fw-days input{position:absolute;opacity:0;pointer-events:none}
.fw-days span{display:inline-block;padding:.55rem .95rem;border:1px solid var(--line);border-radius:999px;background:var(--white);font-size:.9rem;font-weight:500;text-transform:none;letter-spacing:0;color:var(--ink);transition:background .15s,border-color .15s,color .15s}
.fw-days input:checked+span{background:var(--evergreen);border-color:var(--evergreen);color:#fff}
.fw-days input:focus-visible+span{outline:2px solid var(--terracotta);outline-offset:2px}
.fw-legend{font-size:.78rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:0 0 .55rem;padding:0}
fieldset.field{border:0;margin:0;padding:0;min-width:0}
.fw-session{display:flex;flex-direction:column}
.fw-session .ticks{margin-bottom:0}
.fw-session p{margin:0 0 .8rem}
.fw-facts{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-top:clamp(28px,3.5vw,44px)}
.fw-facts div{background:var(--white);border:1px solid var(--line);border-radius:var(--r-md);padding:1rem 1.1rem}
.fw-facts b{display:block;font-size:1.05rem;color:var(--evergreen-dark);margin-bottom:.15rem}
.fw-facts span{font-size:.88rem;color:var(--muted);line-height:1.45}
@media(max-width:900px){.fw-facts{grid-template-columns:repeat(2,1fr)}}
@media(max-width:400px){.fw-facts{grid-template-columns:1fr}}
</style>

<section class="phero">
  <div class="wrap phero-in">
    <p class="eyebrow">Strong Through Menopause</p>
    <h1>Your free week</h1>
    <p class="lede">Try a week of semi-private training on us: 2 sessions, no lock-in, no credit card.</p>
    <div class="btn-row" style="margin-top:1.6rem">
      <a class="btn btn-primary" href="#claim">Claim your free week ${I.arrowRight}</a>
      <a class="btn btn-ghost" href="${BIZ.phoneHref}">${I.phone} Call or text ${BIZ.phone}</a>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">What happens in your free week</p>
      <h2>Two sessions, coached properly</h2>
    </div>
    <div class="grid g2">
      <article class="card rel fw-session">
        <span class="card-num">01</span>
        <span class="icon-tile terra">${I.clipboardCheck}</span>
        <h3>Session 1: your starting point</h3>
        <p>In your first session we'll:</p>
        <ul class="ticks green">
          <li>${I.check}<span>go through your Strong Check together and properly test your strength and movement</span></li>
          <li>${I.check}<span>check your technique on the moves in the guide</span></li>
          <li>${I.check}<span>work out the right starting weights for you</span></li>
          <li>${I.check}<span>talk through what you want and how we'd get you there</span></li>
        </ul>
      </article>
      <article class="card rel fw-session">
        <span class="card-num">02</span>
        <span class="icon-tile terra">${I.semiPrivate}</span>
        <h3>Session 2: a full semi-private session</h3>
        <p>Then you'll do a full session to see what training at Solve is really like.</p>
        <p>We coach small groups of no more than 3 people, so you get a coach watching your form every rep, a programme built around your body and your goals, and someone keeping you on track. We work alongside your physio if you have one.</p>
      </article>
    </div>

    <div class="fw-facts">
      <div><b>2 sessions</b><span>45 minutes each, appointment only</span></div>
      <div><b>No lock-in</b><span>No credit card, nothing to cancel</span></div>
      <div><b>Max 3 people</b><span>The most popular times go first</span></div>
      <div><b>14 days</b><span>Open for 14 days after you get the guide</span></div>
    </div>

    <blockquote class="pullquote" style="max-width:760px;margin-top:clamp(32px,4vw,52px)">“As a woman of 51, I was unsure if I would see results due to my age impacting my body structure... My body has toned, my overall health has improved, and I have seen an increase in energy and confidence.”<br><span style="font-size:.9rem;font-weight:400;color:var(--muted)">Annalisa, Solve client</span></blockquote>
  </div>
</section>

<section class="sec-ivory" id="claim">
  <div class="wrap">
    <div class="split wide-l" style="align-items:start">

      <div class="loc-card">
        <p class="eyebrow">Claim your free week</p>
        <h2 style="font-size:clamp(1.5rem,1.2rem + 1.2vw,2rem)">Pick the times that suit you</h2>
        <p style="font-size:.94rem;color:var(--muted)">Tell us when you can usually train and Max will text you to lock in your two sessions, usually the same day.</p>

        <form class="form-grid" style="margin-top:1.4rem" name="free-week-stm" method="POST"
              action="https://formsubmit.co/ajax/${BIZ.email}"
              onsubmit="return fwSubmit(event,this)">
          <input type="hidden" name="_subject" value="${SUBJECT}">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_captcha" value="false">
          <input type="hidden" name="campaign" value="strong-through-menopause">
          <input type="hidden" name="utm_source" value="">
          <input type="hidden" name="utm_medium" value="">
          <input type="hidden" name="utm_campaign" value="">
          <input type="hidden" name="utm_content" value="">
          <p hidden><label>Leave this empty: <input name="_honey"></label></p>

          <div class="field"><label for="fw-name">First name <span class="req">*</span></label><input id="fw-name" name="name" type="text" autocomplete="given-name" required></div>
          <div class="field"><label for="fw-phone">Mobile <span class="req">*</span></label><input id="fw-phone" name="mobile" type="tel" autocomplete="tel" required></div>
          <div class="field full"><label for="fw-email">Email</label><input id="fw-email" name="email" type="email" autocomplete="email"></div>

          <fieldset class="field full">
            <legend class="fw-legend">Which days usually work?</legend>
            <div class="fw-days">
              ${DAYS.map((d) => `<label><input type="checkbox" name="days[]" value="${d}"><span>${d}</span></label>`).join('')}
            </div>
          </fieldset>

          <div class="field full"><label for="fw-time">What time of day?</label>
            <select id="fw-time" name="time">
              <option>Early morning (6am to 9am)</option>
              <option>Mid-morning (9am to 12pm)</option>
              <option>Early afternoon (12pm to 3pm)</option>
              <option>Late afternoon (3pm to 6:30pm)</option>
              <option>I'm flexible</option>
            </select>
          </div>

          <div class="field full"><label for="fw-notes">Anything we should know? <span style="text-transform:none;letter-spacing:0;font-weight:400">Injuries, osteoporosis, pelvic floor, your Strong Check score</span></label>
            <textarea id="fw-notes" name="notes" placeholder="e.g. Scored 5/8 on the Strong Check. Left knee is sore on stairs."></textarea></div>

          <div class="full btn-row" style="justify-content:space-between;align-items:center">
            <button class="btn btn-primary" type="submit">Claim your free week ${I.arrowRight}</button>
            <p class="form-note">We'll never pass your details on.</p>
          </div>
        </form>

        <div id="fw-done" style="display:none">
          <div style="display:flex;gap:1rem;align-items:flex-start;background:rgba(104,117,109,.1);border-radius:var(--r-md);padding:1.2rem 1.3rem;margin-top:1.4rem">
            <span class="icon-tile sm">${I.check}</span>
            <div><b style="display:block;margin-bottom:.2rem">Thanks, that's come through.</b>
            <span style="font-size:.92rem;color:var(--muted)">Max will text you to lock in your two sessions, usually the same day. If it's urgent, call or text ${BIZ.phone}.</span></div>
          </div>
        </div>
      </div>

      <div>
        <div class="loc-card">
          <p class="eyebrow">Where you'll train</p>
          <h2 style="font-size:clamp(1.4rem,1.15rem + 1vw,1.8rem)">${BIZ.venue}, ${BIZ.suburb}</h2>
          <ul class="nap" style="margin-top:1.2rem">
            <li>${I.mapPin}<div><b>Address</b><a href="${GBP.url}" rel="noopener">${BIZ.venue}<br>${BIZ.street}, ${BIZ.suburb} ${BIZ.state} ${BIZ.post}</a></div></li>
            <li>${I.phone}<div><b>Call or text Max</b><a href="${BIZ.phoneHref}">${BIZ.phone}</a></div></li>
            <li>${I.parking}<div><b>Parking</b><span>Free, on site</span></div></li>
          </ul>
        </div>
        <div class="loc-card" style="margin-top:1.2rem">
          <p class="eyebrow">Session times</p>
          <ul class="hours">
            <li><span>Monday to Friday</span><b>${HOURS.display.replace('–', 'to')}</b></li>
            <li><span>Saturday and Sunday</span><b>Closed</b></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

${faqBlock(FAQS, { eyebrow: 'Before you book', heading: 'Common questions', id: 'faq' })}

<script>
/* Carry UTM tags from the link into the form, so every request shows where it came from
   (e.g. ?utm_source=brevo&utm_campaign=strong-through-menopause&utm_content=email-4). */
(function () {
  try {
    var q = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
      var el = document.querySelector('form[name="free-week-stm"] input[name="' + k + '"]');
      if (el && q.get(k)) el.value = q.get(k);
    });
  } catch (e) {}
})();

function fwSubmit(e, form) {
  if (!window.fetch) return true;
  e.preventDefault();
  var btn = form.querySelector('button[type=submit]');
  if (btn) { btn.disabled = true; btn.style.opacity = '.6'; }
  fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
    .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
    .then(function (res) {
      if (!res.ok && !(res.d && res.d.success)) throw new Error('send-failed');
      form.style.display = 'none';
      var done = document.getElementById('fw-done');
      done.style.display = 'block';
      done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.style.opacity = ''; }
      form.removeAttribute('onsubmit');
      form.action = 'https://formsubmit.co/${BIZ.email}';
      form.submit();
    });
  return false;
}
</script>
`;

export const PAGE = {
  key: 'free-week',
  title: 'Your Free Week | Strong Through Menopause | Solve PT',
  description: 'Try a week of semi-private training at Solve Personal Training, Brookvale: 2 sessions, no lock-in, no credit card.',
  canonical: URL,
  noindex: true,
  body,
  schema: [faqSchema(FAQS)],
};

// Keep every CTA on this page inside the tracked form: the header button and the
// mobile sticky bar normally go to the general contact page.
export default page(PAGE)
  .replace(`<a class="btn btn-primary" href="${BOOK}">Book a free consult</a>`, `<a class="btn btn-primary" href="#claim">Claim your free week</a>`)
  .replace(/<a class="mc-book" href="[^"]*">Book your free consult/, '<a class="mc-book" href="#claim">Claim your free week');
