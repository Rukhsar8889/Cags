//'use client';
//import { useState, useEffect } from 'react';

import Breadcrumb from '@/app/components/certificates/BreadcrumbRu';
import CertificateSection from '@/app/components/certificates/CertificateSectionRu'; 
import CommitmentSection from '@/app/components/certificates/CommitmentSectionRu';
import FooterRu from '@/app/components/FooterRu';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'ISO сертификаты CAGS','международно признанные сертификаты','стандарты качества компании','гарантия превосходного качества','стандарты табачной индустрии'  ],
     title:' Наши сертификаты ISO и стандарты качества | CAGS',
description:"Ознакомьтесь с официальными сертификатами CAGS и убедитесь в нашей приверженности совершенству.",
  alternates: {
    canonical: 'https://cagsgrp.com/certificates/certificatesRu', // <-- Confirm your domain
  },
  openGraph: {
     title:' Наши сертификаты ISO и стандарты качества | CAGS',
description:"Ознакомьтесь с официальными сертификатами CAGS и убедитесь в нашей приверженности совершенству.",

    url: 'https://cagsgrp.com/certificates/certificatesRu', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: " Наши сертификаты ISO и стандарты качества | CAGS",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:' Наши сертификаты ISO и стандарты качества | CAGS',
description:"Ознакомьтесь с официальными сертификатами CAGS и убедитесь в нашей приверженности совершенству.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const certificates = () => {
  return (
    <main>
      <Breadcrumb /> 
      <CertificateSection />
      <CommitmentSection/>
      <FooterRu />
    </main>
  );
};

export default certificates;