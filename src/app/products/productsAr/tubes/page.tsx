import { Metadata } from 'next';
import TubesClients from './TubesClients'; // <-- Import the client component you just renamed

// --- 1. SEO METADATA ---
// This object is automatically read by Next.js to set the <head> tags for the page.
export const metadata: Metadata = {
  title: 'تيوبات سجائر عالية الجودة | كل المقاسات والماركات',
  description: 'تيوبات سجائر فاخرة، مصنوعة بفلاتر متينة وورق يضمن احتراقًا سلسًا. متوفرة بأشكال متعددة.',
   alternates: {
    canonical: 'https://cagsgrp.com/products/productsAr/tubes', // <-- Confirm your domain
  },
  keywords: [
   'أنابيب سجائر',
'فارغات سجائر',
'تيوبات سجائر',
'أنابيب بفلتر',
'أنابيب كينج سايز',
'أنابيب حجم ملكي',
'أنابيب سليم',
'أنابيب ألترا سليم',
'أنابيب مايكرو سليم',
'أنابيب واتسون',
'أنابيب يونغ ماستر',
'أنابيب إمبرت',
'أنابيب سي آر تي',
'شراء أنابيب سجائر'
  ],
  openGraph: {
    title: 'تيوبات سجائر عالية الجودة | كل المقاسات والماركات',
    description: 'تيوبات سجائر فاخرة، مصنوعة بفلاتر متينة وورق يضمن احتراقًا سلسًا. متوفرة بأشكال متعددة.',
    url: 'https://www.cagsgrp.com/products/productsAr/tubes', // IMPORTANT: Replace with your actual domain and URL
    type: 'website',
    images: [
      {
        url: 'https://www.cagsgrp.com/images/og-tubes.png', // IMPORTANT: Create and upload a specific image for social sharing
        width: 1200,
        height: 630,
        alt: 'مجموعة متنوعة من أنابيب السجائر بمختلف المقاسات',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'تيوبات سجائر عالية الجودة | كل المقاسات والماركات',
    description: 'تيوبات سجائر فاخرة، مصنوعة بفلاتر متينة وورق يضمن احتراقًا سلسًا. متوفرة بأشكال متعددة.',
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