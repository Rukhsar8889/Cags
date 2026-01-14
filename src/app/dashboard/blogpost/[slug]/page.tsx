import { notFound } from 'next/navigation';
import React from 'react'; // Import React to ensure JSX types are available
import type { Metadata } from 'next';
import { ContentBlock } from '@/app/components/blogs/contentUtils'; // Import ContentBlock
import { BlogListPost } from '@/app/components/blogs/blogUtils'; // Import BlogListPost

// Define the structure of a blog post, matching your template in uploads.tsx
type BlogPostData = BlogListPost;

// Function to get post data
async function getPostData(slug: string): Promise<BlogPostData | null> {
  try {
    // Use NEXT_PUBLIC_BASE_URL for client-side and server-side consistency
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'; // Fallback for local development
    const response = await fetch(`${baseUrl}/api/blogs?slug=${slug}`, { cache: 'no-store' });

    if (!response.ok) {
      // If the API returns 404, it means the post was not found
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to fetch blog post: ${response.statusText}`);
    }
    const data = await response.json();
    // The API might return an object with a 'post' key, or the post directly
    const post = data.post || data;

    // Ensure the content is in the expected ContentBlock[] format
    if (post && Array.isArray(post.content)) {
      return post as BlogPostData;
    } else if (post && typeof post.content === 'string') {
        // If content is a string (e.g., raw HTML), convert it to a single paragraph ContentBlock
        return {
            ...post,
            content: [{ type: 'paragraph', text: post.content }]
        } as BlogPostData;
    }
    return null; // Invalid content structure
  } catch (error) {
    console.error(`Error fetching blog post ${slug}:`, error);
    // If the file is not found, or parsing fails, return null
    return null;
  }
}

// --- METADATA AND STATIC PARAMS ---
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostData(params.slug);
  if (!post) {
    return {}; // Return empty metadata if post not found
  }
  
  // Find the first paragraph for description
  const descriptionBlock = post.content.find(block => block.type === 'paragraph');
  const descriptionText = descriptionBlock?.text || '';

  return {
    title: post.title,
    description: descriptionText.slice(0, 160), // Use the first paragraph as description
    keywords: post.keywords.join(', '),
    openGraph: {
      title: post.title,
      description: descriptionText.slice(0, 160),
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
    // Add other metadata as needed
  };
}

// --- THE MAIN PAGE COMPONENT ---
export default async function BlogPost({ params }: { params: { slug: string } }) { // This is the dashboard page, not the public one
  const post = await getPostData(params.slug);

  if (!post) {
    notFound(); // Next.js utility to render a 404 page
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <img src={post.image} alt={post.title} className="w-full h-64 object-cover mb-4 rounded-lg" />
      <p className="text-gray-600 text-sm mb-2">Category: {post.category}</p>
      <p className="text-gray-600 text-sm mb-4">Published: {new Date(post.date).toISOString().split('T')[0]}</p>
      {/* Render content blocks - you'll need a component to interpret `ContentBlock[]` */}
      <div className="prose max-w-none">
        {post.content.map((block, index) => {
          if (block.type === 'paragraph') {
            return <p key={index}>{block.text}</p>;
          }
          if (block.type === 'heading' && block.level) {
            const headingTag = `h${block.level}` as keyof HTMLElementTagNameMap;
            return React.createElement(headingTag, { key: index }, block.text);
          }
          if (block.type === 'list' && block.items) {
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}