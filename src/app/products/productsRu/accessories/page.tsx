// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './AccessoriesClient'; 
export const dynamic = 'force-static';

// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: [
 'аксессуары для кальяна', 'машинка для набивки гильз', 'бумажные мундштуки', 'Watson', 'CRP', 'Sir Badger', 'Young Master', 'курительные принадлежности',
],
  title: '"Аксессуары для кальяна | Машинки для гильз и бумажные мундштуки"',
description:"Аксессуары для кальяна от Watson, CRP и Sir Badger, включая машинки для набивки гильз и бумажные мундштуки.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsRu/accessories', // <-- Confirm your domain
  },

  openGraph: {
    title: "Аксессуары для кальяна | Машинки для гильз и бумажные мундштуки",
description:"Коллекция аксессуаров для кальяна, включая машинки для набивки гильз и индивидуальные бумажные мундштуки от ведущих брендов, таких как Watson, CRP и Sir Badger.",

    url: 'https://cagsgrp.com/products/productsRu/accessories', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Аксессуары для кальяна | Машинки для гильз и бумажные мундштуки",
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title:  "Аксессуары для кальяна | Машинки для гильз и бумажные мундштуки",
description:"Коллекция аксессуаров для кальяна, включая машинки для набивки гильз и индивидуальные бумажные мундштуки от ведущих брендов, таких как Watson, CRP и Sir Badger.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}