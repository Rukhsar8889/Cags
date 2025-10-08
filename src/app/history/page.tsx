import React from 'react';
import Breadcrumb from '../components/history/Breadcrumb';
import HistorySection from '../components/history/HistorySection'; 
import CommitmentSection from '../components/history/CommitmentSection';
import TimelineSection from '../components/history/TimelineSection';
import Footer from '../components/Footer';
import { Metadata } from 'next';
export const metadata: Metadata = {
   publisher: "CAGS",
   keywords: [
   'CAGS history','Company milestones','Worldwide tobacco brand','Brand legacy',
  ],
     title: 'The History & Milestones of CAGS Tobacco',
description:"At CAGS, we take pride in our history. We have established our legacy as a distinguished worldwide tobacco brand.",
  alternates: {
    canonical: 'https://cagsgrp.com/history', // <-- Confirm your domain
  },
  openGraph: {
    title: "The History & Milestones of CAGS Tobacco",
description:"At CAGS, we take pride in our history. We have established our legacy as a distinguished worldwide tobacco brand.",

    url: 'https://cagsgrp.com/history', // <-- Confirm your domain
    siteName: 'Cagsgrp',
    images: [
      {
        url: '/about/4204f3afad75491bb45f78b21a62dc6f.png', // You need to create this image in /public
        width: 1200,
        height: 630,
        alt: 'The History & Milestones of CAGS Tobacco',
      },
    ],
    type: 'website',
  },
    twitter: {
    card: 'summary_large_image',
    title: "The History & Milestones of CAGS Tobacco",
description:"At CAGS, we take pride in our history. We have established our legacy as a distinguished worldwide tobacco brand.",

    images: ['/social-image-tobacco.jpg'], // <-- Use the same image
  },
};

const AboutPage = () => {
  return (
    <main>
      <Breadcrumb />
      <HistorySection />
      <TimelineSection/>
      <CommitmentSection/>
      <Footer />
    </main>
  );
};

export default AboutPage;