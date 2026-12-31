/**
 * Fetch live Google reviews and write them to reviews.json.
 *
 * Runs BEFORE build.js, so real reviews get baked into the static HTML.
 * That matters: a JavaScript widget injects reviews after the page loads, which
 * means they're weak-to-invisible for SEO. Baking them in means the review text
 * and the AggregateRating are in the HTML Google crawls.
 *
 * Usage:
 *   GOOGLE_MAPS_API_KEY=xxx node fetch-reviews.mjs
 *   GOOGLE_MAPS_API_KEY=xxx GOOGLE_PLACE_ID=ChIJ... node fetch-reviews.mjs   (skips lookup)
 *
 * Fails soft on purpose — no key, no network, or an API error just leaves the
 * previous reviews.json in place (or none at all) and the build falls back to
 * clearly-labelled sample reviews. A deploy should never break because Google
 * had a bad minute.
 */
import fs from 'fs';

const KEY = process.env.GOOGLE_MAPS_API_KEY;
const OUT = 'reviews.json';

// Matches GBP in src/shell.js
const BUSINESS = 'Solve Health and Fitness';
const ADDRESS = 'Unit 1/27 Dale St, Brookvale NSW 2100, Australia';
const CID_URL = 'https://maps.google.com/?cid=16580277769672545925';

const bail = (msg) => {
  console.warn(`⚠  reviews: ${msg} — build will use sample reviews.`);
  process.exit(0);
};

if (!KEY) bail('GOOGLE_MAPS_API_KEY not set');

/** Resolve the ChIJ… Place ID from the business name + address. */
async function resolvePlaceId() {
  if (process.env.GOOGLE_PLACE_ID) return process.env.GOOGLE_PLACE_ID;
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': KEY,
      'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress',
    },
    body: JSON.stringify({ textQuery: `${BUSINESS}, ${ADDRESS}`, maxResultCount: 1 }),
  });
  if (!res.ok) throw new Error(`searchText ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const place = data.places?.[0];
  if (!place) throw new Error('no place matched the search');
  console.log(`   matched: ${place.displayName?.text} — ${place.formattedAddress}`);
  console.log(`   place id: ${place.id}  ← set GOOGLE_PLACE_ID to skip this lookup`);
  return place.id;
}

async function main() {
  const placeId = await resolvePlaceId();

  const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
    headers: {
      'X-Goog-Api-Key': KEY,
      'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,googleMapsUri,reviews',
    },
  });
  if (!res.ok) throw new Error(`placeDetails ${res.status}: ${await res.text()}`);
  const p = await res.json();

  const reviews = (p.reviews || [])
    // Google returns some reviews with a rating but no text; those make poor cards.
    .filter((r) => r.text?.text?.trim())
    .map((r) => ({
      author: r.authorAttribution?.displayName || 'Google user',
      photo: r.authorAttribution?.photoUri || '',
      profileUri: r.authorAttribution?.uri || '',
      rating: r.rating || 5,
      text: r.text.text.trim(),
      when: r.relativePublishTimeDescription || '',
      uri: r.googleMapsUri || p.googleMapsUri || CID_URL,
    }));

  const out = {
    source: 'google-places-api',
    fetchedAt: new Date().toISOString(),
    placeId,
    name: p.displayName?.text || BUSINESS,
    rating: p.rating ?? null,
    userRatingCount: p.userRatingCount ?? null,
    url: p.googleMapsUri || CID_URL,
    reviews,
  };

  fs.writeFileSync(OUT, JSON.stringify(out, null, 2));
  console.log(`✓  reviews: ${reviews.length} with text · ${out.rating}★ from ${out.userRatingCount} ratings`);
  if (reviews.length < 3) {
    console.warn('⚠  fewer than 3 reviews with text — the Places API returns at most 5, and only');
    console.warn('   ones with written text are usable as cards. Consider a third-party feed if you');
    console.warn('   want the full set (see BUILD-NOTES section 11).');
  }
}

main().catch((e) => bail(e.message));
