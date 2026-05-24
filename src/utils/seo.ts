/**
 * SEO and content helper utilities
 */

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  author?: string;
  publishedDate?: Date;
  updatedDate?: Date;
}

/**
 * Generate open graph meta tags
 */
export function generateOpenGraphTags(
  title: string,
  description: string,
  image?: string,
  url?: string,
  type: string = 'website'
) {
  return {
    'og:title': title,
    'og:description': description,
    'og:type': type,
    ...(image && { 'og:image': image }),
    ...(url && { 'og:url': url }),
  };
}

/**
 * Generate twitter card meta tags
 */
export function generateTwitterCardTags(
  title: string,
  description: string,
  image?: string,
  creator?: string
) {
  return {
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    ...(image && { 'twitter:image': image }),
    ...(creator && { 'twitter:creator': creator }),
  };
}

/**
 * Generate JSON-LD structured data for blog post
 */
export function generateBlogSchema(
  title: string,
  description: string,
  image: string,
  publishedDate: Date,
  updatedDate: Date,
  author: string = 'DIY Veteran',
  url?: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description,
    image: image,
    datePublished: publishedDate.toISOString(),
    dateModified: updatedDate.toISOString(),
    author: {
      '@type': 'Person',
      name: author,
    },
    ...(url && { url: url }),
  };
}

/**
 * Generate JSON-LD structured data for tool/product
 */
export function generateProductSchema(
  name: string,
  description: string,
  image: string,
  price?: string,
  rating?: number,
  affiliateUrl?: string
) {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: name,
    description: description,
    image: image,
    ...(price && { offers: {
      '@type': 'Offer',
      price: price,
      priceCurrency: 'USD',
      url: affiliateUrl,
    }}),
    ...(rating && { aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating,
      bestRating: 5,
      worstRating: 1,
    }}),
  };
}

/**
 * Generate JSON-LD breadcrumb navigation
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Format date for display
 */
export function formatDate(date: Date, format: 'long' | 'short' = 'long'): string {
  const options: Intl.DateTimeFormatOptions = 
    format === 'long'
      ? { year: 'numeric', month: 'long', day: 'numeric' }
      : { year: 'numeric', month: 'short', day: 'numeric' };
  
  return date.toLocaleDateString('en-US', options);
}

/**
 * Generate URL slug from text
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Read time estimation (based on 200 words per minute)
 */
export function estimateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Generate excerpt from content
 */
export function generateExcerpt(content: string, length: number = 150): string {
  const text = content
    .replace(/#+\s/g, '') // Remove markdown headings
    .replace(/\[(.+?)\]\(.+?\)/g, '$1') // Remove markdown links
    .replace(/[*_`]/g, ''); // Remove markdown formatting
  
  if (text.length <= length) return text;
  return text.substring(0, length).trim() + '...';
}

/**
 * Generate canonical URL
 */
export function getCanonicalUrl(path: string, baseUrl: string = 'https://thediyveterian.com'): string {
  return new URL(path, baseUrl).toString();
}
