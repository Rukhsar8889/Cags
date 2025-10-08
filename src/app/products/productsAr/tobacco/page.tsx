// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './clientstobacco'; 

// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: [
  'معسّل شيشة',
'تبغ فاخر',
'تبغ بالجملة',
'تبغ بعلامة خاصة',
'تبغ لف السجائر',
'تبغ حشو السجائر'
],
  title: 'معسّل شيشة بنكهات غنية | للبيع بالجملة والعلامات الخاصة',
  description: 'معسّل فاخر مُصنّع بحرفية ليمنحك تجربة فريدة من النكهة الغنية والدخان الكثيف. متوفر بكافة المقاسات.',
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsAr/tobacco', // <-- Confirm your domain
  },

  openGraph: {
    title: 'معسّل شيشة بنكهات غنية',
    description: 'معسّل فاخر مُصنّع بحرفية ليمنحك تجربة فريدة من النكهة الغنية والدخان الكثيف. متوفر بكافة المقاسات.',
    url: 'https://cagsgrp.com/products/productsAr/tobacco', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'معسّل شيشة بنكهات غنية',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'معسّل شيشة بنكهات غنية',
    description: 'معسّل فاخر مُصنّع بحرفية ليمنحك تجربة فريدة من النكهة الغنية والدخان الكثيف. متوفر بكافة المقاسات.',
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}