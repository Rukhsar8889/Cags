// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './PapersClients'; 
// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: [
'papiers à rouler', 'papiers king size', 'papiers non blanchis', 'CRP', 'Watson', 'Sir Badger', 'The Saint', 'Young Master'
  ],
  title: 'Papiers à rouler premium | Toutes tailles et toutes marques',
description: "Découvrez notre vaste collection de papiers à rouler de haute qualité des plus grandes marques comme CRP, Watson, et Sir Badger.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsFr/papers', // <-- Confirm your domain
  },
  openGraph: {
    title: "Papiers à rouler premium | Toutes tailles et toutes marques",
description:"Découvrez notre vaste collection de papiers à rouler de haute qualité des plus grandes marques comme CRP, Watson, et Sir Badger.",
    url: 'https://cagsgrp.com/products/productsFr/papers', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Papiers à rouler premium | Toutes tailles et toutes marques",
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title:  'Papiers à rouler premium | Toutes tailles et toutes marques',
description: "Découvrez notre vaste collection de papiers à rouler de haute qualité des plus grandes marques comme CRP, Watson, et Sir Badger.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}