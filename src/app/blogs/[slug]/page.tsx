import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import styles from '../blogs.module.css';
import postsIndex from './data/blogPosts.json';
import Footer from '@/app/components/Footer';
import { ContentBlock, renderContentBlocksToHtml } from '@/app/components/blogs/contentUtils';
import '@fortawesome/fontawesome-free/css/all.css';

type PostMetadata = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  content: string;
  keywords: string[];
  published: boolean;
  date: string;
  contentFile: string;
};

type FullPost = PostMetadata & {
  fullContent: ContentBlock[]; 
};

// --- ASYNC FUNCTION TO FETCH ALL DATA ---
async function getPostData(slug: string): Promise<FullPost | undefined> {
  const postMetadata = (postsIndex as PostMetadata[]).find(
    (post) => post.slug === slug && post.published
  );

  if (!postMetadata) {
    return undefined;
  }

  const contentFileName = postMetadata.contentFile;

  try {
    const detailedContentModule = await import(`./data/${contentFileName}`);
    const rawData = detailedContentModule.default;

    let contentArray: ContentBlock[] = [];

    // --- FIX: HANDLE BOTH DATA FORMATS ---
    if (Array.isArray(rawData)) {
      // Scenario A: Old format (Root is Array)
      contentArray = rawData as ContentBlock[];
    } else if (rawData.content && Array.isArray(rawData.content)) {
      // Scenario B: New format (Root is Object with .content Array)
      contentArray = rawData.content as ContentBlock[];
    } else {
      console.error(`Invalid content structure in ${contentFileName}`);
      contentArray = [];
    }

    return {
      ...postMetadata,
      fullContent: contentArray, 
    };
  } catch (error) {
    console.error(`Could not dynamically import content file: ${contentFileName}`, error);
    return undefined;
  }
}

// --- METADATA AND STATIC PARAMS ---
export async function generateMetadata({ params }: { params: { slug:string } }): Promise<Metadata> {
  const post = await getPostData(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.content.slice(0, 160), 
    keywords: post.keywords,
    openGraph: {
      title: post.title,
      description: post.content.slice(0, 160),
    },
  };
}

export async function generateStaticParams() {
  return (postsIndex as PostMetadata[])
    .filter((post) => post.published)
    .map((post) => ({ slug: post.slug }));
}

// --- THE MAIN PAGE COMPONENT ---
export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPostData(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <main className={styles.singlepostContainer}>
            <div className='flex items-center gap-4 mb-4 p-0'>
            <a href="/blogs" className='p-2' aria-label="Back to blogs page">
              <i className="fas fa-arrow-left" />
            </a>
            <div className="flex items-center gap-2 text-sm">
              <a href="/" className="text-black hover:underline">Home</a>
              <span className="text-gray-500">/</span>
              <a href="/blogs" className="text-black hover:underline">Blogs</a>
              <span className="text-gray-500">/</span>
              <span className="font-semibold text-gray-800">{post.title}</span>
            </div>
        </div>
        <header className={styles.singlepostHeader}>
          {/* Ensure image path exists or use a placeholder if missing */}
          <img src={post.image || '/images/placeholder.jpg'} alt={post.title} className={styles.singlepostImage} />
          <h1 className={styles.singlepostTitle}>{post.title}</h1>
          <p className={styles.postDate}>
            <em>Published on {new Date(post.date).toLocaleDateString()}</em>
          </p>
        </header>

        <article className={styles.singlepostContent}>
          {/* Safe Navigation Check */}
          {post.fullContent && Array.isArray(post.fullContent) ? (
             <div dangerouslySetInnerHTML={{ __html: renderContentBlocksToHtml(post.fullContent) }} />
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