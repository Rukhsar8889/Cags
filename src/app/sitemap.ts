// app/sitemap.ts

import { MetadataRoute } from 'next';
// import { getPosts } from '@/lib/posts'; // <-- 1. COMMENT THIS OUT

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = 'https://www.cagsgrp.com';

  /* <-- 2. START COMMENTING HERE
  // Call the function directly, NO fetch!
  const posts = await getPosts();

  const postRoutes = posts.map((post: any) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt).toISOString(),
    changeFrequency: 'weekly' as 'weekly',
    priority: 0.8,
  }));
  */ // <-- 2. END COMMENTING HERE

  const staticRoutes = [
    {
      url: siteUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'yearly' as 'yearly',
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'monthly' as 'monthly',
      priority: 0.5,
    },
  ];

  // 3. Return only the static routes
  return staticRoutes; // <-- CHANGE THIS LINE
  // The old line was: return [...staticRoutes, ...postRoutes];
}