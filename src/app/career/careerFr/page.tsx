import React from 'react';
import CareerPageFr from '@/app/components/career/CareerPageFr';
import { Metadata } from 'next';

export const metadata: Metadata = {
    publisher: "CAGS",
    keywords: [
      'Carrières CAGS', 'emplois industrie du tabac',
      'carrières tabac à chicha', 'emplois papiers à rouler', 'postes tubes à cigarettes',
    ],
    title: "Carrières dans le Tabac à Chicha, Papiers à Rouler & Tubes | Rejoignez CAGS",
    description: "Découvrez nos offres d'emploi et rejoignez notre équipe qui produit du tabac à chicha, des papiers à rouler et des tubes à cigarettes de haute qualité.",
    alternates: {
        canonical: 'https://cagsgrp.com/career/careerFr',
    },
    openGraph: {
        title: 'Carrières dans le Tabac à Chicha, Papiers à Rouler & Tubes | Rejoignez CAGS',
        description: "Découvrez nos offres d'emploi et rejoignez notre équipe qui produit du tabac à chicha, des papiers à rouler et des tubes à cigarettes de haute qualité.",
        url: 'https://cagsgrp.com/career/careerFr',
        siteName: 'Cagsgrp',
        images: [
            {
                url: '/about/4204f3afad75491bb45f78b21a62dc6f.png',
                width: 1200,
                height: 630,
                alt: "Carrières chez CAGS : Tabac à chicha, Papiers à rouler et Tubes à cigarettes",
            },
        ],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Carrières dans le Tabac à Chicha, Papiers à Rouler & Tubes | Rejoignez CAGS',
        description: "Lancez votre carrière chez CAGS, un leader mondial. Découvrez nos offres d'emploi et rejoignez notre équipe qui produit du tabac à chicha, des papiers à rouler et des tubes à cigarettes de haute qualité.",
        images: ['/social-image-tobacco.jpg'],
    },
};

const Career = () => {
  return (
    <main>
      <CareerPageFr />
       
    </main>
  );
};

export default Career;