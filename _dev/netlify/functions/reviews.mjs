/**
 * Live Google reviews endpoint.
 *
 * The build-time bake (fetch-reviews.mjs) puts real reviews into the HTML so
 * Google can crawl them. This function is the other half: it lets the rating
 * and review COUNT update in the browser without waiting for a redeploy,
 * which is what "real time" actually means to a client.
 *
 * The API key never reaches the browser — it stays in Netlify's environment
 * and only this function reads it.
 *
 * Endpoint: /.netlify/functions/reviews
 */

const BUSINESS = 'Solve Personal Training';
const ADDRESS = 'Unit 1/27 Dale St, Brookvale NSW 2100, Australia';
// The listing is still named "Solve Health and Fitness" until it's renamed —
// search on that so the lookup keeps resolving either way.
const LISTING_NAME = 'Solve Health and Fitness';

const json = (body, status = 200, maxAge = 1800) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      // Cached at the edge for 30 min, served stale for a day while revalidating.
      // Reviews change rarely; this keeps API spend near zero under traffic.
      'cache-control': `public, max-age=300, s-maxage=${maxAge}, stale-while-revalidate=86400`,
    },
  });

export default async () => {
  const KEY = process.env.GOOGLE_MAPS_API_KEY;
  if (!KEY) return json({ error: 'not_configured', reviews: [] }, 200);

  try {
    // Resolve the Place ID once, or use the pinned one if it's set.
    let placeId = process.env.GOOGLE_PLACE_ID;
    if (!placeId) {
      const search = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': KEY,
          'X-Goog-FieldMask': 'places.id',
        },
        body: JSON.stringify({ textQuery: `${LISTING_NAME}, ${ADDRESS}`, maxResultCount: 1 }),
      });
      if (!search.ok) throw new Error(`searchText ${search.status}`);
      placeId = (await search.json()).places?.[0]?.id;
      if (!placeId) throw new Error('place not found');
    }

    const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
      headers: {
        'X-Goog-Api-Key': KEY,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
      },
    });
    if (!res.ok) throw new Error(`placeDetails ${res.status}`);
    const p = await res.json();

    return json({
      name: BUSINESS,
      rating: p.rating ?? null,
      userRatingCount: p.userRatingCount ?? null,
      url: p.googleMapsUri || null,
      fetchedAt: new Date().toISOString(),
      reviews: (p.reviews || [])
        .filter((r) => r.text?.text?.trim())
        .map((r) => ({
          author: r.authorAttribution?.displayName || 'Google user',
          rating: r.rating || 5,
          text: r.text.text.trim(),
          when: r.relativePublishTimeDescription || '',
        })),
    });
  } catch (e) {
    // Never break the page. The baked-in values stay on screen.
    return json({ error: String(e.message || e), reviews: [] }, 200, 60);
  }
};

export const config = { path: '/.netlify/functions/reviews' };
