import React from 'react';
import BrandsPageFr from '../../components/Brands/BrandsPageFr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
"'Marques de tabac CAGS','Tabac CRP','Tabac SIR BADGER','Tabac WATSON','Marques CAGS'"
],
title:"Marques de tabac CAGS : CRP®, SIR BADGER®, WATSON® et plus encore",
description:"Découvrez notre riche histoire et notre portefeuille diversifié, comprenant des favoris tels que CRP®, SIR BADGER® et WATSON®.",
 alternates: {
    canonical: 'https://cagsgrp.com/brands/brandsFr', // <-- Confirm your domain
  },
  openGraph: {
title:"Marques de tabac CAGS : CRP®, SIR BADGER®, WATSON® et plus encore",
description:"Les marques de renommée de CAGS. Découvrez notre riche histoire et notre portefeuille diversifié, comprenant des favoris tels que CRP®, SIR BADGER® et WATSON®.",

    url: 'https://cagsgrp.com/brands/brandsFr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Marques de tabac CAGS: CRP®, SIR BADGER®, WATSON®",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"Marques de tabac CAGS : CRP®, SIR BADGER®, WATSON® et plus encore",
description:"Les marques de renommée de CAGS. Découvrez notre riche histoire et notre portefeuille diversifié, comprenant des favoris tels que CRP®, SIR BADGER® et WATSON®.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const BrandsFr = () => {
  return (
    <main>
      <BrandsPageFr />
    </main>
  );
};

export default BrandsFr;