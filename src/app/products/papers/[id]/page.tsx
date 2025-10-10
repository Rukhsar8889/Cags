import { allProducts } from './products'; 
// import { allProducts, Product } from "@/app/products/data/products";
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
// import styles from '../../products.module.css';
import { FaChevronRight } from 'react-icons/fa';
// import styles from './product.module.css';
import styles from "@/app/products/products.module.css";
import Footer from "@/app/components/Footer";
import { Metadata } from 'next';

export async function generateStaticParams() {
  return allProducts
    .filter((product) => product.category === 'papers')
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

// This function now works correctly with the new flat data structure
function getProductById(id: string): Product | undefined {

  const product = allProducts.find(
    (product) => product.category === 'papers' && product.id.toString() === id
  );

  if (!product) return undefined;

  // 🔹 Fix: filter out undefined certifications to match Product type
  return {
    ...product,
    certifications: product.certifications?.filter(
      (cert): cert is { name: string; imageUrl: string } => cert !== undefined
    ) ?? [],
  };
}

// Dynamic Metadata Function
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  // Fetch product data based on the id from the URL
  const product = getProductById(params.id);

  // Handle case where product is not found
  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }

  // Construct the full URL for the current product page
  const pageUrl = `https://cagsgrp.com/products/papers/${product.id}`;

  return {
    publisher: "CAGS",
    title: `${product.name} | Premium Rolling Papers`,
    description: `Shop high-quality ${product.name} rolling papers from top brand ${product.brand}`,
    
    // Combine base keywords with product-specific keywords
    keywords: ['Rolling papers', 'king size papers', 'unbleached papers', product.name, product.brand],
    
    // Dynamic Canonical Tag for SEO
    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: `${product.name} | Cagsgrp`,
      description: `Explore our ${product.name} rolling papers in various sizes and materials for the perfect smoke.`,
      url: pageUrl,
      siteName: 'Cagsgrp',
      images: [
        {
          url: product.imageUrl, // Use the dynamic product image
          width: 1200,
          height: 630,
          alt: `An image of ${product.name} rolling papers`,
        },
      ],
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Premium Rolling Papers | Cagsgrp`,
      description: `Find the best ${product.name} rolling papers from ${product.brand}. All sizes available.`,
      images: [product.imageUrl], // Use the dynamic product image
    },
  };
}


export default function PaperDetailPage({ params }: { params: { id: string } }) {
  
  // Correctly get the id from params
  const id = params.id;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className={styles.pageSection}
    >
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
                    <div className={styles.branding}>
                        <div className={styles.brandName}>
                         <h6 className={styles.brand}> Brand:</h6>
                         <p className={styles.itemprice}>{product.brand}</p>
                        </div>
                            <div  className={styles.tip}>
                            <p className={styles.rightsidedtip}>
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
                                         <Image src={spec.imageUrl}
                                              alt=''
                                            //  {cert.name}
                                               width={160   } 
                                               height={160  }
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
                            {/* <h2 className="text-lg font-semibold text-gray-800 mb-3">Certifications</h2> */}
                            <div className="flex items-center gap-4">
                                {product.certifications.map((cert) => (
                                    <div key={cert.name} className="text-center">
                                        <div className=" rounded-full shadow-smw-20 h-20 flex items-center justify-center">
                                            <Image src={cert.imageUrl}
                                              alt=''
                                            //  {cert.name}
                                               width={85} height={85} />
                                        </div>
                                        {/* <p className="text-xs text-gray-600 mt-2 font-medium">{cert.name}</p> */}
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
}