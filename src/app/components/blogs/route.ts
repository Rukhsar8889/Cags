import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

// In a real app, this data would likely come from a database.
const postsDirectory = path.join(process.cwd(), 'src/app/blogs/[slug]/data');

async function getPostData(slug: string) {
    const indexFilePath = path.join(postsDirectory, 'blogPosts.json');
    
    try {
        const indexFileContent = await fs.readFile(indexFilePath, 'utf-8');
        const postsIndex = JSON.parse(indexFileContent);

        // Find the metadata for the requested post
        const postMetadata = postsIndex.find((p: any) => p.slug === slug);

        if (!postMetadata) {
            return null;
        }

        // If content is already in the index, return it
        if (postMetadata.content && !postMetadata.contentFile) {
            return postMetadata;
        }

        // If content is in a separate file, read and combine it
        if (postMetadata.contentFile) {
            const contentFilePath = path.join(postsDirectory, postMetadata.contentFile);
            const contentFileContent = await fs.readFile(contentFilePath, 'utf-8');
            const fullContent = JSON.parse(contentFileContent);

            // The detailed content might be nested under a "content" key
            const contentData = Array.isArray(fullContent.content) ? fullContent.content : fullContent;

            return { ...postMetadata, content: contentData };
        }

        return postMetadata;
    } catch (error) {
        console.error(`Error fetching post data for slug "${slug}":`, error);
        return null;
    }
}

export async function GET(request: Request, { params }: { params: { slug: string } }) {
  const post = await getPostData(params.slug);

  if (!post) {
    return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  }

  return NextResponse.json(post);
}
