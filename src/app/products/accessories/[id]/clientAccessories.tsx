<<<<<<< HEAD
// The conflicting 'Product' is removed from the import.
import { allProducts } from './products'; 
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from "@/app/products/products.module.css";
import Footer from "@/app/components/Footer";

// --- START OF FIX ---
// 1. Define a clear, reusable type for the page's props.
type PageProps = {
  params: Promise<{ id: string }>;
};
// --- END OF FIX ---

export async function generateStaticParams() {
  return allProducts
    .filter((product) => product.category === 'accessories')
    .map((product) => ({
      id: product.id.toString(),
    }));
}

// Your local Product type definition.
type Product = {
  id: number;
  category: string;
  brand: string;
  tip: string;
  name: string;
  imageUrl: string;
  description: string;
  naturalGum?: string;
  specifications: {
      imageUrl: string; label: string; value: string }[];
      certifications: { name: string; imageUrl: string }[];
};

function getProductById(id: string): Product | undefined {
  return allProducts.find(
    (product) => product.category === 'accessories' && product.id.toString() === id
  );
}

// 3. Use the new PageProps type on the main page component. This is the most critical part of the fix.
export default async function AccessoriesDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className={styles.pageSection} >
        <div className={styles.container}>
            {/*Breadcrumb*/} 
            <div className={styles.pageTitleCont}>
              <div className={`${styles.container} ${styles.relative} ${styles.alignLeft}`}>
                <div className={styles.breadcrumbs}>
                  <Link href="../../">HOME</Link>
                  <span className={styles.divider}>/</span>
                  <Link href="../" className={styles.productsLink}>PRODUCTS</Link>
                  <span className={styles.divider}>/</span>
                  <span className={styles.currentProductName}>{product.name}</span>
                </div>
              </div>
            </div>
            <div className={styles.singleproductContainer}>
              <div className={styles.singleproductLeftContainer}>
                <Image src={product.imageUrl} alt={product.name} width={500} height={500} className="object-contain" />
              </div>
              <div className={styles.rightcontainer} >
                <div className={styles.singleProductTextContainer}>
                  <h3 className={styles.SingleproductName}>{product.name}</h3>
                </div>
                <div className={styles.branding}>
                  <div className={styles.brandName}>
                    <h6 className={styles.brand}> Brand:</h6>
                    <p className={styles.itemprice}>{product.brand}</p>
                  </div>
                  <div className={styles.tip}>
                    <p className={styles.rightsidedtip}>{product.tip}</p>
                  </div>
                </div>
                <div>
                  <p className={styles.description}>{product.description}</p>
                </div>
                {product.specifications && product.specifications.length > 0 && (
                  <div>
                    <dl className={styles.specification}>
                      {product.specifications.map((spec) => (
                        <div key={spec.label} className={styles.card}>
                          <Image src={spec.imageUrl} alt={spec.label} width={40} height={40}/>
                          <dt className={styles.labelname}>{spec.label}</dt>
                          <dd className={styles.value}>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                {product.certifications && product.certifications.length > 0 && (
                  <div className={styles.certification}>
                    <div className="flex items-center gap-4">
                      {product.certifications.map((cert) => (
                        <div key={cert.name} className="text-center">
                          <div className=" rounded-full shadow-smw-20 h-20 flex items-center justify-center">
                            <Image src={cert.imageUrl} alt={cert.name} width={85} height={85} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
        </div>
        <Footer />
    </section>
  );
=======
// The conflicting 'Product' is removed from the import.
import { allProducts } from './products'; 
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from "@/app/products/products.module.css";
import Footer from "@/app/components/Footer";

// --- START OF FIX ---
// 1. Define a clear, reusable type for the page's props.
type PageProps = {
  params: Promise<{ id: string }>;
};
// --- END OF FIX ---

export async function generateStaticParams() {
  return allProducts
    .filter((product) => product.category === 'accessories')
    .map((product) => ({
      id: product.id.toString(),
    }));
}

// Your local Product type definition.
type Product = {
  id: number;
  category: string;
  brand: string;
  tip: string;
  name: string;
  imageUrl: string;
  description: string;
  naturalGum?: string;
  specifications: {
      imageUrl: string; label: string; value: string }[];
      certifications: { name: string; imageUrl: string }[];
};

function getProductById(id: string): Product | undefined {
  return allProducts.find(
    (product) => product.category === 'accessories' && product.id.toString() === id
  );
}

// 3. Use the new PageProps type on the main page component. This is the most critical part of the fix.
export default async function AccessoriesDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className={styles.pageSection} >
        <div className={styles.container}>
            {/*Breadcrumb*/} 
            <div className={styles.pageTitleCont}>
              <div className={`${styles.container} ${styles.relative} ${styles.alignLeft}`}>
                <div className={styles.breadcrumbs}>
                  <Link href="../../">HOME</Link>
                  <span className={styles.divider}>/</span>
                  <Link href="../" className={styles.productsLink}>PRODUCTS</Link>
                  <span className={styles.divider}>/</span>
                  <span className={styles.currentProductName}>{product.name}</span>
                </div>
              </div>
            </div>
            <div className={styles.singleproductContainer}>
              <div className={styles.singleproductLeftContainer}>
                <Image src={product.imageUrl} alt={product.name} width={500} height={500} className="object-contain" />
              </div>
              <div className={styles.rightcontainer} >
                <div className={styles.singleProductTextContainer}>
                  <h3 className={styles.SingleproductName}>{product.name}</h3>
                </div>
                <div className={styles.branding}>
                  <div className={styles.brandName}>
                    <h6 className={styles.brand}> Brand:</h6>
                    <p className={styles.itemprice}>{product.brand}</p>
                  </div>
                  <div className={styles.tip}>
                    <p className={styles.rightsidedtip}>{product.tip}</p>
                  </div>
                </div>
                <div>
                  <p className={styles.description}>{product.description}</p>
                </div>
                {product.specifications && product.specifications.length > 0 && (
                  <div>
                    <dl className={styles.specification}>
                      {product.specifications.map((spec) => (
                        <div key={spec.label} className={styles.card}>
                          <Image src={spec.imageUrl} alt={spec.label} width={40} height={40}/>
                          <dt className={styles.labelname}>{spec.label}</dt>
                          <dd className={styles.value}>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                {product.certifications && product.certifications.length > 0 && (
                  <div className={styles.certification}>
                    <div className="flex items-center gap-4">
                      {product.certifications.map((cert) => (
                        <div key={cert.name} className="text-center">
                          <div className=" rounded-full shadow-smw-20 h-20 flex items-center justify-center">
                            <Image src={cert.imageUrl} alt={cert.name} width={85} height={85} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
        </div>
        <Footer />
    </section>
  );
>>>>>>> 0d26cc88aaed7f40e1bd51399a210102eb51e423
}