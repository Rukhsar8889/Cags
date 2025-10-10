import React from 'react';
import FAQsPage from '@/app/components/FAQs/FAQsPageRu';
import { Metadata } from 'next';

export const metadata: Metadata = {
    publisher: "CAGS",
    keywords: [
      'Бумага для самокруток', 'Частые вопросы CAGS',
      'Табак для кальяна', 'Сигаретные гильзы'
    ],
    title: "FAQ: табаке для кальяна, бумаге для самокруток и гильзах",
    description: "Найдите ответы на все ваши вопросы о CAGS. Наш официальный раздел FAQ охватывает наш табак для кальяна, бумагу для самокруток и сигаретные гильзы.",
    alternates: {
        canonical: 'https://cagsgrp.com/faqs/faqsRu',
    },
    openGraph: {
        title: 'FAQ: Ответы на ваши вопросы о табаке для кальяна, бумаге для самокруток и гильзах',
        description: "Найдите ответы на все ваши вопросы о CAGS. Наш официальный раздел FAQ охватывает наш табак для кальяна, бумагу для самокруток и сигаретные гильзы.",
        url: 'https://cagsgrp.com/faqs/faqsRu',
        siteName: 'Cagsgrp',
        images: [
            {
                url: '/about/4204f3afad75491bb45f78b21a62dc6f.png',
                width: 1200,
                height: 630,
                alt: "Частые вопросы: Табак для кальяна, бумага для самокруток и сигаретные гильзы",
            },
        ],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'FAQ: Ответы на ваши вопросы о табаке для кальяна, бумаге для самокруток и гильзах',
        description: "Найдите ответы на все ваши вопросы о CAGS. Наш официальный раздел FAQ охватывает наш табак для кальяна, бумагу для самокруток и сигаретные гильзы.",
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