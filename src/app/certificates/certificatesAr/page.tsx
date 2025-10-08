//'use client';
//import { useState, useEffect } from 'react';

import Breadcrumb from '@/app/components/certificates/BreadcrumbAr';
import CertificateSection from '@/app/components/certificates/CertificateSectionAr'; 
import CommitmentSection from '@/app/components/certificates/CommitmentSectionAr';
import FooterAr from '@/app/components/FooterAr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'شهادات أيزو كاغس','شهادات معترف بها دولياً','معايير جودة الشركة','ضمان الجودة الفائقة','معايير صناعة التبغ'
   ],
title:'شهادات الأيزو الدولية ومعايير الجودة العالمية | كاغس',
description:"تصفح شهادات كاغس الرسمية وشاهد تفانينا في تحقيق التميز. إن شهادات الأيزو الخاصة بنا هي ضمانكم للجودة الفائقة والأمان.",
  alternates: {
    canonical: 'https://cagsgrp.com/certificates/certificatesAr', // <-- Confirm your domain
  },
  openGraph: {
     title:'شهادات الأيزو الدولية ومعايير الجودة العالمية | كاغس',
description:"تصفح شهادات كاغس الرسمية وشاهد تفانينا في تحقيق التميز. إن شهادات الأيزو الخاصة بنا هي ضمانكم للجودة الفائقة والأمان.",

    url: 'https://cagsgrp.com/certificates/certificatesAr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "شهادات الأيزو الدولية ومعايير الجودة العالمية | كاغس",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:'شهادات الأيزو الدولية ومعايير الجودة العالمية | كاغس',
description: "تصفح شهادات كاغس الرسمية وشاهد تفانينا في تحقيق التميز. إن شهادات الأيزو الخاصة بنا هي ضمانكم للجودة الفائقة ",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const certificates = () => {
  return (
    <main>
      <Breadcrumb /> 
      <CertificateSection />
      <CommitmentSection/>
      <FooterAr />
    </main>
  );
};

export default certificates;