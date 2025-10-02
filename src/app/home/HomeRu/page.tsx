import { Metadata } from 'next';
import HomeRu from './HomeClient'; // <-- Import the new client component
// The metadata export is now in a Server Component, which is allowed.
export const metadata: Metadata = {
   publisher: "CAGS",
  title:  'CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна',
  description: "CAGS мировая табачная компания более чем 40-летним опытом, специализирующаяся на производстве бумаги для самокруток премиум-класса, сигаретных гильз, кальянов и табака для кальяна, продукция которой распространяется по всему миру.",
  keywords: [
   'бумага для самокруток',
    'сигаретные гильзы',
    'табак для кальяна',
    'табачная компания',
    'аксессуары для кальяна',

  ],
   
  // START: Canonical Tag Addition
  alternates: {
    canonical: 'https://cagsgrp.com/productsAr/accessories',
  },
  // END: Canonical Tag Addition
  openGraph: {
    title: 'CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна',
    description: "CAGS – мировая табачная компания с 40-летним опытом. Мы поставляем по всему миру премиальную бумагу для самокруток, сигаретные гильзы и табак для кальяна.",
    url: 'https://cagsgrp.com/productsAr/accessories', // Replace with your actual domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-accessories.jpg', // Place an image in your /public folder
        width: 1200,
        height: 630,
        alt:'CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'CAGS | Бумага для самокруток, сигаретные гильзы и табак для кальяна',
    description:" CAGS мировая табачная компания более чем 40-летним опытом, специализирующаяся на производстве бумаги для самокруток премиум-класса, сигаретных гильз, кальянов и табака для кальяна, продукция которой распространяется по всему миру.",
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
export default function Home() {
  // It simply renders the client component that contains all the interactive logic.
  return <HomeRu />;
}