import React from 'react';
import AboutAr from '../../components/about/AboutAr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'عن كاغس','تاريخ كاغس','كاغس شركة عائلية','كاغس علامة تجارية للتبغ','تميز كاغس','التزام كاغس','تراث كاغس','قيم كاغس','مهمة كاغس','رؤية كاغس','منتجات كاغس','خدمات كاغس','فريق كاغس','المشاركة المجتمعية لكاغس','استدامة كاغس','ابتكار كاغس','ضمان الجودة في كاغس','رضا العملاء لدى كاغس','شراكات كاغس','التقدير الصناعي لكاغس',
  ],
     title: 'عن كاغس | علامة تجارية عائلية للتبغ | شركة تبغ',
description:"اكتشف كاغس، علامة تجارية عائلية للتبغ تتمتع بتراث غني والتزام بالتميز.",
  alternates: {
    canonical: 'https://cagsgrp.com/about/aboutAr', // <-- Confirm your domain
  },
  openGraph: {
    title: "عن كاغس | علامة تجارية عائلية للتبغ | شركة تبغ",
description:"اكتشف كاغس، علامة تجارية عائلية للتبغ تتمتع بتراث غني والتزام بالتميز",

    url: 'https://cagsgrp.com/about/aboutAr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'عن كاغس | علامة تجارية عائلية للتبغ | شركة تبغ',
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "عن كاغس | علامة تجارية عائلية للتبغ | شركة تبغ",
description:"اكتشف كاغس، علامة تجارية عائلية للتبغ تتمتع بتراث غني والتزام بالتميز",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};



const AboutPageAr = () => {
  return (
    <main>
      <AboutAr />
    </main>
  );
};

export default AboutPageAr;