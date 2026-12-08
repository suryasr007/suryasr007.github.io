import type { APIRoute } from 'astro';
import { posts, postUrl, topics } from '../lib/blog';
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Missing canonical site URL');
  const entries = await posts(false);
  const paths = ['/', '/blog/', ...entries.map(postUrl),
    ...topics(entries, 'category').map(([name]) => '/blog/category/' + name + '/'),
    ...topics(entries, 'tag').map(([name]) => '/blog/tag/' + name + '/')];
  const urls = [...new Set(paths)].map(path => '<url><loc>' + new URL(path, site).href + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
