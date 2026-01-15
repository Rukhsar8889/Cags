import Link from 'next/link';
import Image from 'next/image';
import styles from './blogs.module.css';
import Footer from '../components/Footer';
import posts from '@/app/blogs/[slug]/data/blogPosts.json';

// This type represents the raw structure of objects from blogPosts.json
type PostFromJson = {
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
  Canonical: string;
};

// This type represents the post object as used by the BlogPage component,
// including derived properties like excerpt and readTime.
type Post = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  content: string;
  excerpt: string;
  keywords: string[];
  published: boolean;
  date: string;
  readTime: string;
};

// Function to fetch and process blog posts
async function getBlogPosts(): Promise<Post[]> {
  const allPosts = posts as PostFromJson[];

  // 1. Filter for published posts and map to the 'Post' type, creating derived fields
  const processedPosts = allPosts
    .filter(post => post.published)
    .map((post): Post => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      image: post.image,
      category: post.category,
      content: post.content,
      keywords: post.keywords,
      published: post.published,
      date: post.date,
      excerpt: post.content.substring(0, 120) + '...',
      readTime: `${Math.ceil(post.content.split(' ').length / 200)} min read`,
    }));

  // 2. Sort the processed posts by date, newest first
  processedPosts.sort((a, b) => {
    // Convert date strings to timestamps for comparison
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA; // Newest first
  });

  return processedPosts;
}


export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div>
    <main className={styles.main}>
      <div className={styles.blogcontainer}>
        {/* <header className={styles.blogheader}>
          <h1 className={styles.title}>Blog</h1>
          <p className={styles.subtitle}>
            Articles about Shisha Tobacco, Rolling Papers, cigarette Tubes, and their Accessories.
          </p>
        </header> */}

        <div className={styles.grid}>
          {posts.map((post) => (
            <article key={post.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={post.id === '1'} // Prioritize loading the first post's image
                />
              </div>
              <div className={styles.cardContent}>
                <div className={styles.textContent}>
                  <p className={styles.category}>{post.category}</p>
                  <Link href={`/blogs/${post.slug}`} className={styles.link}>
                    <h2 className={styles.postTitle}>{post.title}</h2>
                    <p className={styles.excerpt}>{post.excerpt}</p>
                  </Link>
                </div>
                <div className={styles.meta}>
                  <time dateTime={post.date} className={styles.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  <span className={styles.separator}>·</span>
                  <span className={styles.readTime}>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      
    </main>
    <Footer/>
    </div>
  );
}
