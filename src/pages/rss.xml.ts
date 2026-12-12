import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../data/site';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).sort((a, b) => a.id.localeCompare(b.id));
  const items = articles
    .map((art) => {
      const link = `${SITE_CONFIG.siteUrl}/articles/${art.id}/`;
      return `    <item>
      <title>${escapeXml(art.data.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(art.data.pubDate).toUTCString()}</pubDate>
      <description>${escapeXml(art.data.description)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.brandName)} ${escapeXml(SITE_CONFIG.englishName)}</title>
    <link>${SITE_CONFIG.siteUrl}/</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_CONFIG.siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
