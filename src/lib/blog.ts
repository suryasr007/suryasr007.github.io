import { getCollection, type CollectionEntry } from 'astro:content';
export type Post = CollectionEntry<'blog'>;

export async function posts(includeDrafts = import.meta.env.DEV): Promise<Post[]> {
  const entries = await getCollection('blog');
  const slugs = new Set<string>();
  for (const entry of entries) {
    if (slugs.has(entry.data.slug)) throw new Error('Duplicate blog slug: ' + entry.data.slug);
    slugs.add(entry.data.slug);
  }
  return entries.filter(entry => includeDrafts || (!entry.data.draft && entry.data.publishedAt.getTime() <= Date.now()))
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}
export const postUrl = (post: Post) => '/blog/' + post.data.slug + '/';
export const topicLabel = (topic: string) => topic.split('-').map(word => ({
  ai: 'AI', llm: 'LLM', dsa: 'DSA', api: 'API', cicd: 'CI/CD', aws: 'AWS',
}[word as 'ai' | 'llm' | 'dsa' | 'api' | 'cicd' | 'aws'] ?? word.charAt(0).toUpperCase() + word.slice(1))).join(' ');
export const formatDate = (date: Date) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
export function readingTime(body = '') {
  const text = body.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 200));
}
export function topics(entries: Post[], kind: 'category' | 'tag') {
  const counts = new Map<string, number>();
  for (const post of entries) {
    const values = kind === 'category' ? [post.data.category] : [...new Set(post.data.tags)];
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts].sort(([a], [b]) => a.localeCompare(b));
}
