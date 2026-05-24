import { getCollection } from 'astro:content';

const posts = await getCollection('blog');
const tools = await getCollection('tools');
const categories = await getCollection('categories');

const pages = [
  { url: '/', lastmod: new Date().toISOString().split('T')[0], priority: 1.0 },
  { url: '/blog', lastmod: new Date().toISOString().split('T')[0], priority: 0.9 },
  { url: '/tools', lastmod: new Date().toISOString().split('T')[0], priority: 0.9 },
  { url: '/categories', lastmod: new Date().toISOString().split('T')[0], priority: 0.8 },
  { url: '/about', lastmod: new Date().toISOString().split('T')[0], priority: 0.7 },
  ...posts.map(post => ({
    url: `/blog/${post.slug}`,
    lastmod: (post.data.updatedDate || post.data.pubDate).toISOString().split('T')[0],
    priority: post.data.featured ? 0.8 : 0.6,
  })),
  ...categories.map(cat => ({
    url: `/categories/${cat.data.slug}`,
    lastmod: new Date().toISOString().split('T')[0],
    priority: 0.7,
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>https://thediyveterian.com${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

// Return XML response
export async function GET() {
  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
