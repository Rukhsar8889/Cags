import React from 'react';
import BrandsPage from '../components/Brands/BrandsPage';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'CAGS Tobacco Brands','CRP Tobacco','SIR BADGER Tobacco','WATSON Tobacco','CAGS Brands'
],
title:"CAGS Tobacco Brands: CRP®, SIR BADGER®, WATSON® & More ",
description:"The renowned brands of CAGS. Explore our rich history and diverse portfolio, including favorites like CRP®, SIR BADGER®, and WATSON® ",
 alternates: {
    canonical: 'https://cagsgrp.com/brands', // <-- Confirm your domain
  },
  openGraph: {
title:"CAGS Tobacco Brands: CRP®, SIR BADGER®, WATSON® & More | CAGS",
description:"The renowned brands of CAGS. Explore our rich history and diverse portfolio, including favorites like CRP®, SIR BADGER®, and WATSON® ",

    url: 'https://cagsgrp.com/brands', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "CAGS Tobacco Brands: CRP®, SIR BADGER®, WATSON®",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"CAGS Tobacco Brands: CRP®, SIR BADGER®, WATSON® & More | CAGS",
description:"The renowned brands of CAGS. Explore our rich history and diverse portfolio, including favorites like CRP®, SIR BADGER®, and WATSON® ",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const Brands = () => {
  return (
    <main>
      <BrandsPage />
    </main>
  );
};

export default Brands;