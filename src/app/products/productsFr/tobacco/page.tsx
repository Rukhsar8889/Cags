// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './clientstobacco'; 

// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: [
  'tabac à chicha', 
  'tabac premium', 
  'tabac en gros', 
  'tabac en marque blanche', 
  'tabac à rouler', 
  'tabac à tuber',

],
  title: 'Tabac à chicha riche en saveurs, pour la vente en gros et les marques blanches.',
  description: "Tabac à chicha premium, conçu pour une saveur riche et une fumée épaisse. Disponible dans toutes les tailles.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsFr/tobacco', // <-- Confirm your domain
  },

  openGraph: {
    title: "Tabac à chicha riche en saveurs, pour la vente en gros et les marques blanches.",
    description: "Tabac à chicha premium, conçu pour une saveur riche et une fumée épaisse. Disponible dans toutes les tailles.",
    url: 'https://cagsgrp.com/products/productsFr/tobacco', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'Tabac à chicha riche en saveurs, pour la vente en gros et les marques blanches.',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: "Tabac à chicha riche en saveurs, pour la vente en gros et les marques blanches.",
    description: "Tabac à chicha premium, conçu pour une saveur riche et une fumée épaisse. Disponible dans toutes les tailles.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}