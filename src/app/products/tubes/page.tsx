import { Metadata } from 'next';
import TubesClients from './TubesClients'; // <-- Import the client component you just renamed

// --- 1. SEO METADATA ---
// This object is automatically read by Next.js to set the <head> tags for the page.
export const metadata: Metadata = {
  title: 'Premium Cigarette Tubes | All Sizes & Brands',
  description: 'Premium cigarette tubes built with durable filters and smooth-burning paper. Available in multiple formats.',
  keywords: [
    'cigarette tubes', 
    'filter tubes', 
    'king size tubes', 
    'slim size tubes', 
    'ultra slim tubes', 
    'micro slim tubes', 
    'Watson tubes', 
    'Young Master tubes', 
    'IMPRT tubes', 
    'CRT tubes',
    'buy cigarette tubes'
  ],
  openGraph: {
    title: 'Premium Cigarette Filter Tubes | All Sizes & Brands Available',
    description: 'Shop our extensive collection of cigarette tubes. Perfect for any preference with sizes from King to Micro Slim.',
    url: 'https://www.cagsgrp.com/tubes', // IMPORTANT: Replace with your actual domain and URL
    type: 'website',
    images: [
      {
        url: 'https://www.cagsgrp.com/images/og-tubes.png', // IMPORTANT: Create and upload a specific image for social sharing
        width: 1200,
        height: 630,
        alt: 'A collection of various sizes of cigarette filter tubes',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Cigarette Filter Tubes | All Sizes & Brands Available',
    description: 'Shop our extensive collection of cigarette tubes. Perfect for any preference with sizes from King to Micro Slim.',
    images: ['https://www.cagsgrp.com/images/og-tubes.png'], // IMPORTANT: Use the same social sharing image
  },
  // If you have a canonical URL strategy, you can add it here
  // alternates: {
  //   canonical: 'https://www.cagsgrp.com/tubes',
  // },
};


// --- 2. THE PAGE COMPONENT (SERVER) ---
// This is a simple Server Component. Its only job is to render the client component.
// All the data and interactive logic is contained within TubesPageClient.
export default function Page() {
  return <TubesClients />;
}