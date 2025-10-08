import { Metadata } from 'next';
import TubesClients from './TubesClients'; // <-- Import the client component you just renamed

// --- 1. SEO METADATA ---
// This object is automatically read by Next.js to set the <head> tags for the page.
export const metadata: Metadata = {
  title:'Tubes à cigarettes premium | Toutes tailles et toutes marques',
  description: "Tubes à cigarettes de qualité supérieure, dotés de filtres résistants et d'un papier à combustion lente et régulière. Disponibles en plusieurs formats.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsFr/tubes', // <-- Confirm your domain
  },
  keywords: [
   'tubes à cigarettes',
'tubes avec filtre',
'tubes king size',
'tubes slim',
'tubes ultra slim',
'tubes micro slim',
'tubes Watson',
'tubes Young Master',
'tubes IMPRT',
'tubes CRT',
'acheter des tubes à cigarettes' ,
  ],
  openGraph: {
    title: 'Tubes à cigarettes premium | Toutes tailles et toutes marques',
    description:"Tubes à cigarettes de qualité supérieure, dotés de filtres résistants et d'un papier à combustion lente et régulière. Disponibles en plusieurs formats.",
    url: 'https://www.cagsgrp.com/products/productsFr/tubes', // IMPORTANT: Replace with your actual domain and URL
    type: 'website',
    images: [
      {
        url: 'https://www.cagsgrp.com/images/og-tubes.png', // IMPORTANT: Create and upload a specific image for social sharing
        width: 1200,
        height: 630,
        alt: 'Tubes à cigarettes premium | Toutes tailles et toutes marques',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tubes à cigarettes premium | Toutes tailles et toutes marques",
    description: "Tubes à cigarettes de qualité supérieure, dotés de filtres résistants et d'un papier à combustion lente et régulière. Disponibles en plusieurs formats.",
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