import { allProducts, Product } from './products';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import ClientTobacco from './clientTobacco';
export const dynamic = 'force-static';

export async function generateStaticParams() {
  return allProducts
    .filter((product) => product.category === 'tobacco')
    .map((product) => ({
      id: product.id.toString(),
    }));
} 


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

  return allProducts.find(
    (product) => product.category === 'tobacco' && product.id.toString() === id
  );
}

// Dynamic Metadata for Shisha Tobacco
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The shisha tobacco you are looking for does not exist.",
    };
  }

  const pageUrl = `https://cagsgrp.com/products/tobacco/${product.id}`;

  return {
    publisher: "CAGS",
    title: `${product.name} | Premium Shisha Tobacco`,
    description: `Experience the rich flavor of ${product.name}, a premium shisha tobacco blend from ${product.brand}.`,
    
    keywords: ['shisha tobacco', 'shisha flavors', 'premium tobacco', product.name, product.brand],
    
    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: `${product.name} | Shisha Tobacco | CAGS`,
      description: `Discover ${product.name} by ${product.brand}, a premium shisha tobacco for a perfect hookah session.`,
      url: pageUrl,
      siteName: 'Cagsgrp',
      images: [
        {
          url: product.imageUrl,
          width: 1200,
          height: 630,
          alt: `An image of ${product.name} shisha tobacco`,
        },
      ],
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | Premium Shisha Flavors | CAGS`,
      description: `Find the best shisha tobacco flavors like ${product.name} from ${product.brand}.`,
      images: [product.imageUrl],
    },
  };
}


export default async function TobaccoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  
  const { id } = await params;
  const product = getProductById(id);
  // If the product doesn't exist, call notFound() to render the 404 page.
  // Returning it makes the control flow explicit.
  if (!product) {
    return notFound();
  }

  return (
    <ClientTobacco params={{ id: product.id.toString() }} />
  );
}
