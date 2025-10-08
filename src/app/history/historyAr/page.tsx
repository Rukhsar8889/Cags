import React from 'react';
import BreadcrumbAr from '@/app/components/history/historyAr/BreadcrumbAr';
import HistorySectionAr from '@/app/components/history/historyAr/HistorySectionAr'; 
import CommitmentSectionAr from '@/app/components/history/historyAr/CommitmentSectionAr';
import TimelineSectionAr from '@/app/components/history/historyAr/TimelineSectionAr';
import FooterAr from '@/app/components/FooterAr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
    "'تاريخ كاغس','محطات الشركة الرئيسية','علامة تبغ تجارية عالمية','تراث العلامة التجارية'"
  ],
     title:' تاريخ ومحطات كاغس للتبغ الرئيسية',
description:"في كاغس، نحن نفخر بتاريخنا. لقد أسسنا تراثنا كعلامة تجارية عالمية مرموقة في مجال التبغ.",
  alternates: {
    canonical: 'https://cagsgrp.com/history/historyAr', // <-- Confirm your domain
  },
  openGraph: {
    title: "تاريخ ومحطات كاغس للتبغ الرئيسية",
description:"في كاغس، نحن نفخر بتاريخنا. لقد أسسنا تراثنا كعلامة تجارية عالمية مرموقة في مجال التبغ.",

    url: 'https://cagsgrp.com/history/historyAr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "تاريخ ومحطات كاغس للتبغ الرئيسية",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "تاريخ ومحطات كاغس للتبغ الرئيسية",
description:"في كاغس، نحن نفخر بتاريخنا. لقد أسسنا تراثنا كعلامة تجارية عالمية مرموقة في مجال التبغ.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const AboutPageAr = () => {
  return (
    <main>
      <BreadcrumbAr />
      <HistorySectionAr />
      <TimelineSectionAr/>
      <CommitmentSectionAr/>
      <FooterAr />
    </main>
  );
};

export default AboutPageAr;