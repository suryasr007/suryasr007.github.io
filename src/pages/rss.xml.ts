import type { APIRoute } from 'astro';
import { posts, postUrl } from '../lib/blog';
const escapeXml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char] ?? char));
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs before generating RSS');
  const entries = await posts(false);
  const blog = new URL('/blog/', site).href;
  const items = entries.map(post => {
    const url = escapeXml(new URL(postUrl(post), site).href);
    return '<item><title>' + escapeXml(post.data.title) + '</title><description>' + escapeXml(post.data.description) + '</description><link>' + url + '</link><guid isPermaLink="true">' + url + '</guid><pubDate>' + post.data.publishedAt.toUTCString() + '</pubDate></item>';
  }).join('');
  const xml = '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Surya Teja Valluri — Engineering notes</title><link>' + escapeXml(blog) + '</link><description>Notes on backend engineering and Applied AI.</description>' + items + '</channel></rss>';
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
