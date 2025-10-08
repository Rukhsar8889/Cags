// app/papers/page.tsx
import { Metadata } from 'next';
import PapersClient from './PapersClients'; // <-- Import the new client component
// The metadata export is now in a Server Component, which is allowed.
export const metadata: Metadata = {
   publisher: "CAGS",
  title:'ورق لف فاخر بأفضل الأسعار | كل المقاسات والماركات المعروفة',
  description: 'تصفحوا تشكيلتنا الواسعة من ورق اللف عالي الجودة من أفضل الماركات مثل سي آر بي، واتسون، وسير بادجر.',
  keywords: [
 'ورق لف',
'ورق لف كينج سايز',
'ورق لف غير مبيض',
'سي آر بي',
'واتسون',
'سير بادجر',
'ذا سينت',
'يونغ ماستر'
 ],
  
  // Canonical Tag for SEO
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsAr/papers', // <-- IMPORTANT: Replace with your actual domain
  },

  openGraph: {
    title: 'ورق لف فاخر | كل المقاسات والماركات',
    description: 'تصفحوا تشكيلتنا الواسعة من ورق اللف عالي الجودة من أفضل الماركات مثل سي آر بي، واتسون، وسير بادجر.',
    url: 'https://cagsgrp.com/products/productsAr/papers', // <-- IMPORTANT: Replace with your actual domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-papers.jpg', // Place an image in your /public folder for social sharing
        width: 1200,
        height: 630,
        alt: 'ورق لف فاخر | كل المقاسات والماركات',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'ورق لف فاخر | كل المقاسات والماركات',
    description: 'تصفحوا تشكيلتنا الواسعة من ورق اللف عالي الجودة من أفضل الماركات مثل سي آر بي، واتسون، وسير بادجر.',
    images: ['/Logo.jpg'], // <-- IMPORTANT: Replace with your image
  },
};

// This is the main page component. It is a Server Component by default.
export default function PapersPage() {
  // It simply renders the client component that contains all the interactive logic.
  return <PapersClient />;
}