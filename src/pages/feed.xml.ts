import { getCollection } from 'astro:content';

export async function GET() {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );

  const rss = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
  <channel>
    <title>The DIY Veteran</title>
    <link>https://thediyveterian.com</link>
    <description>Real-world DIY repairs, mower fixes, tool tips, and practical solutions that actually work.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${posts
      .map(
        (post) => `
    <item>
      <title>${post.data.title}</title>
      <link>https://thediyveterian.com/blog/${post.slug}</link>
      <guid>https://thediyveterian.com/blog/${post.slug}</guid>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
      <description>${post.data.description}</description>
      <category>${post.data.category}</category>
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
