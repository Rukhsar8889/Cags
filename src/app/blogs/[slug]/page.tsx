import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import styles from '../blogs.module.css';
import postsIndex from './data/blogPosts.json'; 
import Footer from '@/app/components/Footer';

// --- TYPES ---

type ParagraphBlock = {
  type: 'paragraph';
  text: string;
};

type HeadingBlock = {
  type: 'heading';
  level: 2 | 3 | 4 | 5 | 6;
  text: string;
};

type ImageBlock = {
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
};

type VideoBlock = {
  type: 'video';
  src: string;
  caption?: string;
};

// Added ListBlock based on your new JSON format
type ListBlock = {
  type: 'list';
  items: string[];
};

type ContentBlock = ParagraphBlock | HeadingBlock | ImageBlock | VideoBlock | ListBlock;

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

// --- HELPER FUNCTION TO RENDER BLOCKS ---
function renderBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case 'heading':
      switch (block.level) {
        case 2: return <h2 key={index} className={styles.singlepostSecondHeading}>{block.text}</h2>;
        case 3: return <h3 key={index} className={styles.singlepostThirdHeading}>{block.text}</h3>;
        case 4: return <h4 key={index} className={styles.singlepostFourthHeading}>{block.text}</h4>;
        case 5: return <h5 key={index} className={styles.singlepostFifthHeading}>{block.text}</h5>;
        case 6: return <h6 key={index} className={styles.singlepostSixthHeading}>{block.text}</h6>;
        default: return <h2 key={index} className={styles.singlepostSecondHeading}>{block.text}</h2>;
      }
    
    case 'image':
      return (
        <figure key={index} className={styles.singlepostFigure}>
          <img src={block.src} alt={block.alt} className={styles.singlepostMedia} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );

    case 'video':
      return (
        <figure key={index} className={styles.singlepostFigure}>
          <video controls src={block.src} className={styles.singlepostMedia} />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );

    // --- NEW: Handle Lists (found in your new JSONs) ---
    case 'list':
      return (
        <ul key={index} className={styles.singlepostList}>
          {block.items.map((item, i) => (
             <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      );

    case 'paragraph':
    default:
      // Safety check: ensure block.text exists before rendering
      if (!('text' in block)) return null;
      
      return (
        <p 
          key={index} 
          className={styles.singlepostParagraph} 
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
             post.fullContent.map((block, index) => renderBlock(block, index))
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