import { allProducts, Product } from './products'; 
//  import { allProducts, Product } from "@/app/products/data/products";
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaChevronRight } from 'react-icons/fa';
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

// This function now works correctly with the new flat data structure
function getProductById(id: string): Product | undefined {
//function getProductById({ id }: { id: string; }): Product | undefined {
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
    
    keywords: ['smoking accessories', 'premium accessories', product.name, product.brand],
    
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


export default function PaperDetailPage({ params }: { params: { id: string } }) {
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
                                         <Image src={spec.imageUrl}
                                              alt=''
                                            //  {cert.name}
                                               // width={150   } 
                                               // height={150  }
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
        </div> <Footer />
    </section>
   
  );
}