import React from 'react';
import FAQsPage from '../components/FAQs/FAQsPage';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'Rolling Papers','CAGS faqs',
'Sisha Tobacco', 'Cigarette Tubes',
 ],
   
title:"FAQ: Your Questions on Sisha Tobacco, Rolling Papers & Tubes Answered",
description:"Find answers to all your questions about CAGS. Our official FAQ covers our Sisha Tobacco, Rolling Papers, Cigarette Tubes.",
  alternates: {
    canonical: 'https://cagsgrp.com/faqs', // <-- Confirm your domain
  },
  openGraph: {
     title:'FAQ: Your Questions on Sisha Tobacco, Rolling Papers & Tubes Answered',
description:"Find answers to all your questions about CAGS. Our official FAQ covers our Sisha Tobacco, Rolling Papers, Cigarette Tubes.",
 
    url: 'https://cagsgrp.com/faqs', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "faqs: Sisha Tobacco, Rolling Papers and Cigarette Tubes",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:'FAQ: Your Questions on Sisha Tobacco, Rolling Papers & Tubes Answered',
description:"Find answers to all your questions about CAGS. Our official FAQ covers our Sisha Tobacco, Rolling Papers, Cigarette Tubes.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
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