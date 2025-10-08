import React from 'react';
import About from '../components/about/About';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: ['about CAGS','CAGS history','CAGS family-owned','CAGS tobacco brand','CAGS excellence','CAGS commitment','CAGS heritage','CAGS values','CAGS mission','CAGS vision','CAGS products','CAGS services','CAGS team','CAGS community involvement','CAGS sustainability','CAGS innovation','CAGS quality assurance','CAGS customer satisfaction','CAGS partnerships','CAGS industry recognition'],
     title: 'About CAGS | Family-Owned Tobacco Brand | Tobacco Company',
description:"Discover CAGS, a family-owned tobacco brand with a rich heritage and a commitment to excellence.",
  alternates: {
    canonical: 'https://cagsgrp.com/about', // <-- Confirm your domain
  },
  openGraph: {
    title: "About CAGS | Family-Owned Tobacco Brand",
description:"Discover CAGS, a family-owned tobacco brand with a rich heritage and a commitment to excellence.",

    url: 'https://cagsgrp.com/about', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'About CAGS | Overview of our family-owned tobacco brand',
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "about CAGS | Family-Owned Tobacco Brand",
description:"Discover CAGS, a family-owned tobacco brand with a rich heritage and a commitment to excellence.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const AboutPage = () => {
  return (
    <main>
      <About />
    </main>
  );
};

export default AboutPage;