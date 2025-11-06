import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import styles from '../blogs.module.css';
import postsIndex from './data/blogPosts.json'; 
import Footer from '@/app/components/Footer';

// --- TYPES ---

type ContentBlock = {
  type: 'paragraph' | 'heading';
  level?: 2 | 3 | 4 | 5 | 6;
  text: string;
};

type PostMetadata = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  content: string; // Short preview string
  keywords: string[];
  published: boolean;
  date: string;
  contentFile: string; 
};

type FullPost = PostMetadata & {
  fullContent: ContentBlock[]; // The full content array
};

// --- ASYNC FUNCTION TO FETCH ALL DATA ---
async function getPostData(slug: string): Promise<FullPost | undefined> {
  // 1. Find the post metadata from the main index file
  const postMetadata = (postsIndex as PostMetadata[]).find(
    (post) => post.slug === slug && post.published
  );

  if (!postMetadata) {
    return undefined;
  }

  // 2. Get the filename for the detailed content
  const contentFileName = postMetadata.contentFile;
  
  try {
    // 3. Dynamically import the specific JSON file
    const detailedContentModule = await import(`./data/${contentFileName}`);
    
    // 4. The JSON content is the 'default' export
    const detailedContent = detailedContentModule.default as ContentBlock[];

    // 5. Combine the metadata and the full content
    return {
      ...postMetadata, 
      fullContent: detailedContent, 
    };
  } catch (error) {
    console.error(`Could not dynamically import content file: ${contentFileName}`, error);
    return undefined;
  }
}

// --- HELPER FUNCTION TO RENDER BLOCKS ---
function renderBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case 'heading':
      switch (block.level) {
        case 2:
          return <h2 key={index} className={styles.singlepostSecondHeading}>{block.text}</h2>;
        case 3:
          return <h3 key={index} className={styles.singlepostThirdHeading}>{block.text}</h3>;
        case 4:
          return <h4 key={index} className={styles.singlepostFourthHeading}>{block.text}</h4>;
        case 5:
          return <h5 key={index} className={styles.singlepostFifthHeading}>{block.text}</h5>;
        case 6:
          return <h6 key={index} className={styles.singlepostSixthHeading}>{block.text}</h6>;
        default:
          return <h2 key={index} className={styles.singlepostSecondHeading}>{block.text}</h2>;
      }
    case 'paragraph':
    default:
     return (
    <p 
      key={index} 
      className={styles.singlepostParagraph} 
      style={{ whiteSpace: 'pre-line' }}
      dangerouslySetInnerHTML={{ __html: block.text }}
    />
  );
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
        <header className={styles.singlepostHeader}>
          <img src={post.image} alt={post.title} className={styles.singlepostImage} />
          <h1 className={styles.singlepostTitle}>{post.title}</h1>
          <p className={styles.postDate}>
            <em>Published on {new Date(post.date).toLocaleDateString()}</em>
          </p>
        </header>

        <article className={styles.singlepostContent}>
          {post.fullContent && post.fullContent.map((block, index) => renderBlock(block, index))}
        </article>
        
        <footer className={styles.singlepostFooter}>
          <strong>Keywords:</strong>
          <div className={styles.keywords}>
            {post.keywords.map((keyword, index) => (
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