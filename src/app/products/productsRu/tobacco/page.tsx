// app/tobacco/page.tsx
import { Metadata } from 'next';
// IMPORTANT: We import the component with a new name to avoid conflicts
import ClientComponent from './clientstobacco'; 
export const dynamic = 'force-static';

// Metadata for the Tobacco page
export const metadata: Metadata = {
   publisher: "CAGS",
  keywords: [
 'табак для кальяна',
  'табак премиум-класса', 
  'табак оптом',
   'табак под частной торговой маркой', 
   'табак для самокруток', 
 'табак для набивки гильз',

],
title: "Насыщенный табак для кальяна оптом и для частных торговых марок",
description: "Премиальный табак для кальяна, созданный для насыщенного вкуса и густого дыма. Доступен во всех размерах.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsRu/tobacco', // <-- Confirm your domain
  },

  openGraph: {
title: "Насыщенный табак для кальяна оптом и для частных торговых марок",
    description:"Премиальный табак для кальяна, созданный для насыщенного вкуса и густого дыма. Доступен во всех размерах.",
    url: 'https://cagsgrp.com/products/productsRu/tobacco', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/social-image-tobacco.jpg', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Табак для кальяна с насыщенным вкусом, для оптовых продаж и частных торговых марок.",
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
title: "Насыщенный табак для кальяна оптом и для частных торговых марок",
    description: "Премиальный табак для кальяна, созданный для насыщенного вкуса и густого дыма. Доступен во всех размерах.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

// This is the main Server Component for the page.
// Its name is also TobaccoPage, but that's okay because we renamed the imported component.
export default function TobaccoPage() {
  // It renders the client component we imported as "ClientComponent"
  return <ClientComponent />;
}