import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import styles from '@/app/blogs/blogs.module.css';
// import postsIndex from '@/app/blogs/[slug]/data/blogPosts.json'; // Removed
import Footer from '@/app/components/Footer';
import { ContentBlock, renderContentBlocksToHtml } from '@/app/components/blogs/contentUtils';
import { BlogListPost } from '@/app/components/blogs/blogUtils'; // Import BlogListPost

// Updated type definition to use BlogListPost
type FullPost = BlogListPost;

// --- ASYNC FUNCTION TO FETCH ALL DATA ---
async function getPostData(slug: string): Promise<FullPost | undefined> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/blogs?slug=${slug}`, { cache: 'no-store' });

    if (!response.ok) {
      if (response.status === 404) {
        return undefined; // Post not found
      }
      throw new Error(`Failed to fetch blog post: ${response.statusText}`);
    }
    const data = await response.json();
    const post = data.post || data;

    // Ensure the content is in the expected ContentBlock[] format
    if (post && Array.isArray(post.content)) {
      return post as FullPost;
    } else if (post && typeof post.content === 'string') {
        // If content is a string (e.g., raw HTML), convert it to a single paragraph ContentBlock
        return {
            ...post,
            content: [{ type: 'paragraph', text: post.content }]
        } as FullPost;
    }
    return undefined; // Invalid content structure
  } catch (error) {
    console.error(`Error fetching blog post ${slug}:`, error);
    return undefined;
  }
}

// --- METADATA AND STATIC PARAMS ---
export async function generateMetadata({ params }: { params: { slug:string } }): Promise<Metadata> {
  const post = await getPostData(params.slug); // Assuming params.slug is the blog post slug
  if (!post) return {};

  // Find the first paragraph for description
  const descriptionBlock = post.content.find(block => block.type === 'paragraph');
  const descriptionText = descriptionBlock?.text || '';

  return {
    title: post.title,
    description: descriptionText.slice(0, 160),
    keywords: post.keywords,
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
  };
}

export async function generateStaticParams() {
  // Fetch all slugs from the API to generate static paths
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/blogs`, { cache: 'no-store' });
    if (!response.ok) {
      console.error('Failed to fetch blog posts for static params');
      return [];
    }
    const posts = await response.json();
    return posts.filter((post: BlogListPost) => post.published).map((post: BlogListPost) => ({ slug: post.slug }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

// --- THE MAIN PAGE COMPONENT ---
export default async function BlogPost({ params }: { params: { slug: string } }) { // Assuming params.slug is the blog post slug
  const post = await getPostData(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <main className={styles.singlepostContainer}>
        <header className={styles.singlepostHeader}>
          {/* Ensure image path exists or use a placeholder if missing */}
          <img src={post.image || '/images/placeholder.jpg'} alt={post.title} className={styles.singlepostImage} />
          <h1 className={styles.singlepostTitle}>{post.title}</h1>
          <p className={styles.postDate}> 
            {/* Using a more consistent date format to avoid potential hydration mismatches */}
            <em>Published on {new Date(post.date).toISOString().split('T')[0]}</em>
          </p>
        </header>

        <article className={styles.singlepostContent}>
          {/* Safe Navigation Check */}
          {post.content && Array.isArray(post.content) ? (
             <div
               dangerouslySetInnerHTML={{ __html: renderContentBlocksToHtml(post.content) }}
               suppressHydrationWarning={true} // Suppress hydration warning for browser extension injected attributes
             />
          ) : (
             <p>Error loading content.</p>
          )}
        </article>
        
        <footer className={styles.singlepostFooter}>
          <strong>Keywords:</strong>
          <div className={styles.keywords}>
            {post.keywords && post.keywords.map((keyword, index) => (
              <span key={index} className={styles.keyword}>
                {keyword}
              </span>
            ))}
          </div>
        </footer>
      </main>
      <Footer />
    </div>
  );
}