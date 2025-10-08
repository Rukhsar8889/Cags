
import ProductGridAr from '../../components/ProductGridAr';
import ProductinfosectionAr from "@/app/components/products/infosectionAr";
import BreadcrumbAr from './BreadcrumbAr';
import FooterAr from '@/app/components/FooterAr';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
'تبغ الشيشة أونلاين','ورق لف كاغس','اكسسوارات النارجيلة والشيشة','شراء أنابيب فلاتر السجائر'
],
   
title:"تبغ الشيشة | ورق لف | أنابيب السجائر | اكسسوارات النارجيلة | كاغس",
description:"تقدم كاغس تبغ شيشة عالي الجودة، وورق لف، وأنابيب سجائر، ومجموعة واسعة من اكسسوارات النارجيلة.",
    alternates: {
    canonical: 'https://cagsgrp.com/products/productsAr', // <-- Confirm your domain
  },
  openGraph: {
title:"تبغ الشيشة | ورق لف | أنابيب السجائر | اكسسوارات النارجيلة | كاغس",
description:"تقدم كاغس تبغ شيشة عالي الجودة، وورق لف، وأنابيب سجائر، ومجموعة واسعة من اكسسوارات النارجيلة.",
   
    url: 'https://cagsgrp.com/products/productsAr', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: "تبغ الشيشة | ورق لف | أنابيب السجائر | اكسسوارات النارجيلة | كاغس",
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
title:"تبغ الشيشة | ورق لف | أنابيب السجائر | اكسسوارات النارجيلة | كاغس",
description:"تقدم كاغس تبغ شيشة عالي الجودة، وورق لف، وأنابيب سجائر، ومجموعة واسعة من اكسسوارات النارجيلة.",
    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};


const ProductsAr = () => {
    return(
    <main>
      <BreadcrumbAr />
      <ProductinfosectionAr />
      <ProductGridAr />
      <FooterAr />
    </main>
    );
}

export default  ProductsAr ;