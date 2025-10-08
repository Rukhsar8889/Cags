import React from 'react';
import ContactPageRu from "@/app/components/Contact/ContactPageRu";
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'Станьте дистрибьютором CAGS','Дистрибьюторская сеть CAGS','Партнерские возможности','Производственная поддержка','Операционная поддержка','Маркетинговая поддержка','Присоединяйтесь к пути CAGS',
  ],
   
title:"Станьте дистрибьютором CAGS | Свяжитесь с нами для подробностей",
description:"Присоединяйтесь к дистрибьюторской сети CAGS. Мы ищем партнеров для нашего совместного пути.",
  alternates: {
    canonical: 'https://cagsgrp.com/contact/contactRu', // <-- Confirm your domain
  },
  openGraph: {
     title:'Станьте дистрибьютором CAGS | Свяжитесь с нами для подробностей',
description:"Присоединяйтесь к дистрибьюторской сети CAGS. Мы ищем партнеров для нашего совместного пути, предлагая полную поддержку в производстве, операциях и маркетинге.",

    url: 'https://cagsgrp.com/contact/contactRu', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Станьте дистрибьютором CAGS | Свяжитесь с нами для подробностей",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
     title:'Станьте дистрибьютором CAGS | Свяжитесь с нами для подробностей',
description:"Присоединяйтесь к дистрибьюторской сети CAGS. Мы ищем партнеров для нашего совместного пути, предлагая полную поддержку в производстве, операциях и маркетинге.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const Contact = () => {
  return (
    <main>
      <ContactPageRu/>
    </main>
  );
};

export default Contact;