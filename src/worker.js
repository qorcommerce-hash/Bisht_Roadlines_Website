// Builds sitemap.xml and robots.txt using whatever domain the site is opened on.
const PAGES = ['', 'about', 'services', 'ftl-ltl', 'hill-route', 'packers-movers', 'rail-cargo', 'warehousing', 'vehicle-transport', 'verticals', 'booking', 'pickup', 'partner', 'resources', 'contact', 'privacy', 'terms'];

export default {
  async fetch(request, env) {
    const { origin, pathname } = new URL(request.url);
    if (pathname === '/sitemap.xml') {
      const urls = PAGES.map((p) => `  <url><loc>${origin}/${p}</loc></url>`).join('\n');
      return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
    }
    if (pathname === '/robots.txt') {
      return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    if (pathname === '/api/track') {
      const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
      if (!env.TRACK_URL) return json({ setup: false }, 503);
      const query = new URL(request.url).searchParams;
      const target = new URL(env.TRACK_URL);
      target.searchParams.set('id', (query.get('id') || '').slice(0, 30));
      target.searchParams.set('phone', (query.get('phone') || '').slice(0, 4));
      try {
        const res = await fetch(target, { redirect: 'follow' });
        return json(await res.json());
      } catch {
        return json({ error: true }, 502);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
