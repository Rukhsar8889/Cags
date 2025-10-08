import React from 'react';
import ContactPageFr from "@/app/components/Contact/ContactPageFr";
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'Devenez distributeur CAGS','Réseau de distribution CAGS','Opportunités de partenariat','Soutien à la production','Soutien opérationnel','Soutien marketing',"'Rejoignez l'aventure CAGS'",
  ],
   
title:"Devenez Distributeur CAGS | Contactez-nous pour les détails",
description:"Rejoignez le réseau de distribution CAGS. Nous cherchons des partenaires pour partager notre aventure, opérations et marketing.",
  alternates: {
    canonical: 'https://cagsgrp.com/contact/contactFr', // <-- Confirm your domain
  },
  openGraph: {
     title:'Devenez Distributeur CAGS | Contactez-nous pour les détails',
description:"Rejoignez le réseau de distribution CAGS. Nous cherchons des partenaires pour partager notre aventure, avec notre soutien complet en production, opérations et marketing.",

    url: 'https://cagsgrp.com/contact/contactFr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Devenez Distributeur CAGS | Contactez-nous pour les détails",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:'Devenez Distributeur CAGS | Contactez-nous pour les détails',
description:"Rejoignez le réseau de distribution CAGS. Nous cherchons des partenaires pour partager notre aventure, avec notre soutien complet en production, opérations et marketing.",
   images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const Contact = () => {
  return (
    <main>
      <ContactPageFr/>
    </main>
  );
};

export default Contact;