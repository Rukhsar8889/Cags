import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CAGS | Rolling Papers, Cigarette Tubes & Shisha Tobacco",
  description:
    "CAGS, a global tobacco company with 40+ years of expertise. Premium rolling papers, cigarette tubes, waterpipe, and shisha tobacco distributed worldwide.",
  keywords:
    "rolling paper, cigarette tubes,Shisha Tobacco, tobacco company, waterpipe tobacco brand, global tobacco distributor, premium rolling papers",
 // START: Canonical Tag Addition
  alternates: {
    canonical: 'https://cagsgrp.com/home',
  },
    openGraph: {
    title: "CAGS | Rolling Papers, Cigarette Tubes & shisha Tobacco",
    description:
      "CAGS is a global leader in rolling papers, cigarette tubes, and shisha tobacco products. Distributed across 33 countries with 40+ years of heritage.",
    url: "https://cagsgrp.com/home",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CAGS Shisha Tobacco Products",
      },
    ],
    type: "website",
  },
};
