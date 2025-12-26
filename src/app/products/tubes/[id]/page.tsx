import { allProducts, Product } from './products'; 
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ClientTube from './clientTube';
export const dynamic = 'force-static';

export async function generateStaticParams() {
  return allProducts
    .filter((product) => product.category === 'tubes')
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
  specifications: { imageUrl: string; label: string; value: string }[];
  certifications: { name: string; imageUrl: string }[];
};

// This function now works correctly with the new flat data structure
function getProductById(id: string): Product | undefined {
  
const product = allProducts.find(
    (product) => product.category === 'tubes' && product.id.toString() === id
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

// Dynamic Metadata for Cigarette Tubes
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The cigarette tube you are looking for does not exist.",
    };
  }

  const pageUrl = `https://cagsgrp.com/products/tubes/${product.id}`;

  return {
    publisher: "CAGS",
    title: `${product.name} | Premium Cigarette Tubes`,
    description: `Shop high-quality ${product.name} cigarette tubes from top brand ${product.brand}. Perfect for a smooth, consistent smoke.`,
    
    keywords: ['cigarette tubes', 'king size tubes', product.name, product.brand],
    
    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: `${product.name} | Cigarette Tubes | CAGS`,
      description: `Discover premium ${product.name} filter tubes by ${product.brand} for the perfect custom cigarette.`,
      url: pageUrl,
      siteName: 'Cagsgrp',
      images: [
        {
          url: product.imageUrl,
          width: 1200,
          height: 630,
          alt: `An image of ${product.name} cigarette tubes`,
        },
      ],
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Premium Filter Tubes | CAGS`,
      description: `Find the best filter tubes like ${product.name} from ${product.brand}.`,
      images: [product.imageUrl],
    },
  };
}


export default async function tubesDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <ClientTube params={{ id: product.id.toString() }} />
      
  );
}
