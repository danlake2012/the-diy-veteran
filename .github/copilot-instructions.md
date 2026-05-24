# The DIY Veteran - Development Instructions

This is a static site built with Astro, Tailwind CSS, and TypeScript for fast DIY repair tutorials and tool recommendations.

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to see the site.

## Project Overview

- **Framework**: Astro 4.11+ (Static Site Generation)
- **Styling**: Tailwind CSS with custom dark theme
- **Content**: Markdown-based blog posts, tools, and categories
- **Admin**: Lightweight dashboard at `/admin`

## Key Directories

- `src/pages/` - Route pages (auto-generated)
- `src/content/` - Markdown content (blog, tools, categories)
- `src/components/` - Reusable UI components
- `src/layouts/` - Page templates
- `src/styles/` - Global CSS
- `src/utils/` - Helper functions
- `public/` - Static assets and images

## Creating Content

### Blog Post
Create a file in `src/content/blog/your-post.md` with frontmatter:

```markdown
---
title: "Post Title"
description: "Short description"
pubDate: 2024-05-20
featured: true
featuredImage: "/images/post.jpg"
category: "Lawn Mower Repair"
youtubeId: "VIDEO_ID"
tools: ["Tool Name"]
seoKeywords: ["keyword1", "keyword2"]
---

Your markdown content...
```

### Tool Recommendation
Create a file in `src/content/tools/tool-name.md`:

```markdown
---
name: "Tool Name"
description: "Description"
image: "/images/tool.jpg"
affiliateUrl: "https://amazon.com/..."
price: "$19.99"
rating: 4.8
featured: true
category: "Category"
---

Details...
```

### Category
Create a file in `src/content/categories/category-name.md`:

```markdown
---
name: "Category Name"
slug: "category-name"
description: "Description"
featured: true
order: 1
---
```

## Build & Deploy

```bash
npm run build    # Creates static HTML in dist/
npm run preview  # Preview the built site
```

Deploy the `dist/` folder to any static host:
- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- AWS S3

## Customization

- **Colors**: Edit `tailwind.config.mjs`
- **Fonts**: Update in `src/layouts/Layout.astro`
- **Branding**: Modify `src/components/Header.astro` and `Footer.astro`
- **Content Schema**: Update `src/content/config.ts`

## Development Notes

- No client-side JavaScript by default (pure static HTML)
- SEO meta tags auto-generated for all pages
- Responsive design mobile-first
- Dark theme: grays, deep blue, orange/yellow accents
- Affiliate-friendly with Amazon links

## Performance

- All pages are static HTML (no server load)
- CSS is minified and inlined where possible
- Images should be optimized before uploading
- Core Web Vitals optimized

## Security

- No user-generated content by default
- Static HTML = no injection vulnerabilities
- Review all content before publishing
- Simple admin panel (add authentication if needed)
