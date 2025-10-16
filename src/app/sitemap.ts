// app/sitemap.ts

import { MetadataRoute } from 'next';
// Function to generate the sitemap
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Get the base URL from environment variables
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  // Throw an error if the URL is not set, to prevent a broken sitemap
  if (!siteUrl) {
    throw new Error('Missing NEXT_PUBLIC_SITE_URL environment variable');
  }

  // 2. Define your static pages
  const staticRoutes = [
    {
      url: siteUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'yearly' as 'yearly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/career`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/distribution`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/career`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/contact`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/certificates`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/events`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/faqs`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/history`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/brands`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/accessories`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/accessories/[id]`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/papers`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/papers/[id]`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/tobacco`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/tobacco/[id]`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/tubes`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/products/tubes/[id]`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/privacypolicy`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/blogs`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
     {
      url: `${siteUrl}/blogs/[slug]`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.7,
    },
    // Add any other static pages here
  ];

  // 4. Combine all routes and return
  return staticRoutes;
}