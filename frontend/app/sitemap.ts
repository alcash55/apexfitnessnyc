import type { MetadataRoute } from 'next';
import { textOrFallback } from '@/lib/textOrFallback';

// `output: export` (STATIC_EXPORT builds) requires every route to be
// explicitly static — see the identical note in app/robots.ts.
export const dynamic = 'force-static';

// Update this if the canonical domain ever changes. It should match
// NEXT_PUBLIC_SITE_URL in the Vercel environment variables.
const BASE_URL = textOrFallback(process.env.NEXT_PUBLIC_SITE_URL, 'https://apexfitness.fit');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1.0 },
    {
      url: `${BASE_URL}/training`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about-me`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/programs`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/links`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}
