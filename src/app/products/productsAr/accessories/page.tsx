import { Metadata } from 'next';
import AccessoriesClient from './AccessoriesClient'; // <-- Import the new client component
// The metadata export is now in a Server Component, which is allowed.
export const metadata: Metadata = {
   publisher: "CAGS",
  title: 'اكسسوارات الشيشة والمعسل | آلات الحشو والفلاتر الورقية',
  description: 'مجموعة واسعة من لوازم الشيشة والمعسل، بما في ذلك آلات حشو السجائر والفلاتر الورقية من أشهر الماركات العالمية مثل واتسون، سي آر بي، وسير بادجر.',
  keywords: [
    'اكسسوارات الشيشة والمعسل',
'آلة حشو أنابيب السجائر',
'فلاتر ورقية',
'واتسون',
'سي آر بي',
'سير بادجر',
'يونغ ماستر',
'مستلزمات التدخين'
    ],
   
  // START: Canonical Tag Addition
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsAr/accessories',
  },
  // END: Canonical Tag Addition
  openGraph: {
    title: 'اكسسوارات الشيشة والمعسل | كاجز جروب',
    description: 'استكشفوا تشكيلتنا من آلات حشو السجائر عالية الجودة والفلاتر الورقية.',
    url: 'https://cagsgrp.com/products/productsAr/accessories', // Replace with your actual domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-accessories.jpg', // Place an image in your /public folder
        width: 1200,
        height: 630,
        alt: 'تشكيلة متنوعة من اكسسوارات الشيشة والمعسل',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'اكسسوارات الشيشة والمعسل | آلات الحشو والفلاتر الورقية',
    description: 'مجموعة واسعة من لوازم الشيشة والمعسل، بما في ذلك آلات حشو السجائر والفلاتر الورقية من أشهر الماركات العالمية مثل واتسون، سي آر بي، وسير بادجر.',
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