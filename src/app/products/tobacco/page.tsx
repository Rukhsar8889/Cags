// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './clientstobacco'; 

// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: ['shisha tobacco', 'premium tobacco', 'wholesale tobacco', 'private label tobacco', 'RYO tobacco', 'MYO tobacco'],
  title: 'Rich Flavor Shisha Tobacco for Wholesale & Private Label',
  description: 'Premium shisha tobacco crafted for rich flavor and thick smoke. Available in all sizes.',
  alternates: {
    canonical: 'https://cagsgrp.com/tobacco', // <-- Confirm your domain
  },

  openGraph: {
    title: 'Rich Flavor Shisha Tobacco',
    description: 'Shop high-quality RYO and MYO shisha tobacco in 25gr, 50gr, 100gr and more.',
    url: 'https://cagsgrp.com/tobacco', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'Rich Flavor Shisha Tobacco for Wholesale & Private Label',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Premium Shisha Tobacco | Cagsgrp',
    description: 'Premium shisha tobacco crafted for rich flavor and thick smoke. Acailable in various sizes for RYO and MYO.',
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}