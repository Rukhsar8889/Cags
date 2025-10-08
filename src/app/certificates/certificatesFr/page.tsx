//'use client';
//import { useState, useEffect } from 'react';

import Breadcrumb from '@/app/components/certificates/BreadcrumbFr';
import CertificateSection from '@/app/components/certificates/CertificateSectionFr'; 
import CommitmentSection from '@/app/components/certificates/CommitmentSectionFr';
import FooterFr from '@/app/components/FooterFr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
"'certifications ISO CAGS','certificats reconnus internationalement','normes de qualité de l'entreprise','assurance de qualité supérieure','normes de l'industrie du tabac'"
 ],
   
title:' Nos Certifications ISO et Normes de Qualité | CAGS',
description:"Découvrez les certificats officiels de CAGS et constatez notre engagement envers l'excellence.",
  alternates: {
    canonical: 'https://cagsgrp.com/certificates/certificatesFr', // <-- Confirm your domain
  },
  openGraph: {
     title:'Nos Certifications ISO et Normes de Qualité | CAGS',
description:"Découvrez les certificats officiels de CAGS et constatez notre engagement envers l'excellence.",

    url: 'https://cagsgrp.com/certificates/certificatesFr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Nos Certifications ISO et Normes de Qualité | CAGS",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:' Nos Certifications ISO et Normes de Qualité | CAGS',
description:"Découvrez les certificats officiels de CAGS et constatez notre engagement envers l'excellence..",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const certificates = () => {
  return (
    <main>
      <Breadcrumb /> 
      <CertificateSection />
      <CommitmentSection/>
      <FooterFr />
    </main>
  );
};

export default certificates;