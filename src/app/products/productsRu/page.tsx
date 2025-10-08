
import ProductGridRu from '../../components/ProductGridRu';
import ProductinfosectionRu from "@/app/components/products/infosectionRu";
import BreadcrumbRu from './BreadcrumbRu';
import FooterRu from '@/app/components/FooterRu';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'Табак для кальяна онлайн','Бумага для самокруток CAGS','Аксессуары для кальяна'
],
   
title:"Табак для Кальяна | Бумага для Самокруток | Сигаретные Гильзы ",
description:"CAGS предлагает высококачественный табак для кальяна, бумагу для самокруток, сигаретные гильзы и широкий ассортимент аксессуаров для кальяна.",
  alternates: {
    canonical: 'https://cagsgrp.com/products/productsRu', // <-- Confirm your domain
  },
  openGraph: {
title:"Табак для Кальяна | Бумага для Самокруток | Сигаретные Гильзы | Аксессуары для Кальяна ",
description:"CAGS предлагает высококачественный табак для кальяна, бумагу для самокруток, сигаретные гильзы и широкий ассортимент аксессуаров для кальяна.",

    url: 'https://cagsgrp.com/products/productsRu', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Табак для Кальяна | Бумага для Самокруток | Сигаретные Гильзы | Аксессуары для Кальяна",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"Табак для Кальяна | Бумага для Самокруток | Сигаретные Гильзы | Аксессуары для Кальяна | CAGS",
description:"CAGS предлагает высококачественный табак для кальяна, бумагу для самокруток, сигаретные гильзы и широкий ассортимент аксессуаров для кальяна.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const ProductsRu = () => {
    return(
    <main>
      <BreadcrumbRu />
      <ProductinfosectionRu/>
      <ProductGridRu />
      <FooterRu />
    </main>
    );
}

export default  ProductsRu;