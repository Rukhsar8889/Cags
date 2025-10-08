import React from 'react';
import AboutRu from '../../components/about/AboutRu';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
    'История CAGS','CAGS семейный бизнес','Табачный бренд CAGS','Превосходство CAGS',
    'Приверженность CAGS','Наследие CAGS','Ценности CAGS','Миссия CAGS','Видение CAGS',
    'Продукция CAGS','Услуги CAGS','Команда CAGS','Участие CAGS в жизни общества',
    'Устойчивое развитие CAGS','Инновации CAGS','Гарантия качества CAGS',
  ],
     title: 'CAGS | Семейный табачный бренд | Табачная компания',
description:"Откройте для себя CAGS, семейный табачный бренд с богатым наследием и стремлением к совершенству.",
  alternates: {
    canonical: 'https://cagsgrp.com/about/aboutRu', // <-- Confirm your domain
  },
  openGraph: {
    title: "CAGS | Семейный табачный бренд | Табачная компания",
description:"Откройте для себя CAGS, семейный табачный бренд с богатым наследием и стремлением к совершенству.",

    url: 'https://cagsgrp.com/about/aboutRu', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'CAGS | Семейный табачный бренд | Табачная компания',
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "CAGS | Семейный табачный бренд | Табачная компания",
description:"Откройте для себя CAGS, семейный табачный бренд с богатым наследием и стремлением к совершенству.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};



const AboutPageRu = () => {
  return (
    <main>
      <AboutRu />
    </main>
  );
};

export default AboutPageRu;