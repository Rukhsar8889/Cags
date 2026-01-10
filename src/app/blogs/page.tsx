import styles from './blogs.module.css';
import Footer from '../components/Footer';
import SeoBlogList from '../components/blogs/SeoBlogList';


export default async function BlogPage() {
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

        <SeoBlogList />
      </div>
      
    </main>
    <Footer/>
    </div>
  );
}
