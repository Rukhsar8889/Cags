
import 'bootstrap/dist/css/bootstrap.min.css';
import { Lato } from "next/font/google";
import "./globals.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import ClientLayout from './components/ClientLayout';
import { LanguageProvider } from "@/app/contexts/LanguageContext";  // ✅ import provider
import type { Metadata } from 'next';
import { Analytics } from "@vercel/analytics/next";
const latoFont = Lato({ 
  subsets: ["latin"], 
  weight: ['400', '700'], 
  display: 'swap'
});
export const metadata: Metadata = {
 metadataBase: new URL('https://cagsgrp.com'), 
  title: 'CAGS | Rolling Papers, Cigarette Tubes & Shisha Tobacco Accessories',
  description: 'Discover CAGS, a global tobacco company with 40+ years of expertise. Premium rolling papers, cigarette tubes, waterpipe, and shisha tobacco distributed worldwide.',
  icons: {
    icon: '/fav.png',       // default
    shortcut: '/fav.png',   // optional
    apple: '/fav.png', // optional (for iOS)
  },
 };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) 
{
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
{/*<!-- Google tag (gtag.js) -->*/}
<script async src="https://www.googletagmanager.com/gtag/js?id=G-WW96XFSD2F"></script>
<script dangerouslySetInnerHTML={{ __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){ 
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', 'G-WW96XFSD2F');
` }} />

{/*<!-- Google Tag Manager -->*/}
<script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KVMPG68P');` }} />

      </head>
      <body className={latoFont.className} suppressHydrationWarning>
{/*<!-- Google Tag Manager (noscript) -->*/} 
<noscript>
  <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KVMPG68P"
    height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
</noscript>
{/*<!-- End Google Tag Manager (noscript) -->*/}

        <LanguageProvider>   {/* ✅ wrap here */}
          <ClientLayout>
            {children}
          </ClientLayout>
          
        </LanguageProvider>
      </body>
    </html>
  );
}
