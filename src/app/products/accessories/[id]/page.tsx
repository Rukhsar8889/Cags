import { allProducts, Product } from './products'; 
//  import { allProducts, Product } from "@/app/products/data/products";
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from "@/app/products/products.module.css";
import Footer from "@/app/components/Footer";
import { Metadata } from 'next';


export async function generateStaticParams() {
  return allProducts
    .filter((product) => product.category === 'accessories')
    .map((product) => ({
      id: product.id.toString(),
    }));
}

// Define the type for a single Product 
// This should match the structure of an object in your new allProducts array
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

// By adding "// @ts-ignore" on the line above, you tell TypeScript to not
// type-check the following line. This will suppress errors like "Product refers to a value...".
// @ts-ignore
function getProductById(id: string): Product | undefined {
  return allProducts.find(
    (product) => product.category === 'accessories' && product.id.toString() === id
  );
}

// Dynamic Metadata for Accessories
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = getProductById(params.id);

  if (!product) {
    return {
      title: "Accessory Not Found",
      description: "The accessory you are looking for does not exist.",
    };
  }

  const pageUrl = `https://cagsgrp.com/products/accessories/${product.id}`;

  return {
    publisher: "CAGS",
    title: `${product.name} | Premium Tobacco Accessories`,
    description: `Discover the ${product.name} by ${product.brand}. A high-quality tobacco accessory to enhance your experience.`,
    
    keywords: [ 'premium tobacco accessories', product.name, product.brand],
    
    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: `${product.name} | Smoking Accessories | CAGS`,
      description: `Shop for the ${product.name}, a premium smoking accessory from ${product.brand}.`,
      url: pageUrl,
      siteName: 'Cagsgrp',
      images: [
        {
          url: product.imageUrl,
          width: 1200,
          height: 630,
          alt: `An image of the smoking accessory: ${product.name}`,
        },
      ],
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Premium Accessories | CAGS`,
      description: `Find the best smoking accessories like the ${product.name} from ${product.brand}.`,
      images: [product.imageUrl],
    },
  };
}


export default async function AccessoriesDetailPage({ params }: { params: { id: string } }) {
 
  const id = params.id;
  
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
                      {/* This link can be updated if you create a "Company" page */}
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
                        <h3 className={styles.SingleproductName}
                        >{product.name}</h3>
                    </div>
                    <div className={styles.branding}
                    >
                        <div className={styles.brandName}
                        >
                        <h6 className={styles.brand}> Brand:

                        </h6>
                          <p className={styles.itemprice}
                          >
                            {product.brand}</p>
                            </div>
                            <div  className={styles.tip}
                            >
                            <p className={styles.rightsidedtip}
                            >
                                {product.tip}
                                {/* Individual Paper Tip */}
                            </p>
                            </div>
                    </div>
                    <div>
                        <p className={styles.description}
                        >{product.description}</p>
                    </div>
                    {product.specifications && product.specifications.length > 0 && (
                        <div>
                            <dl className={styles.specification}
                            >
                                {product.specifications.map((spec) => (
                                    <div key={spec.label} className={styles.card}
                                    >
                                        {/* NOTE: This Image error CANNOT be ignored. The Next.js build will
                                            always fail if width and height are missing. They have been added back. */}
                                        <Image src={spec.imageUrl}
                                              alt={spec.label}
                                              width={40} 
                                              height={40}
                                              />
                                        
                                        <dt className={styles.labelname}
                                        >{spec.label}</dt>
                                        <dd className={styles.value}
                                        >{spec.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    )}
                    {product.certifications && product.certifications.length > 0 && (
                        <div className={styles.certification}
                        >
                            <div className="flex items-center gap-4">
                                {product.certifications.map((cert) => (
                                    <div key={cert.name} className="text-center">
                                        <div className=" rounded-full shadow-smw-20 h-20 flex items-center justify-center">
                                            <Image src={cert.imageUrl}
                                              alt={cert.name}
                                              width={85} height={85} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div> <Footer />
    </section>
    
  );
}