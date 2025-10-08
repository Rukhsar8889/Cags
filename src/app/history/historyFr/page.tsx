import React from 'react';
import BreadcrumbFr from '@/app/components/history/historyFr/BreadcrumbFr';
import HistorySectionFr from '@/app/components/history/historyFr/HistorySectionFr'; 
import CommitmentSectionFr from '@/app/components/history/historyFr/CommitmentSectionFr';
import TimelineSectionFr from '@/app/components/history/historyFr/TimelineSectionFr';
import FooterFr from '@/app/components/FooterFr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
"Histoire de CAGS','Jalons de l'entreprise','Marque de tabac mondiale','Héritage de la marque'"
  ],
     title: "L'Histoire et les Jalons de CAGS Tobacco'",
description:"Chez CAGS, nous sommes fiers de notre histoire. Nous avons établi notre héritage en tant que marque de tabac mondiale et distinguée.",
  alternates: {
    canonical: 'https://cagsgrp.com/history/historyFr', // <-- Confirm your domain
  },
  openGraph: {
    title: "L'Histoire et les Jalons de CAGS Tobacco",
description:"Chez CAGS, nous sommes fiers de notre histoire. Nous avons établi notre héritage en tant que marque de tabac mondiale et distinguée.",

    url: 'https://cagsgrp.com/history/historyFr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "L'Histoire et les Jalons de CAGS Tobacco",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "L'Histoire et les Jalons de CAGS Tobacco",
description:"Chez CAGS, nous sommes fiers de notre histoire. Nous avons établi notre héritage en tant que marque de tabac mondiale et distinguée.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const AboutPageFr = () => {
  return (
    <main>
      <BreadcrumbFr />
      <HistorySectionFr />
      <TimelineSectionFr/>
      <CommitmentSectionFr/>
      <FooterFr />
    </main>
  );
};

export default AboutPageFr;