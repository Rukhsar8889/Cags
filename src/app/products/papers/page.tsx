// app/papers/page.tsx
import { Metadata } from 'next';
import PapersClient from './PapersClients'; // <-- Import the new client component

// The metadata export is now in a Server Component, which is allowed.
export const metadata: Metadata = {
  title: 'Premium Rolling Papers | All Sizes & Brands',
  description: 'Shop our extensive collection of high-quality Shisha rolling papers from top brands like CRP, Watson, and Sir Badger.',
  keywords: ['Shisha rolling papers', 'smoking papers', 'king size papers', '1 1/4 papers', 'unbleached papers', 'CRP', 'Watson', 'Sir Badger', 'The Saint', 'Young Master'],
  
  // Canonical Tag for SEO
  alternates: {
    canonical: 'https://cagsgrp.com/papers', // <-- IMPORTANT: Replace with your actual domain
  },

  openGraph: {
    title: 'Premium Rolling Papers | Cagsgrp',
    description: 'Explore our wide selection of rolling papers in various sizes and materials for the perfect smoke.',
    url: 'https://cagsgrp.com/papers', // <-- IMPORTANT: Replace with your actual domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-papers.jpg', // Place an image in your /public folder for social sharing
        width: 1200,
        height: 630,
        alt: 'A collection of various brands of premium rolling papers',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Shop Premium Rolling Papers | Cagsgrp',
    description: 'Find the best rolling papers from CRP, Watson, Sir Badger, and more. All sizes available.',
    images: ['/Logo.jpg'], // <-- IMPORTANT: Replace with your image
  },
};

// This is the main page component. It is a Server Component by default.
export default function PapersPage() {
  // It simply renders the client component that contains all the interactive logic.
  return <PapersClient />;
}