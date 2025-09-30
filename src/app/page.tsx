import type { Metadata } from "next";
import PageClient from "./PageClient"; // 👈 new client-only component

export const metadata: Metadata = {
  title: "Rolling Papers, Cigarette Tubes, Shisha Tobacco, Accessories | CAGS",
  keywords: [ 'tobacco', 'rolling papers', 'cigarette tubes', 'shisha tobacco', 'waterpipe tobacco', 'accessories', 'wholesale', 'private label'],
  publisher: "CAGS",
  authors: [{ name: "Rukhsar Nasir", url: "https://www.linkedin.com/in/rukhsar-nasir" }],
  description:
    "Discover CAGS, a global tobacco company with 40+ years of expertise. Rolling papers, cigarette tubes, waterpipe and shisha tobacco distributed worldwide.",
  alternates: {
    canonical: "https://cagsgrp.com",
    languages: {
      en: "https://cagsgrp.com",
      fr: "https://cagsgrp.com/home/HomeFr",
      ru: "https://cagsgrp.com/home/HomeRu",
      ar: "https://cagsgrp.com/home/HomeAr",
    },
  },
};

export default function Page() {
  return <PageClient />; // ✅ client logic is inside PageClient
}
