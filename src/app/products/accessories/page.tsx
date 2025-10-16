import { Metadata } from 'next';
import AccessoriesClient from './AccessoriesClient'; // <-- Import the new client component

// The metadata export is now in a Server Component, which is allowed.
export const metadata: Metadata = {
   publisher: "CAGS",
  title: 'Shisha Tobacco Accessories | Injectors & Paper Tips',
  description: 'Collection of Shisha tobacco accessories, including tube injectors and individual paper tips from leading brands like Watson, CRP, and Sir Badger.',
  keywords: ['Shisha tobacco accessories', 'tube injector', 'paper tips', 'Watson', 'CRP', 'Sir Badger', 'Young Master', 'smoking supplies'],
   
  // START: Canonical Tag Addition
  alternates: {
    canonical: 'https://cagsgrp.com/accessories',
  },
  // END: Canonical Tag Addition
  openGraph: {
    title: 'Shisha Tobacco Accessories | Cagsgrp',
    description: 'Explore our collection of high-quality tube injectors and individual paper tips.',
    url: 'https://cagsgrp.com/accessories', // Replace with your actual domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-accessories.jpg', // Place an image in your /public folder
        width: 1200,
        height: 630,
        alt: 'A collection of various Shisha tobacco accessories',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Shop Shisha Tobacco Accessories | Injectors & Paper Tips',
    description: 'Collection of Shisha tobacco accessories, including tube injectors and individual paper tips.',
    images: ['/Logo.png'],
  },
};
const publisherSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Cagsgrp",
  "url": "https://cagsgrp.com",
  "logo": "http://cagsgrp.com/Logo.png", // <-- IMPORTANT: Replace with your actual logo URL
  "sameAs": [ // <-- IMPORTANT: Add your real social media links
    "https://www.facebook.com/cagssocial",
    "https://www.linkedin.com/company/cagsgrp/",
    "https://www.instagram.com/cagsgrp?igsh=MXI1MnZ2MXNsYmVvdw%3D%3D&utm_source=qr",
  ]
};

// This is the main page component. It is a Server Component by default.
export default function AccessoriesPage() {
  // It simply renders the client component that contains all the interactive logic.
  return <AccessoriesClient />;
}
