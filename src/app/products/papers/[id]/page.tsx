// app/products/papers/[id]/page.tsx

import { allProducts } from './products'; // NOTE: Path assumed for clarity
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ClientPapers from './clientPapers';
export const dynamic = 'force-static';

/**
 * Generates static paths for all paper products at build time.
 * This improves performance by pre-rendering pages.
 */
export async function generateStaticParams() {
  return allProducts
    .filter((product) => product.category === 'papers')
    .map((product) => ({
      id: product.id.toString(),
    }));
}

// Define the type for a single Product
export type Product = {
  id: number;
  category: string;
  brand: string;
  tip: string;
  name:string;
  imageUrl: string;
  description: string;
  naturalGum?: string;
  specifications: { imageUrl: string; label: string; value: string }[];
  certifications: { name: string; imageUrl: string }[];
};

/**
 * Retrieves a single product by its ID from the allProducts array.
 * @param id The ID of the product to find.
 * @returns The product object or undefined if not found.
 */
function getProductById(id: string): Product | undefined {
  const product = allProducts.find(
    (p) => p.category === 'papers' && p.id.toString() === id
  );

  // Return undefined if no product is found
  if (!product) {
    return undefined;
  }

  // Ensure the product shape is consistent, especially for optional arrays
  return {
    ...product,
    certifications: product.certifications?.filter(
      (cert): cert is { name: string; imageUrl: string } => cert !== undefined
    ) ?? [],
  };
}

/**
 * Dynamically generates metadata for the page based on the product.
 * This is crucial for SEO.
 */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }
  
  const pageUrl = `https://cagsgrp.com/products/papers/${product.id}`;

  return {
    publisher: "CAGS",
    title: `${product.name} | Premium Rolling Papers`,
    description: `Shop high-quality ${product.name} rolling papers from top brand ${product.brand}`,
    keywords: ['Rolling papers', 'king size papers', 'unbleached papers', product.name, product.brand],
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
          url: product.imageUrl,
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
      images: [product.imageUrl],
    },
  };
}

/**
 * The server component for the paper detail page.
 * It fetches data and passes it to a client component for rendering.
 */
export default async function PaperDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);

  // If the product doesn't exist, render the not-found page
  if (!product) {
    notFound();
  }

  // Pass the route params to the client component so its required props are satisfied.
  return (
    <ClientPapers params={{ id: product.id.toString() }} />
  );
}
