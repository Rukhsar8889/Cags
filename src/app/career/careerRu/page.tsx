import React from 'react';
import CareerPageRu from '@/app/components/career/CareerPageRu';
import { Metadata } from 'next';

export const metadata: Metadata = {
    publisher: "CAGS",
    keywords: [
      'Карьера в CAGS', 'вакансии в табачной промышленности',
      'карьера в сфере табака для кальяна', 'работа с бумагой для самокруток', 
'вакансии по сигаретным гильзам',
    ],
    title: "Карьера в индустрии табака для кальяна, бумаги для самокруток и гильз",
    description: "Изучите вакансии и присоединяйтесь к нашей команде, производящей высококачественный табак для кальяна, бумагу для самокруток и сигаретные гильзы.",
    alternates: {
        canonical: 'https://cagsgrp.com/career/careerRu',
    },
    openGraph: {
        title: 'Карьера в индустрии табака для кальяна, бумаги для самокруток и гильз | Присоединяйтесь к CAGS',
        description: "Начните свою карьеру в CAGS, мировом лидере. Изучите вакансии и присоединяйтесь к нашей команде, производящей высококачественный табак для кальяна, бумагу для самокруток и сигаретные гильзы.",
        url: 'https://cagsgrp.com/career/careerRu',
        siteName: 'Cagsgrp',
        images: [
            {
                url: '/about/4204f3afad75491bb45f78b21a62dc6f.png',
                width: 1200,
                height: 630,
                alt: "Карьера в CAGS: Табак для кальяна, бумага для самокруток и сигаретные гильзы",
            },
        ],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Карьера в индустрии табака для кальяна, бумаги для самокруток и гильз | Присоединяйтесь к CAGS',
        description: "Начните свою карьеру в CAGS, мировом лидере. Изучите вакансии и присоединяйтесь к нашей команде, производящей высококачественный табак для кальяна, бумагу для самокруток и сигаретные гильзы.",
        images: ['/social-image-tobacco.jpg'],
    },
};

const Career = () => {
  return (
    <main>
      <CareerPageRu />
       
    </main>
  );
};

export default Career;