import React from 'react';
import BrandsPageRu from '../../components/Brands/BrandsPageRu';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
    'Табачные бренды CAGS','Табак CRP','Табак SIR BADGER','Табак WATSON','Бренды CAGS',
],
title:"Табачные бренды CAGS: CRP®, SIR BADGER®, WATSON® и многие другие",
description:"Знаменитые бренды CAGS. Изучите нашу богатую историю и разнообразное портфолио, включая такие популярные марки, как CRP®, SIR BADGER® и WATSON®.",
  alternates: {
    canonical: 'https://cagsgrp.com/brands/brandsRu', // <-- Confirm your domain
  },
  openGraph: {
title:"Табачные бренды CAGS: CRP®, SIR BADGER®, WATSON® и многие другие",
description:"Знаменитые бренды CAGS. Изучите нашу богатую историю и разнообразное портфолио, включая такие популярные марки, как CRP®, SIR BADGER® и WATSON®.",
 
    url: 'https://cagsgrp.com/brands/brandsRu', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Табачные бренды CAGS: CRP®, SIR BADGER®, WATSON®",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"Табачные бренды CAGS: CRP®, SIR BADGER®, WATSON® и многие другие",
description:"Знаменитые бренды CAGS. Изучите нашу богатую историю и разнообразное портфолио, включая такие популярные марки, как CRP®, SIR BADGER® и WATSON®.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const BrandsRu = () => {
  return (
    <main>
      <BrandsPageRu />
    </main>
  );
};

export default BrandsRu;