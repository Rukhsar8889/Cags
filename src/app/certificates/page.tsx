//'use client';
//import { useState, useEffect } from 'react';

import Breadcrumb from '../components/certificates/Breadcrumb';
import CertificateSection from '../components/certificates/CertificateSection'; 
import CommitmentSection from '../components/certificates/CommitmentSection';
import Footer from '../components/Footer';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
 'CAGS ISO certifications','internationally recognized certificates','company quality standards','superior quality assurance','tobacco industry standards',
  ],
     title:' Our ISO Certifications & Quality Standards | CAGS',
description:"Explore CAGS's official certificates and witness our dedication to excellence.",
  alternates: {
    canonical: 'https://cagsgrp.com/certificates', // <-- Confirm your domain
  },
  openGraph: {
    title: "Our ISO Certifications & Quality Standards | CAGS",
description:"Explore CAGS's official certificates and witness our dedication to excellence. Our ISO certifications serve as your guarantee of superior quality and safety",

    url: 'https://cagsgrp.com/certificates', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Our ISO Certifications & Quality Standards | CAGS",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "Our ISO Certifications & Quality Standards | CAGS",
description:"Explore CAGS's official certificates and witness our dedication to excellence.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const certificates = () => {
  return (
    <main>
      <Breadcrumb /> 
      <CertificateSection />
      <CommitmentSection/>
      <Footer />
    </main>
  );
};

export default certificates;