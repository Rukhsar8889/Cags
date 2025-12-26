import { Metadata } from 'next';
import TubesClients from './TubesClients'; // <-- Import the client component you just renamed
export const dynamic = 'force-static';

// --- 1. SEO METADATA ---
// This object is automatically read by Next.js to set the <head> tags for the page.
export const metadata: Metadata = {
  title:'Сигаретные гильзы премиум-класса | Все размеры и бренды',
  description: "Сигаретные гильзы премиум-класса с прочными фильтрами и бумагой, обеспечивающей равномерное тление. Доступны в различных форматах.",
   alternates: {
    canonical: 'https://cagsgrp.com/products/productsRu/tubes', // <-- Confirm your domain
  },
  keywords: [
  'сигаретные гильзы', 
  'гильзы с фильтром', 
  'гильзы кинг-сайз', 
  'гильзы слим', 
  'гильзы ультра слим', 
  'гильзы микро слим', 
  'гильзы Watson', 
  'гильзы Young Master', 
  'гильзы IMPRT', 
  'гильзы CRT',
   'купить сигаретные гильзы',
  ],
  openGraph: {
    title: 'Сигаретные гильзы премиум-класса | Все размеры и бренды',
    description:"Сигаретные гильзы премиум-класса с прочными фильтрами и бумагой, обеспечивающей равномерное тление. Доступны в различных форматах.",
    url: 'https://www.cagsgrp.com/products/productsRu/tubes', // IMPORTANT: Replace with your actual domain and URL
    type: 'website',
    images: [
      {
        url: 'https://www.cagsgrp.com/images/og-tubes.png', // IMPORTANT: Create and upload a specific image for social sharing
        width: 1200,
        height: 630,
        alt: 'Сигаретные гильзы премиум-класса | Все размеры и бренды',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Сигаретные гильзы премиум-класса | Все размеры и бренды",
    description: "Сигаретные гильзы премиум-класса с прочными фильтрами и бумагой, обеспечивающей равномерное тление. Доступны в различных форматах.",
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