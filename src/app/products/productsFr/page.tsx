
import ProductGridFr from '../../components/ProductGridFr';
import ProductinfosectionFr from "@/app/components/products/infosectionFr";
import BreadcrumbFr from './BreadcrumbFr';
import FooterFr from '@/app/components/FooterFr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'Tabac à chicha en ligne','Feuilles à rouler CAGS','Accessoires pour narguilé et chicha','Acheter tubes à cigarettes avec filtre'
],
title:"Tabac à Chicha | Feuilles à Rouler | Tubes à Cigarettes ",
description:"CAGS propose du tabac à chicha de haute qualité, des feuilles à rouler, des tubes à cigarettes, ainsi qu'une large gamme d'accessoires pour narguilé.",
 alternates: {
    canonical: 'https://cagsgrp.com/products/productsFr', // <-- Confirm your domain
  },
  openGraph: {
title:"Tabac à Chicha | Feuilles à Rouler | Tubes à Cigarettes | Accessoires pour Narguilé | CAGS",
description:"CAGS propose du tabac à chicha de haute qualité, des feuilles à rouler, des tubes à cigarettes, ainsi qu'une large gamme d'accessoires pour narguilé.",

    url: 'https://cagsgrp.com/products/productsFr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "Tabac à Chicha | Feuilles à Rouler | Tubes à Cigarettes | Accessoires pour Narguilé",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"Tabac à Chicha | Feuilles à Rouler | Tubes à Cigarettes | Accessoires pour Narguilé | CAGS",
description:"CAGS propose du tabac à chicha de haute qualité, des feuilles à rouler, des tubes à cigarettes, ainsi qu'une large gamme d'accessoires pour narguilé.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const ProductsFr = () => {
    return(
    <main>
      <BreadcrumbFr />
      <ProductinfosectionFr/>
      <ProductGridFr />
      <FooterFr />
    </main>
    );
}

export default  ProductsFr;