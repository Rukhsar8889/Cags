// The conflicting 'Product' is removed from the import
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ClientAccessories from './clientAccessories';
import { allProducts } from './products';
export const dynamic = 'force-static';


// --- START OF FIX ---
// 1. Define a clear, reusable type for the page's props.
type PageProps = {
  params: Promise<{ id: string }>;
};
// --- END OF FIX ---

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

// 2. Use the new PageProps type here for consistency.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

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

// 3. Use the new PageProps type on the main page component. This is the most critical part of the fix.
export default async function AccessoriesDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <ClientAccessories params={params} />
  );
}
