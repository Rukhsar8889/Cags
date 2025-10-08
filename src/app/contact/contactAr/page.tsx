import React from 'react';
import ContactPageAr from "@/app/components/Contact/ContactPageAr";
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'كن موزعًا لكاغس','شبكة توزيع كاغس','فرص الشراكة','دعم الإنتاج','دعم العمليات','الدعم التسويقي','انضم إلى رحلة كاغس',
  ],
title:"كن موزعًا لكاغس | اتصل بنا لمعرفة التفاصيل",
description:"انضم إلى شبكة توزيع كاغس. نبحث عن شركاء يشاركوننا رحلتنا، مع دعم كامل في الإنتاج والعمليات والتسويق.",
 alternates: {
    canonical: 'https://cagsgrp.com/contact/contactAr', // <-- Confirm your domain
  },
  openGraph: {
     title:'كن موزعًا لكاغس | اتصل بنا لمعرفة التفاصيل',
description:"انضم إلى شبكة توزيع كاغس. نبحث عن شركاء يشاركوننا رحلتنا، مع دعم كامل في الإنتاج والعمليات والتسويق.",

    url: 'https://cagsgrp.com/contact/contactAr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "كن موزعًا لكاغس | اتصل بنا لمعرفة التفاصيل",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:'كن موزعًا لكاغس | اتصل بنا لمعرفة التفاصيل',
description:"انضم إلى شبكة توزيع كاغس. نبحث عن شركاء يشاركوننا رحلتنا، مع دعم كامل في الإنتاج والعمليات والتسويق.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const Contact = () => {
  return (
    <main>
      <ContactPageAr/>
    </main>
  );
};

export default Contact;