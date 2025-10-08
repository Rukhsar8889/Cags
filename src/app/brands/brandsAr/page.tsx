import React from 'react';
import BrandsPageAr from '../../components/Brands/BrandsPageAr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'علامات تبغ كاغس التجارية','تبغ CRP','تبغ SIR BADGER','تبغ WATSON','علامات كاغس التجارية'
],
title:"علامات تبغ كاغس التجارية: CRP®، SIR BADGER®، WATSON® والمزيد",
description:"العلامات التجارية الشهيرة من كاغس. اكتشفوا تاريخنا الغني ومجموعتنا المتنوعة، والتي تشمل العلامات المفضلة مثل CRP®، وSIR BADGER®، وWATSON®.",
   alternates: {
    canonical: 'https://cagsgrp.com/brands/brandsAr', // <-- Confirm your domain
  },
  openGraph: {
title:"علامات تبغ كاغس التجارية: CRP®، SIR BADGER®، WATSON® والمزيد",
description:"العلامات التجارية الشهيرة من كاغس. اكتشفوا تاريخنا الغني ومجموعتنا المتنوعة، والتي تشمل العلامات المفضلة مثل CRP®، وSIR BADGER®، وWATSON®.",
   
    url: 'https://cagsgrp.com/brands/brandsAr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "علامات تبغ كاغس التجارية: CRP®، SIR BADGER®، WATSON® والمزيد",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"علامات تبغ كاغس التجارية: CRP®، SIR BADGER®، WATSON® والمزيد",
description:"العلامات التجارية الشهيرة من كاغس. اكتشفوا تاريخنا الغني ومجموعتنا المتنوعة، والتي تشمل العلامات المفضلة مثل CRP®، وSIR BADGER®، وWATSON®.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const BrandsAr= () => {
  return (
    <main>
      <BrandsPageAr/>
    </main>
  );
};

export default BrandsAr;