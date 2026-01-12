import { NextResponse } from 'next/server';
import { Pool } from 'pg';

// Global variable to reuse pg Pool
declare global {
  var prismaPool: Pool | undefined;
}

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not defined. Set it in your environment.');
}

const pool = globalThis.prismaPool ?? new Pool({ connectionString });
globalThis.prismaPool = pool;

export async function POST(request: Request) {
  try {
    let data;
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith('.json')) {
      return NextResponse.json({ error: 'Only JSON files allowed' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const fileContent = Buffer.from(arrayBuffer).toString('utf-8');

    try {
      data = JSON.parse(fileContent);
    } catch (e) {
      return NextResponse.json({ error: 'Invalid JSON content' }, { status: 400 });
    }

    const slug = file.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-\.]/g, '').replace('.json', '');
    let title = 'Untitled Post';
    let description = 'No description available.';
    let category = 'General';
    let keywords: string[] = [];

    const extractDescription = (content: any[]) => {
      const paragraph = content.find(item => item.type === 'paragraph');
      return paragraph && paragraph.text ? paragraph.text.split(/\s+/).slice(0, 30).join(' ') + '...' : '';
    };

    if (Array.isArray(data)) {
      const heading = data.find(item => item.type === 'heading' && item.level === 1);
      if (heading?.text) {
        title = heading.text;
      }
      const desc = extractDescription(data);
      if (desc) {
        description = desc;
      }
    } else if (data.meta) {
      title = data.meta.title || title;
      category = data.meta.category || 'General';
      keywords = data.meta.keywords || [];
      if (data.meta.description) {
        description = data.meta.description;
      } else if (Array.isArray(data.content)) {
        const desc = extractDescription(data.content);
        if (desc) {
          description = desc;
        }
      }
    } else {
      title = data.title || title;
      category = data.category || category;
      if (data.description) {
        description = data.description;
      } else if (typeof data.content === 'string') {
        description = data.content.substring(0, 150) + '...';
      }
    }

    const canonical = `https://www.cagsgrp.com/blogs/${slug}`;
    const published = true;
    const image = `/images/${slug}.jpg`;
    const now = new Date();

    const query = `
      INSERT INTO "BlogPost" (
        slug, title, image, category, description, "contentJson", keywords, published, canonical, "createdAt", "updatedAt"
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11
      )
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        image = EXCLUDED.image,
        category = EXCLUDED.category,
        description = EXCLUDED.description,
        "contentJson" = EXCLUDED."contentJson",
        keywords = EXCLUDED.keywords,
        published = EXCLUDED.published,
        "updatedAt" = NOW(),
        canonical = EXCLUDED.canonical
      RETURNING id, slug;
    `;

    const values = [slug, title, image, category, description, data, keywords, published, canonical, now, now];

    const result = await pool.query(query, values);
    const blogPost = result.rows[0];

    return NextResponse.json({ success: true, slug: blogPost.slug, id: blogPost.id, msg: 'Blog post saved to database successfully' });
  } catch (error: any) {
    console.error('Database Upload Error:', error);
    return NextResponse.json({ error: 'Server error', details: error.message }, { status: 500 });
  }
}