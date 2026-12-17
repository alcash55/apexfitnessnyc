import type { MetadataRoute } from 'next';

// Rendered once at build time so crawlers get a cached file.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Members-only and post-checkout pages stay out of search results.
      disallow: ['/library', '/checkout/', '/api/'],
    },
    sitemap: 'https://apexfitnessnyc.vercel.app/sitemap.xml',
  };
}
