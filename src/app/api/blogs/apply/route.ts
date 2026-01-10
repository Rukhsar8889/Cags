import { NextResponse } from 'next/server';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { calculateSeoMetrics } from '@/lib/seo-metrics';

const BLOG_POSTS_PATH = path.join(
  process.cwd(),
  'src',
  'app',
  'blogs',
  '[slug]',
  'data',
  'blogPosts.json'
);

type BlogPostRecord = {
  id: string;
  slug: string;
  title: string;
  image?: string;
  category?: string;
  content: string;
  keywords?: string[];
  published?: boolean;
  date?: string;
  readTime?: string;
  excerpt?: string;
  Canonical?: string;
  [key: string]: unknown;
};

const sanitizeKeyword = (keyword?: string) => keyword?.trim().replace(/\s+/g, ' ');

export async function POST(req: Request) {
  try {
    const payload = await req.json().catch(() => null);
    const slug = typeof payload?.slug === 'string' ? payload.slug.trim() : '';
    if (!slug) {
      return NextResponse.json({ error: 'Missing blog post slug.' }, { status: 400 });
    }

    const keywordInput = sanitizeKeyword(
      typeof payload?.keyword === 'string' ? payload.keyword : undefined
    );

    const fileBuffer = await readFile(BLOG_POSTS_PATH, 'utf-8');
    const posts: BlogPostRecord[] = JSON.parse(fileBuffer);

    const postIndex = posts.findIndex((post) => post.slug === slug);
    if (postIndex === -1) {
      return NextResponse.json({ error: 'Blog post not found.' }, { status: 404 });
    }

    const targetPost = posts[postIndex];
    const existingKeywords = Array.isArray(targetPost.keywords) ? [...targetPost.keywords] : [];

    if (keywordInput) {
      const duplicate = existingKeywords.some(
        (keyword) => keyword.toLowerCase() === keywordInput.toLowerCase()
      );
      if (!duplicate) {
        existingKeywords.unshift(keywordInput);
      }
    }

    const updatedPost: BlogPostRecord = {
      ...targetPost,
      keywords: existingKeywords,
    };

    posts[postIndex] = updatedPost;
    await writeFile(BLOG_POSTS_PATH, JSON.stringify(posts, null, 2), 'utf-8');

    const metrics = calculateSeoMetrics({
      id: updatedPost.id,
      title: updatedPost.title ?? '',
      slug: updatedPost.slug ?? slug,
      content: updatedPost.content ?? '',
      excerpt: updatedPost.excerpt,
      keywords: updatedPost.keywords,
      image: updatedPost.image,
      date: updatedPost.date ?? new Date().toISOString(),
      Canonical: updatedPost.Canonical,
    });

    return NextResponse.json({ success: true, post: updatedPost, metrics });
  } catch (error) {
    console.error('Failed to apply SEO updates', error);
    return NextResponse.json({ error: 'Failed to apply SEO updates.' }, { status: 500 });
  }
}
