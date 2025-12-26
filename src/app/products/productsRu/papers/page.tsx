// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './PapersClients'; 
export const dynamic = 'force-static';

// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: [
'бумага для самокруток', 'бумага кинг-сайз', 'небелёная бумага', 'CRP', 'Watson', 'Sir Badger', 'The Saint', 'Young Master'
],
  title: "Бумага для самокруток премиум-класса | Все размеры и бренды",
description: "Ознакомьтесь с нашей обширной коллекцией высококачественной бумаги для самокруток от ведущих брендов, таких как CRP, Watson и Sir Badger.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsRu/papers', // <-- Confirm your domain
  },
  openGraph: {
    title: "Бумага для самокруток премиум-класса | Все размеры и бренды",
description:"Ознакомьтесь с нашей обширной коллекцией высококачественной бумаги для самокруток от ведущих брендов, таких как CRP, Watson и Sir Badger.",
    url: 'https://cagsgrp.com/products/productsRu/papers', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Бумага для самокруток премиум-класса | Все размеры и бренды",
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title:  "Бумага для самокруток премиум-класса | Все размеры и бренды",
description: "Ознакомьтесь с нашей обширной коллекцией высококачественной бумаги для самокруток от ведущих брендов, таких как CRP, Watson и Sir Badger.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}