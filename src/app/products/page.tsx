
import ProductGrid from '../components/ProductGrid';
import Productinfosection from "@/app/components/products/infosection";
import Breadcrumb from './Breadcrumb';
import Footer from '../components/Footer';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'Shisha tobacco online','CAGS rolling papers','Waterpipe and shisha accessories','Buy cigarette filter tubes'
],
   
title:"Shisha Tobacco | Rolling Papers | Cigarette Tubes | Waterpipe Accessories | CAGS",
description:"CAGS offer high-quality shisha tobacco, rolling papers, cigarette tubes, and a wide range of waterpipe accessories.",
  alternates: {
    canonical: 'https://cagsgrp.com/products', // <-- Confirm your domain
  },
  openGraph: {
title:"Shisha Tobacco | Rolling Papers | Cigarette Tubes | Waterpipe Accessories | CAGS",
description:"CAGS offer high-quality shisha tobacco, rolling papers, cigarette tubes, and a wide range of waterpipe accessories.",

    url: 'https://cagsgrp.com/products', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Shisha Tobacco | Rolling Papers | Cigarette Tubes | Waterpipe Accessories",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"Shisha Tobacco | Rolling Papers | Cigarette Tubes | Waterpipe Accessories | CAGS",
description:"CAGS offer high-quality shisha tobacco, rolling papers, cigarette tubes, and a wide range of waterpipe accessories.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const Products = () => {
    return(
    <main>
      <Breadcrumb />
      <Productinfosection/>
      <ProductGrid />
      <Footer />
    </main>
    );
}

export default  Products;