import React from 'react';
import CareerPageAr from '@/app/components/career/CareerPageAr';
import { Metadata } from 'next';

export const metadata: Metadata = {
    publisher: "CAGS",
    keywords: [
      'وظائف CAGS', 'وظائف في صناعة التبغ',
      'وظائف تبغ الشيشة', 'وظائف ورق لف السجائر', 'وظائف أنابيب السجائر'
    ],
    title: "وظائف في مجال تبغ الشيشة، ورق لف السجائر وأنابيب السجائر | انضم إلى CAGS",
    description: "أشعل مسيرتك المهنية في CAGS، استكشف فرص العمل وانضم إلى فريقنا الذي ينتج تبغ الشيشة وورق لف السجائر وأنابيب السجائر عالية الجودة.",
    alternates: {
        canonical: 'https://cagsgrp.com/career/careerAr',
    },
    openGraph: {
        title: 'وظائف في مجال تبغ الشيشة، ورق لف السجائر وأنابيب السجائر | انضم إلى CAGS',
        description: "أشعل مسيرتك المهنية في CAGS، الشركة الرائدة عالميًا. استكشف فرص العمل وانضم إلى فريقنا الذي ينتج تبغ الشيشة وورق لف السجائر وأنابيب السجائر عالية الجودة.",
        url: 'https://cagsgrp.com/career/careerAr',
        siteName: 'Cagsgrp',
        images: [
            {
                url: '/about/4204f3afad75491bb45f78b21a62dc6f.png',
                width: 1200,
                height: 630,
                alt: "وظائف في CAGS: تبغ الشيشة، ورق لف السجائر وأنابيب السجائر",
            },
        ],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'وظائف في مجال تبغ الشيشة، ورق لف السجائر وأنابيب السجائر | انضم إلى CAGS',
        description: "أشعل مسيرتك المهنية في CAGS، الشركة الرائدة عالميًا. استكشف فرص العمل وانضم إلى فريقنا الذي ينتج تبغ الشيشة وورق لف السجائر وأنابيب السجائر عالية الجودة.",
        images: ['/social-image-tobacco.jpg'],
    },
};

const Career = () => {
  return (
    <main>
      <CareerPageAr />
       
    </main>
  );
};

export default Career;