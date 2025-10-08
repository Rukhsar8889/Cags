import React from 'react';
import BreadcrumbRu from '@/app/components/history/historyRu/BreadcrumbRu';
import HistorySectionRu from '@/app/components/history/historyRu/HistorySectionRu'; 
import CommitmentSectionRu from '@/app/components/history/historyRu/CommitmentSectionRu';
import TimelineSectionRu from '@/app/components/history/historyRu/TimelineSectionRu';
import FooterRu from '@/app/components/FooterRu';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
    'История CAGS','Вехи компании','Всемирный табачный бренд','Наследие бренда',
  ],
     title: 'История и основные этапы CAGS Tobacco',
description:"B CAGS мы гордимся нашей историей. Мы создали наше наследие как выдающийся мировой табачный бренд.",
  alternates: {
    canonical: 'https://cagsgrp.com/history/historyRu', // <-- Confirm your domain
  },
  openGraph: {
    title: "История и основные этапы CAGS Tobacco",
description:"В CAGS мы гордимся нашей историей. Мы создали наше наследие как выдающийся мировой табачный бренд.",

    url: 'https://cagsgrp.com/history/historyRu', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'История и основные этапы CAGS Tobacco',
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "История и основные этапы CAGS Tobacco",
description:"B CAGS мы гордимся нашей историей. Мы создали наше наследие как выдающийся мировой табачный бренд.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const AboutPageRu = () => {
  return (
    <main>
      <BreadcrumbRu />
      <HistorySectionRu />
      <TimelineSectionRu />
      <CommitmentSectionRu />
      <FooterRu />
    </main>
  );
};

export default AboutPageRu;