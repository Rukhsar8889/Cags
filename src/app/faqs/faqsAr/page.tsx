import React from 'react';
import FAQsPage from '@/app/components/FAQs/FAQsPageAr';
import { Metadata } from 'next';

export const metadata: Metadata = {
    publisher: "CAGS",
    keywords: [
      'ورق لف السجائر', 'الأسئلة الشائعة لـ CAGS',
      'تبغ الشيشة', 'أنابيب السجائر'
    ],
    title: "الأسئلة الشائعة: إجابات لأسئلتكم حول تبغ الشيشة، ورق لف السجائر وأنابيب السجائر",
    description: "ابحث عن إجابات لجميع أسئلتك حول CAGS. قسم الأسئلة الشائعة الرسمي لدينا يغطي تبغ الشيشة، ورق لف السجائر، وأنابيب السجائر.",
    alternates: {
        canonical: 'https://cagsgrp.com/faqs/faqsAr',
    },
    openGraph: {
        title: 'الأسئلة الشائعة: إجابات لأسئلتكم حول تبغ الشيشة، ورق لف السجائر وأنابيب السجائر',
        description: "ابحث عن إجابات لجميع أسئلتك حول CAGS. قسم الأسئلة الشائعة الرسمي لدينا يغطي تبغ الشيشة، ورق لف السجائر، وأنابيب السجائر.",
        url: 'https://cagsgrp.com/faqs/faqsAr',
        siteName: 'Cagsgrp',
        images: [
            {
                url: '/about/4204f3afad75491bb45f78b21a62dc6f.png',
                width: 1200,
                height: 630,
                alt: "الأسئلة الشائعة: تبغ الشيشة، ورق لف السجائر وأنابيب السجائر",
            },
        ],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'الأسئلة الشائعة: إجابات لأسئلتكم حول تبغ الشيشة، ورق لف السجائر وأنابيب السجائر',
        description: "ابحث عن إجابات لجميع أسئلتك حول CAGS. قسم الأسئلة الشائعة الرسمي لدينا يغطي تبغ الشيشة، ورق لف السجائر، وأنابيب السجائر.",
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