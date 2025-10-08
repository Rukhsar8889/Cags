import React from 'react';
import AboutFr from '../../components/about/AboutFr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
    'À propos de CAGS','Histoire de CAGS','CAGS entreprise familiale','CAGS marque de tabac',
    'Excellence de CAGS','Engagement de CAGS','Héritage de CAGS','Valeurs de CAGS',
    'Mission de CAGS','Vision de CAGS','Produits CAGS','Services CAGS','Équipe CAGS',
    'Engagement communautaire de CAGS','Durabilité de CAGS','Innovation de CAGS',
    'Assurance qualité de CAGS','Satisfaction client de CAGS','Partenariats de CAGS',
  ],
     title: 'À propos de CAGS | Marque de Tabac Familiale | Entreprise de Tabac',
description:"Découvrez CAGS, une marque de tabac familiale dotée d'un riche héritage et d'un engagement envers l'excellence.",
  alternates: {
    canonical: 'https://cagsgrp.com/about/aboutFr', // <-- Confirm your domain
  },
  openGraph: {
    title: "À propos de CAGS | Marque de Tabac Familiale | Entreprise de Tabac",
description:"Découvrez CAGS, une marque de tabac familiale dotée d'un riche héritage et d'un engagement envers l'excellence.",

    url: 'https://cagsgrp.com/about/aboutFr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'À propos de CAGS | Marque de Tabac Familiale | Entreprise de Tabac',
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "À propos de CAGS | Marque de Tabac Familiale | Entreprise de Tabac",
description:"Découvrez CAGS, une marque de tabac familiale dotée d'un riche héritage et d'un engagement envers l'excellence.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};



const AboutPageFr = () => {
  return (
    <main>
      <AboutFr />
    </main>
  );
};

export default AboutPageFr;