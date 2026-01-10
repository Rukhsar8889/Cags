import { NextResponse } from 'next/server';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';

const BLOG_POSTS_PATH = path.join(
  process.cwd(),
  'src',
  'app',
  'blogs',
  '[slug]',
  'data',
  'blogPosts.json'
);

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const fileBuffer = await readFile(BLOG_POSTS_PATH, 'utf-8');
    const posts = JSON.parse(fileBuffer);

    return NextResponse.json(posts, {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    });
  } catch (error) {
    console.error('Failed to load blog posts', error);
    return NextResponse.json({ error: 'Unable to load blog posts.' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const payload = await req.json().catch(() => null);
    const slug = typeof payload?.slug === 'string' ? payload.slug.trim() : '';
    const updates = payload?.updates;

    if (!slug) {
      return NextResponse.json({ error: 'Missing blog post slug.' }, { status: 400 });
    }

    if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
      return NextResponse.json({ error: 'Invalid update payload.' }, { status: 400 });
    }

    const fileBuffer = await readFile(BLOG_POSTS_PATH, 'utf-8');
    const posts: Record<string, unknown>[] = JSON.parse(fileBuffer);
    const targetIndex = posts.findIndex((post) => post.slug === slug);

    if (targetIndex === -1) {
      return NextResponse.json({ error: 'Blog post not found.' }, { status: 404 });
    }

    const targetPost = posts[targetIndex];

    const sanitizedUpdates = { ...updates };

    if ('keywords' in sanitizedUpdates) {
      const keywordsInput = sanitizedUpdates.keywords;
      if (
        Array.isArray(keywordsInput) &&
        keywordsInput.every((kw) => typeof kw === 'string')
      ) {
        sanitizedUpdates.keywords = keywordsInput;
      } else {
        delete sanitizedUpdates.keywords;
      }
    }

    if ('published' in sanitizedUpdates) {
      sanitizedUpdates.published = Boolean(sanitizedUpdates.published);
    }

    if ('date' in sanitizedUpdates && typeof sanitizedUpdates.date !== 'string') {
      delete sanitizedUpdates.date;
    }

    const updatedPost = { ...targetPost, ...sanitizedUpdates };
    posts[targetIndex] = updatedPost;

    await writeFile(BLOG_POSTS_PATH, JSON.stringify(posts, null, 2), 'utf-8');

    return NextResponse.json({ success: true, post: updatedPost });
  } catch (error) {
    console.error('Failed to update blog post', error);
    return NextResponse.json({ error: 'Unable to update blog post.' }, { status: 500 });
  }
}
