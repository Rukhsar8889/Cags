// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './AccessoriesClient'; 

// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: [
  'accessoires pour chicha',
'tubeuse',
'embouts en papier',
'Watson',
'CRP',
'Sir Badger',
'Young Master',
'articles pour fumeurs' ,

],
  title: 'Accessoires pour chicha | Tubeuses & Embouts en papier',
description:"Collection d'accessoires pour chicha, comprenant des tubeuses (machines à tuber) et des embouts individuels en papier des plus grandes marques comme Watson, CRP, et Sir Badger.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsFr/accessories', // <-- Confirm your domain
  },

  openGraph: {
    title: "Accessoires pour chicha | Tubeuses & Embouts en papier",
description:"Collection d'accessoires pour chicha, comprenant des tubeuses (machines à tuber) et des embouts individuels en papier des plus grandes marques comme Watson, CRP, et Sir Badger.",

    url: 'https://cagsgrp.com/products/productsFr/accessories', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'Accessoires pour chicha | Tubeuses & Embouts en papier',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: "Accessoires pour chicha | Tubeuses & Embouts en papier",
description:"Collection d'accessoires pour chicha, comprenant des tubeuses (machines à tuber) et des embouts individuels en papier des plus grandes marques comme Watson, CRP, et Sir Badger.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}