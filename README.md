# The DIY Veteran - Modern DIY Repair Website

A fast, lightweight, and SEO-optimized static site for DIY repair tutorials, tool recommendations, and practical solutions.

## 🚀 Features

- **Ultra-Fast**: Built with Astro for static site generation with minimal JavaScript
- **Mobile-First**: Responsive design optimized for all devices
- **SEO Optimized**: Open Graph support, structured data, clean URLs, automatic sitemap
- **Affiliate Friendly**: Built-in support for Amazon affiliate links and tool recommendations
- **Content-First**: Markdown-based blog posts and pages
- **Admin Dashboard**: Lightweight dashboard for content management
- **YouTube Integration**: Embedded video support in blog posts
- **Dark Theme**: Professional dark garage/workshop aesthetic
- **Fast Core Web Vitals**: Optimized for Google's speed metrics

## 📁 Project Structure

```
src/
├── pages/              # Page routes (auto-generated from file structure)
│   ├── index.astro    # Homepage
│   ├── blog/          # Blog posts and listing
│   ├── categories/    # Category pages
│   ├── tools/         # Tool recommendation pages
│   └── admin/         # Admin dashboard
├── layouts/            # Page templates
│   ├── Layout.astro   # Base layout with SEO
│   └── BlogLayout.astro # Blog post layout
├── components/         # Reusable components
│   ├── Header.astro
│   ├── Footer.astro
│   ├── BlogCard.astro
│   └── ToolCard.astro
├── content/            # Content collections
│   ├── blog/          # Blog post markdown files
│   ├── tools/         # Tool recommendation markdown files
│   ├── categories/    # Category definitions
│   └── config.ts      # Content collection schema
├── styles/             # Global styles
│   └── global.css     # Tailwind + custom styles
└── utils/              # Helper functions

public/
├── images/            # Static images
└── favicon.svg        # Site favicon
```

## 🛠️ Tech Stack

- **Astro** - Static site generation
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript
- **Markdown** - Content format
- **Astro Content Collections** - Structured content management

## 📝 Creating Content

### Blog Posts

Create a new file in `src/content/blog/` with `.md` extension:

```markdown
---
title: "How to Fix a Lawn Mower"
description: "Complete troubleshooting guide"
pubDate: 2024-05-20
author: "DIY Veteran"
featured: true
featuredImage: "/images/mower.jpg"
category: "Lawn Mower Repair"
youtubeId: "dQw4w9WgXcQ"
tools: ["Spark Plug Tester"]
affiliateLinks:
  - text: "Tool Name"
    url: "https://amazon.com/..."
    platform: "amazon"
seoKeywords: ["keyword1", "keyword2"]
relatedPosts: ["another-post"]
---

Your markdown content here...
```

### Tools

Create a new file in `src/content/tools/` with `.md` extension:

```markdown
---
name: "Spark Plug Tester"
description: "Quick way to test spark"
image: "/images/tool.jpg"
affiliateUrl: "https://amazon.com/..."
platform: "amazon"
price: "$19.99"
rating: 4.8
featured: true
category: "Diagnostic Tools"
relatedBlogPosts: ["blog-post-slug"]
---

Description and details...
```

### Categories

Create a new file in `src/content/categories/` with `.md` extension:

```markdown
---
name: "Lawn Mower Repair"
slug: "lawn-mower-repair"
description: "Everything about lawn mower repair"
featured: true
order: 1
---

Optional description...
```

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000` to see your site.

### Build

```bash
npm run build
```

This creates a static site in the `dist/` folder ready for deployment.

### Preview

```bash
npm run preview
```

Preview the built site locally.

## 🎨 Customization

### Colors

Edit `tailwind.config.mjs` to customize the color palette:

```javascript
colors: {
  'dark-gray': '#1f2937',
  'deeper': '#111827',
  'deep-blue': '#1e3a8a',
  'accent-yellow': '#eab308',
  'accent-orange': '#f97316',
}
```

### Fonts

Update font imports in `src/layouts/Layout.astro` and `tailwind.config.mjs`.

### Branding

- Update logo in `src/components/Header.astro`
- Update footer branding in `src/components/Footer.astro`
- Replace favicon in `public/favicon.svg`

## 📊 SEO Features

- ✅ Automatic meta tags for all pages
- ✅ Open Graph support for social sharing
- ✅ Twitter Card support
- ✅ Structured data ready
- ✅ Sitemap auto-generation
- ✅ Clean URLs
- ✅ Internal linking support
- ✅ Mobile-friendly responsive design

## 🔐 Security

- Static HTML - no server vulnerabilities
- No user-generated content by default
- Content review before publishing
- Simple admin panel (add auth as needed)

## 📱 Performance

- Zero JavaScript by default (Astro islands for interactive features)
- Optimized images
- CSS minification
- HTML minification
- Fast Core Web Vitals

## 🚀 Deployment

### Netlify

1. Connect your GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel

1. Import project
2. Build command: `npm run build`
3. Output directory: `dist`

### Any Static Host

Since this generates static HTML, it works on:
- GitHub Pages
- AWS S3 + CloudFront
- Cloudflare Pages
- Render
- Railway
- Any static hosting

## 📄 License

MIT - Feel free to use this project for your own DIY site.

## 🤝 Contributing

This is a personal project template, but feel free to fork and customize for your needs.

## 📞 Support

For issues with Astro, see [Astro Docs](https://docs.astro.build)
For Tailwind help, see [Tailwind Docs](https://tailwindcss.com/docs)

---

**Built with ❤️ for DIY enthusiasts**
