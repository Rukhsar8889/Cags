import React from 'react';
import FAQsPage from '@/app/components/FAQs/FAQsPageFr';
import { Metadata } from 'next';

export const metadata: Metadata = {
    publisher: "CAGS",
    keywords: [
      'Papiers à rouler', 'FAQ de CAGS',
      'Tabac à chicha', 'Tubes à cigarettes'
    ],
    title: "FAQ : sur le tabac à chicha, les papiers à rouler et les tubes",
    description: "Trouvez les réponses à toutes vos questions sur CAGS. Notre FAQ officielle couvre notre tabac à chicha, nos papiers à rouler et nos tubes à cigarettes.",
    alternates: {
        canonical: 'https://cagsgrp.com/faqs/faqsFr',
    },
    openGraph: {
        title: 'FAQ : Réponses à vos questions sur le tabac à chicha, les papiers à rouler et les tubes',
        description: "Trouvez les réponses à toutes vos questions sur CAGS. Notre FAQ officielle couvre notre tabac à chicha, nos papiers à rouler et nos tubes à cigarettes.",
        url: 'https://cagsgrp.com/faqs/faqsFr',
        siteName: 'Cagsgrp',
        images: [
            {
                url: '/about/4204f3afad75491bb45f78b21a62dc6f.png',
                width: 1200,
                height: 630,
                alt: "FAQ : Tabac à chicha, papiers à rouler et tubes à cigarettes",
            },
        ],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'FAQ : Réponses à vos questions sur le tabac à chicha, les papiers à rouler et les tubes',
        description: "Trouvez les réponses à toutes vos questions sur CAGS. Notre FAQ officielle couvre notre tabac à chicha, nos papiers à rouler et nos tubes à cigarettes.",
        images: ['/social-image-tobacco.jpg'],
    },
};
const faqs = () => {
  return (
    <main>
      <FAQsPage />
    </main>
  );
};

export default faqs;