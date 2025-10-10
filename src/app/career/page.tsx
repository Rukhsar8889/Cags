import React from 'react';
import CareerPage from '../components/career/CareerPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
    publisher: "CAGS",
    keywords: [
      'CAGS careers', 'tobacco industry jobs', 
      'Sisha Tobacco careers', 'Rolling Papers jobs', 'Cigarette Tubes positions',
    ],
    title: "Careers in Sisha Tobacco, Rolling Papers & Tubes | Join CAGS",
    description: "Explore job opportunities and join our team producing high-quality Sisha Tobacco, Rolling Papers, and Cigarette Tubes.",
    alternates: {
        canonical: 'https://cagsgrp.com/career', // <-- Confirm your domain
    },
    openGraph: {
        title: 'Careers in Sisha Tobacco, Rolling Papers & Tubes | Join CAGS',
        description: "Ignite your career at CAGS, a global leader. Explore job opportunities and join our team producing high-quality Sisha Tobacco, Rolling Papers, and Cigarette Tubes.",
        url: 'https://cagsgrp.com/career',
        siteName: 'Cagsgrp',
        images: [
            {
                url: '/about/4204f3afad75491bb45f78b21a62dc6f.png',
                width: 1200,
                height: 630,
                alt: "Careers at CAGS: Sisha Tobacco, Rolling Papers and Cigarette Tubes",
            },
        ],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Careers in Sisha Tobacco, Rolling Papers & Tubes | Join CAGS',
        description: " Explore job opportunities and join our team producing high-quality Sisha Tobacco, Rolling Papers, and Cigarette Tubes.",
        images: ['/social-image-tobacco.jpg'],
    },
};

const Career = () => {
  return (
    <main>
      <CareerPage />
       
    </main>
  );
};

export default Career;