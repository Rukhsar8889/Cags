import React from 'react';
import ContactPage from '../components/Contact/ContactPage';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'Become a CAGS Distributor','CAGS distribution network','Partnership opportunities','Production support','Operation support','Marketing support','Join CAGS journey'
 ],
   
title:"Become a CAGS Distributor | Contact Us for Details",
description:"Join the CAGS distribution network. We're looking for partners to share our journey, backed by our production, operation, and marketing support",
  alternates: {
    canonical: 'https://cagsgrp.com/contact', // <-- Confirm your domain
  },
  openGraph: {
     title:'Become a CAGS Distributor | Contact Us for Details',
description:"Join the CAGS distribution network. We're looking for partners to share our journey, backed by our production, operation, and marketing support",

    url: 'https://cagsgrp.com/contact', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Become a CAGS Distributor | Contact Us for Details",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:'Become a CAGS Distributor | Contact Us for Details',
description:"Join the CAGS distribution network. We're looking for partners to share our journey, backed by our production, operation, and marketing support",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const Contact = () => {
  return (
    <main>
      <ContactPage/>
    </main>
  );
};

export default Contact;