import { I, stars } from './theme.js';
import { BIZ, GBP, ADDRESS, SUBURBS, IMG, PAGES, BOOK, PRICING, HOURS, img } from './shell.js';

// ---------------------------------------------------------------
// Google reviews bar
//
// There are NO placeholder review quotes. Cards render only from real
// Places API data — baked in at build time by fetch-reviews.mjs, then
// refreshed live in the browser by /.netlify/functions/reviews.
//
// With no live data the bar collapses to a single summary line: the
// rating from GBP.rating and a link to the listing. Nothing invented.
// ---------------------------------------------------------------
export let REVIEW_DATA = { live: false, rating: null, count: null, reviews: [] };
export const setReviewData = (d) => { REVIEW_DATA = d; };

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = (t, n = 190) => (t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t);

// Keyless embed, queried by business name + street so the pin lands on the actual
// Google listing rather than a bare address marker. Unit prefix is dropped because
// it confuses the geocoder; the full unit address still appears in the NAP and schema.
export const MAP_EMBED =
  `https://www.google.com/maps?q=${encodeURIComponent(`${GBP.name}, 27 Dale St, ${BIZ.suburb} ${BIZ.state} ${BIZ.post}`)}&z=16&output=embed`;

const reviewCard = (r) => `<figure class="rev-card">
  ${stars(r.rating || 5)}
  <p>“${esc(clip(r.text))}”</p>
  <cite>${esc(r.author)}${r.when ? ` · ${esc(r.when)}` : ''}</cite>
</figure>`;

export const reviewsBar = () => {
  const d = REVIEW_DATA;
  const live = d.live && d.reviews.length > 0;
  const rating = (live && d.rating) || GBP.rating;
  const count = (live && d.count) || GBP.reviewCount;

  return `
<div class="reviews-bar${live ? '' : ' is-summary'}" aria-label="Google reviews"
     data-live="${live ? '1' : '0'}"
     data-gbp-name="${GBP.name}"
     data-gbp-cid="${GBP.cid}"
     data-gbp-ftid="${GBP.ftid}"
     data-gbp-url="${GBP.url}">
  <div class="wrap">
    <div class="rev-head">
      <div class="rev-score">
        <span data-rev-stars>${stars(Math.round(rating))}</span>
        <b data-rev-rating>${rating.toFixed(1)}</b>
        <span data-rev-count>${count ? `from ${count} Google review${count === 1 ? '' : 's'}` : 'rated on Google'}</span>
        <span style="margin-left:-.25rem">· <a href="${GBP.reviewsUrl}" rel="noopener" style="color:inherit">read the reviews</a></span>
      </div>
      <a class="svc-link" href="${GBP.url}" rel="noopener">See us on Google ${I.arrowRight}</a>
    </div>
    <div class="rev-track" data-rev-track${live ? '' : ' hidden'}><div class="rev-move">
      ${live ? d.reviews.map(reviewCard).join('') : ''}
    </div></div>
  </div>
</div>`;
};

// ---------------- FAQ ----------------
export const faqBlock = (items, { heading, eyebrow, intro, id = 'faq' } = {}) => `
<section id="${id}" class="sec-ivory">
  <div class="wrap">
    <div class="sec-head center">
      <p class="eyebrow center">${eyebrow || 'Questions, answered'}</p>
      <h2>${heading || 'Frequently asked questions'}</h2>
      ${intro ? `<p class="lede">${intro}</p>` : ''}
    </div>
    <div class="faq">
      ${items.map((f, i) => `
      <details${i === 0 ? ' open' : ''}>
        <summary>${f.q}</summary>
        <div class="ans">${f.a}</div>
      </details>`).join('')}
    </div>
  </div>
</section>`;

// ---------------- Location ----------------
export const locationBlock = () => `
<section id="location">
  <div class="wrap">
    <div class="split wide-l">
      <div>
        <p class="eyebrow">Where we train</p>
        <h2>Personal training across the Northern Beaches</h2>
        <p class="lede">We’re based at ${BIZ.venue} in ${BIZ.suburb} — a private, fully equipped gym with parking on site.</p>
        <div class="loc-card" style="margin-top:1.6rem">
          <ul class="nap">
            <li>${I.mapPin}<div><b>Address</b><a href="${GBP.url}" rel="noopener">${BIZ.venue} · ${BIZ.street}, ${BIZ.suburb} ${BIZ.state} ${BIZ.post}</a></div></li>
            <li>${I.phone}<div><b>Phone</b><a href="${BIZ.phoneHref}">${BIZ.phone}</a></div></li>
            <li>${I.mail}<div><b>Email</b><a href="mailto:${BIZ.email}">${BIZ.email}</a></div></li>
            <li>${I.parking}<div><b>Parking</b><span>Free on-site parking at Dale St</span></div></li>
            <li>${I.stopwatch}<div><b>Opening hours</b><span>${HOURS.display}</span></div></li>
          </ul>
          <p style="font-size:.72rem;letter-spacing:.11em;text-transform:uppercase;color:var(--sage);font-weight:700;margin-bottom:.7rem">Suburbs we serve</p>
          <div class="suburbs">
            ${SUBURBS.map((s, i) => `<span class="suburb${i === 0 ? ' home' : ''}">${s}${i === 0 ? ' · home' : ''}</span>`).join('')}
          </div>
        </div>
      </div>
      <div>
        <div class="split-media" style="aspect-ratio:16/10;margin-bottom:1.1rem">${img(IMG.group, `Max coaching two clients at once on the training floor at ${BIZ.venue}, ${BIZ.suburb}`, `Private gym ${BIZ.suburb} — Solve PT`)}</div>
        <div class="map-card">
          <iframe class="map-embed" src="${MAP_EMBED}" title="Map showing Solve Personal Training at ${ADDRESS}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          <div class="map-foot">
            <span class="icon-tile sm">${I.mapPin}</span>
            <div>
              <b>${BIZ.venue}</b>
              <span class="sub">${BIZ.street}, ${BIZ.suburb} ${BIZ.state} ${BIZ.post} · Free parking on site</span>
            </div>
            <a class="btn btn-dark" href="${GBP.url}" rel="noopener">Get directions ${I.arrowRight}</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

// ---------------- Final CTA ----------------
export const ctaBand = ({
  h = 'One conversation. A plan you keep either way.',
  p = 'We’ll screen your movement, map where you stand, and show you a plan to get stronger, more mobile and more capable — with no pressure to continue.',
} = {}) => `
<section class="cta-band">
  <div class="wrap cta-inner on-dark">
    <p class="eyebrow center">Free 45-minute consultation</p>
    <h2>${h}</h2>
    <p>${p}</p>
    <div class="btn-row">
      <a class="btn btn-primary" href="${BOOK}">Book your free consultation ${I.arrowRight}</a>
      <a class="btn btn-ghost" href="${BIZ.phoneHref}">${I.phone} Call ${BIZ.phone}</a>
    </div>
    <p style="margin-top:1.4rem;font-size:.85rem;color:var(--white)">${ADDRESS} · Parking on site</p>
  </div>
</section>`;

// Weekly pricing tiers — semi-private is billed by frequency, not per session.
export const tiers = ({ compact = false } = {}) => `
<div class="tiers">
  ${PRICING.semiTiers.map((t) => `
  <div class="tier${t.sessions === 3 ? ' best' : ''}">
    ${t.sessions === 3 ? '<span class="tier-tag">Best value</span>' : ''}
    <h3>${t.sessions} session${t.sessions > 1 ? 's' : ''} a week</h3>
    <p class="freq">45 minutes each, booked in advance</p>
    <div><span class="amt">$${t.week}</span> <span class="per-wk">per week</span></div>
    <p class="equiv">Works out at <b>$${Number.isInteger(t.per) ? t.per : t.per.toFixed(2)} a session</b></p>
  </div>`).join('')}
</div>
${compact ? '' : `<p class="tier-note">Facility access is included — there’s no separate gym membership to pay for. Open ${HOURS.display}.</p>`}`;

// ---------------- Services (used on home; condensed on service pages) ----------------
export const servicesBlock = ({ compact = false } = {}) => `
<section id="services"${compact ? '' : ' class="sec-ivory"'}>
  <div class="wrap">
    <div class="sec-head">
      <p class="eyebrow">Our services</p>
      <h2>One flagship format. Two ways to go deeper.</h2>
      <p class="lede">Everything we do is built around keeping you strong, mobile and capable for the long run.</p>
    </div>

    <!-- FLAGSHIP -->
    <article class="svc-flag">
      <span class="ribbon">Flagship offer · most clients start here</span>
      <div class="svc-flag-body">
        <div style="display:flex;gap:1rem;align-items:flex-start">
          <span class="icon-tile terra sm">${I.semiPrivate}</span>
          <div>
            <h3 style="margin:0">1-on-3 Semi-Private Longevity Training</h3>
            <p style="margin:.2rem 0 0;font-size:.88rem;color:var(--muted)">45-minute sessions · one coach, three clients, three individual programs</p>
          </div>
        </div>
        <div class="price"><span class="from">From</span><span class="amt">$60</span><span class="per">a session, training 3&times;/week</span></div>
        <p style="font-size:.98rem">The best value-for-money personal training you will find. You get personalised programming, expert coaching, friendly accountability, and one coach for every three clients.</p>
        <ul class="ticks">
          <li>${I.check}<span>Your own program, written from your assessment</span></li>
          <li>${I.check}<span>Real-time coaching and form correction</span></li>
          <li>${I.check}<span>In and out in 45 minutes</span></li>
        </ul>
        <div class="btn-row">
          <a class="btn btn-primary" href="${PAGES.semi.file}">Explore semi-private training ${I.arrowRight}</a>
          <a class="btn btn-ghost" href="${BOOK}">Book a free consult</a>
        </div>
      </div>
      <aside class="svc-flag-side">
        <div class="ratio">
          <span class="ratio-fig coach">${I.personSimple}</span>
          <span class="ratio-x">:</span>
          <span class="ratio-group">${I.personSimple.replace('<svg', '<svg class="ratio-fig"').repeat(3)}</span>
          <div style="margin-left:auto;text-align:right"><b>1 coach : 3 clients</b><span>Never more</span></div>
        </div>
        <div class="ratio">
          <span class="icon-tile terra sm">${I.stopwatch}</span>
          <div><b>45 minutes</b><span>A complete session, start to finish</span></div>
        </div>
        <div class="ratio">
          <span class="icon-tile terra sm">${I.chart}</span>
          <div><b>3 sessions/week = $180</b><span>About the same as one PT session<br>plus a gym membership</span></div>
        </div>
        <div class="ratio">
          <span class="icon-tile terra sm">${I.check}</span>
          <div><b>No membership</b><span>Facility access included</span></div>
        </div>
      </aside>
    </article>

    <!-- ANCILLARY -->
    <div class="grid g2" style="margin-top:clamp(16px,2vw,24px)">
      <article class="svc-sub">
        <span class="tag">Specialist format</span>
        <div style="display:flex;gap:.9rem;align-items:flex-start;margin-bottom:.6rem">
          <span class="icon-tile sm">${I.oneOnOne}</span>
          <div><h3 style="margin:0">1-on-1 Personal Training</h3>
          <p style="margin:.15rem 0 0;font-size:.85rem">45-minute sessions · undivided attention</p></div>
        </div>
        <p>Fully private, with our complete attention from start to finish. The right format for complex rehabilitation, significant movement restrictions, or a defined short-term goal. Same longevity focus, one-on-one.</p>
        <div class="price"><span class="from">From</span><span class="amt">$165</span><span class="per">per 45min session</span></div>
        <a class="svc-link" href="${PAGES.one.file}">See if 1-on-1 is right for you ${I.arrowRight}</a>
      </article>

      <article class="svc-sub">
        <span class="tag">Add-on service</span>
        <div style="display:flex;gap:.9rem;align-items:flex-start;margin-bottom:.6rem">
          <span class="icon-tile blush sm">${I.nutrition}</span>
          <div><h3 style="margin:0">Weight Loss &amp; Nutrition</h3>
          <p style="margin:.15rem 0 0;font-size:.85rem">Added to your training package</p></div>
        </div>
        <p>Add it to your chosen training regime for sustainable fat loss. We improve body composition through education, accountability, nutrition tracking and habit creation. GLP-1 friendly if required.</p>
        <div class="price"><span class="from">From</span><span class="amt">$300</span><span class="per">per month</span></div>
        <a class="svc-link" href="${PAGES.nutri.file}">See what coaching includes ${I.arrowRight}</a>
      </article>
    </div>

    <!-- COMPARISON -->
    <div style="margin-top:clamp(28px,4vw,48px)">
      <h3 style="margin-bottom:1rem">At a glance</h3>
      <div class="cmp-scroll">
        <table class="cmp">
          <thead><tr>
            <th scope="col"></th>
            <th scope="col" class="col-hi">Semi-Private (1:3)</th>
            <th scope="col">1-on-1</th>
            <th scope="col">Weight Loss &amp; Nutrition</th>
          </tr></thead>
          <tbody>
            <tr><td>From</td><td class="col-hi"><strong>$90–$180 / week</strong><br><em style="color:var(--muted);font-weight:400;font-size:.86rem">1–3 sessions · $60 each at 3&times;</em></td><td>$165 / session</td><td>$300 / month <em style="color:var(--muted);font-weight:400">+ training</em></td></tr>
            <tr><td>Session length</td><td class="col-hi">45 minutes</td><td>45 minutes</td><td>60-min consult + weekly check-ins</td></tr>
            <tr><td>Coach attention</td><td class="col-hi">Shared with 2 others, own program each</td><td>Undivided, full session</td><td>1-on-1 nutrition coaching</td></tr>
            <tr><td>Best for</td><td class="col-hi">Strength, longevity, mobility, body composition, general conditioning</td><td>Complex rehab, significant movement restrictions, defined short-term goals</td><td>Fat loss without muscle loss, GLP-1 support, habit change</td></tr>
            <tr><td>Sustainable at 3×/week</td><td class="col-hi">Yes — $180/week</td><td>Rarely — $495/week</td><td>Pairs with 2–3 sessions/week</td></tr>
            <tr><td>Available standalone</td><td class="col-hi">Yes</td><td>Yes</td><td>No — always paired with training</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>`;
