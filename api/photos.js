// Vercel serverless function: fetches random Hawaiʻi photos from Unsplash.
// Set UNSPLASH_ACCESS_KEY in Vercel → Project → Settings → Environment Variables.
const QUERIES = ["hawaii beach", "big island hawaii", "hawaii volcano", "oahu hawaii", "waikiki"];

export default async function handler(req, res) {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) return res.status(500).json({ error: "UNSPLASH_ACCESS_KEY is not set" });

  const utm = "?utm_source=hawaii_trip&utm_medium=referral";
  try {
    const results = await Promise.all(
      QUERIES.slice(0, 3).map(async (q) => {
        const url = `https://api.unsplash.com/photos/random?query=${encodeURIComponent(q)}&count=10&orientation=portrait&content_filter=high`;
        const r = await fetch(url, { headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" } });
        if (!r.ok) throw new Error(`Unsplash ${r.status}`);
        return r.json();
      })
    );
    const seen = new Set();
    const photos = results.flat().filter((p) => p && !seen.has(p.id) && seen.add(p.id)).map((p) => ({
      url: `${p.urls.raw}&w=1600&q=80&fm=jpg&fit=max`,
      color: p.color,
      name: p.user.name,
      profile: p.user.links.html + utm,
      link: p.links.html + utm,
    }));
    for (let i = photos.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [photos[i], photos[j]] = [photos[j], photos[i]]; }
    // Cache 15 min at Vercel's edge so the free 50 requests/hour limit is never hit.
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
    return res.status(200).json({ photos });
  } catch (e) {
    return res.status(502).json({ error: String(e.message || e) });
  }
}
