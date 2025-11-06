import Link from 'next/link';
import Image from 'next/image';
import styles from './blogs.module.css';
import Footer from '../components/Footer';
import posts from '@/app/blogs/[slug]/data/blogPosts.json';

// Define the type for the blog post data, resolving the 'excerpt' and 'readTime' errors
type Post = {
  id: string;
  slug: string;
  title: string;
  image: string;
  category: string;
  content: string;
  excerpt: string; // Added to resolve TypeScript error 2339
  keywords: string[];
  published: boolean;
  date: string;
  readTime: string; // Added to resolve TypeScript error 2339
};

// Function to fetch and process blog posts
// Explicitly define return type as Promise<Post[]>
async function getBlogPosts(): Promise<Post[]> {
  // Use 'Post[]' type assertion for safety
  const allPosts = posts as Post[];

  // 1. Filter only published posts
  const publishedPosts = allPosts.filter(post => post.published);

  // 2. Sort posts by date, newest first
  publishedPosts.sort((a, b) => {
    // Convert date strings to timestamps for comparison
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA; // Newest first
  });
  
  return publishedPosts;
}


export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div>
    <main className={styles.main}>
      <div className={styles.blogcontainer}>
        <header className={styles.blogheader}>
          <h1 className={styles.title}>Blog</h1>
          <p className={styles.subtitle}>
            Latest articles and tutorials on web development
          </p>
        </header>

        <div className={styles.grid}>
          {posts.map((post) => (
            <article key={post.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
