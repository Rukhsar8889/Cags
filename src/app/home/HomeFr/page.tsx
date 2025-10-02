import { Metadata } from 'next';
import HomeFr from './HomeClient'; // <-- Import the new client component
// The metadata export is now in a Server Component, which is allowed.
export const metadata: Metadata = {
   publisher: "CAGS",
  title:  'CAGS | Papiers à rouler, tubes à cigarettes et tabac à chicha de qualité supérieure',
  description: " CAGS, une entreprise mondiale du tabac forte de plus de 40 ans d'expertise. Spécialisée dans les papiers à rouler haut de gamme, les tubes à cigarettes, les narguilés et le tabac à chicha, nos produits sont distribués dans le monde entier.",
  keywords: [
   'papier à rouler',
    'tubes à cigarettes',
    'tabac à chicha',
    'accessoires de chicha',
  ],
   
  // START: Canonical Tag Addition
  alternates: {
    canonical: 'https://cagsgrp.com/productsAr/accessories',
  },
  // END: Canonical Tag Addition
  openGraph: {
    title: 'CAGS | Papiers à rouler, tubes à cigarettes et tabac à chicha de qualité supérieure',
    description: "CAGS, une entreprise mondiale du tabac forte de plus de 40 ans d'expertise. Spécialisée dans les papiers à rouler haut de gamme, les tubes à cigarettes, les narguilés et le tabac à chicha, nos produits sont distribués dans le monde entier.",
    url: 'https://cagsgrp.com/productsAr/accessories', // Replace with your actual domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-accessories.jpg', // Place an image in your /public folder
        width: 1200,
        height: 630,
        alt:'CAGS | Papiers à rouler, tubes à cigarettes et tabac à chicha de qualité supérieure',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'CAGS | Papiers à rouler, tubes à cigarettes et tabac à chicha de qualité supérieure',
    description:"CAGS, une entreprise mondiale du tabac forte de plus de 40 ans d'expertise. Spécialisée dans les papiers à rouler haut de gamme, les tubes à cigarettes, les narguilés et le tabac à chicha, nos produits sont distribués dans le monde entier.",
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
  return <HomeFr />;
}