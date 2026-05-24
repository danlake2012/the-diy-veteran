# Deployment Guide for The DIY Veteran

Your site generates pure static HTML, so it can be deployed anywhere. Here are the best options:

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the site:
   ```bash
   npm run build
   ```

3. The `dist/` folder contains your complete static site.

## Deployment Options

### Netlify (Recommended - Easiest)

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub repo
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Click Deploy

**Benefits**: Free tier, automatic HTTPS, instant deploys, form handling

### Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repo
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy

**Benefits**: Extremely fast, edge network, free tier generous

### GitHub Pages

1. Push your repo to GitHub
2. Go to repo Settings → Pages
3. Under "Build and deployment", select:
   - Source: GitHub Actions
4. Astro will auto-detect and create a workflow
5. Your site will be published to `username.github.io/repo-name`

**Benefits**: Free, simple, no third-party services

### AWS S3 + CloudFront

1. Create S3 bucket
2. Enable static website hosting
3. Upload contents of `dist/` folder
4. Set up CloudFront distribution pointing to S3
5. Configure custom domain via Route 53

**Benefits**: Low cost at scale, excellent performance

### Other Options

- **Railway.app** - Deploy with one command
- **Render** - Static site hosting
- **Cloudflare Pages** - Free tier with unlimited sites
- **Surge.sh** - Deploy from command line: `surge dist/`

## Before Deploying

1. **Update images**
   - Replace placeholder images in `public/images/`
   - Optimize images (use WebP when possible)

2. **Update content**
   - Edit sample blog post in `src/content/blog/`
   - Add your own categories in `src/content/categories/`
   - Add your own tools in `src/content/tools/`

3. **Update branding**
   - Update site title/description in `astro.config.mjs`
   - Update colors in `tailwind.config.mjs`
   - Update social links in `src/components/Footer.astro`

4. **Custom domain**
   - Register domain (Namecheap, GoDaddy, etc.)
   - Point DNS to your hosting provider
   - Enable HTTPS (automatic with Netlify/Vercel)

5. **SEO**
   - Update meta description in pages
   - Add your Google Analytics ID (optional)
   - Submit sitemap to Google Search Console
   - Add robots.txt (already included)

## Performance Tips

- Images: Use WebP format when possible
- Minify images with TinyPNG or similar
- Test with Google PageSpeed Insights
- Monitor Core Web Vitals

## Monitoring

- **Google Analytics** - Add to `src/layouts/Layout.astro`
- **Google Search Console** - Monitor indexing
- **Uptime Robot** - Monitor site availability

## Troubleshooting

- **Build fails**: Check `npm run build` locally first
- **Images not loading**: Verify paths start with `/`
- **Styles not loading**: Clear cache and rebuild
- **Deploy keeps failing**: Check Node version (use 18+)

## Custom Domain Setup

Each hosting provider has different instructions. Generally:

1. Register domain
2. Add DNS records pointing to hosting provider
3. Enable HTTPS
4. Update site URL in configs

See provider documentation for specific steps.

## SSL/HTTPS

- **Netlify**: Automatic
- **Vercel**: Automatic
- **GitHub Pages**: Automatic
- **AWS S3 + CloudFront**: Through CloudFront
- **Others**: Use Let's Encrypt (automatic on most platforms)

## Ongoing Maintenance

- Keep dependencies updated: `npm update`
- Monitor error logs
- Test new content before publishing
- Back up your content regularly

---

Questions? Check Astro docs: https://docs.astro.build/en/guides/deploy/
