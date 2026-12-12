import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORTS } from '../data/airports';
import { CLIENTS } from '../data/clients';
import { SITE_CONFIG } from '../data/site';

const STATIC_ROUTES: Array<{ path: string; priority: string; changefreq: string }> = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/rankings/', priority: '0.9', changefreq: 'daily' },
  { path: '/rankings/stable-airports/', priority: '0.8', changefreq: 'weekly' },
  { path: '/rankings/value-airports/', priority: '0.8', changefreq: 'weekly' },
  { path: '/rankings/monthly-airports/', priority: '0.8', changefreq: 'weekly' },
  { path: '/rankings/annual-airports/', priority: '0.8', changefreq: 'weekly' },
  { path: '/rankings/iplc-iepl/', priority: '0.8', changefreq: 'weekly' },
  { path: '/rankings/high-traffic-airports/', priority: '0.8', changefreq: 'weekly' },
  { path: '/rankings/beginner-airports/', priority: '0.8', changefreq: 'weekly' },
  { path: '/brands/', priority: '0.9', changefreq: 'weekly' },
  { path: '/articles/', priority: '0.8', changefreq: 'weekly' },
  { path: '/clients/', priority: '0.8', changefreq: 'weekly' },
  { path: '/airport-recommend/', priority: '0.9', changefreq: 'weekly' },
  { path: '/airport-ranking/', priority: '0.9', changefreq: 'weekly' },
  { path: '/airport-prices/', priority: '0.9', changefreq: 'weekly' },
  { path: '/airport-comparison/', priority: '0.8', changefreq: 'weekly' },
  { path: '/airport-reviews/', priority: '0.8', changefreq: 'weekly' },
  { path: '/stable-airport/', priority: '0.8', changefreq: 'weekly' },
  { path: '/cheap-airport/', priority: '0.8', changefreq: 'weekly' },
  { path: '/value-airport/', priority: '0.8', changefreq: 'weekly' },
  { path: '/monthly-airport/', priority: '0.8', changefreq: 'weekly' },
  { path: '/iplc-iepl-airport/', priority: '0.8', changefreq: 'weekly' },
  { path: '/clash-airport/', priority: '0.8', changefreq: 'weekly' },
  { path: '/vpn-vs-airport/', priority: '0.7', changefreq: 'monthly' },
  { path: '/network/', priority: '0.7', changefreq: 'monthly' },
  { path: '/faq/', priority: '0.8', changefreq: 'weekly' },
  { path: '/risk-alerts/', priority: '0.7', changefreq: 'weekly' },
  { path: '/updates/', priority: '0.6', changefreq: 'weekly' },
  { path: '/search/', priority: '0.5', changefreq: 'monthly' },
  { path: '/sitemap/', priority: '0.5', changefreq: 'weekly' },
  { path: '/about/', priority: '0.5', changefreq: 'monthly' },
  { path: '/contact/', priority: '0.4', changefreq: 'monthly' },
  { path: '/corrections/', priority: '0.4', changefreq: 'monthly' },
  { path: '/disclaimer/', priority: '0.4', changefreq: 'monthly' },
  { path: '/privacy/', priority: '0.4', changefreq: 'monthly' },
  { path: '/terms/', priority: '0.4', changefreq: 'monthly' },
];

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');
  const today = new Date().toISOString().split('T')[0];

  const urls = [
    ...STATIC_ROUTES.map((r) => ({
      loc: `${SITE_CONFIG.siteUrl}${r.path}`,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
    })),
    ...AIRPORTS.map((b) => ({
      loc: `${SITE_CONFIG.siteUrl}/brands/${b.slug}/`,
      lastmod: b.lastVerified || today,
      changefreq: 'weekly',
      priority: b.tier === 'primary' ? '0.9' : '0.8',
    })),
    ...articles.map((a) => ({
      loc: `${SITE_CONFIG.siteUrl}/articles/${a.id}/`,
      lastmod: a.data.updatedDate || today,
      changefreq: 'monthly',
      priority: '0.7',
    })),
    ...CLIENTS.map((c) => ({
      loc: `${SITE_CONFIG.siteUrl}/clients/${c.slug}/`,
      lastmod: c.checkedAt || today,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
