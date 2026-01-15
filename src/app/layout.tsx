import 'bootstrap/dist/css/bootstrap.min.css';
import { Lato } from "next/font/google";
import "./globals.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import ClientLayout from './components/ClientLayout';
import { LanguageProvider } from "@/app/contexts/LanguageContext"; 
import Script from 'next/script';
import type { Metadata } from 'next';

// ✅ Imports for tracking
import { headers } from 'next/headers';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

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
    icon: '/fav.png',       
    shortcut: '/fav.png',   
    apple: '/fav.png', 
  },
 };

// Helper function to fetch from a URL with a timeout (increased to 8 seconds)
async function fetchWithTimeout(url: string, timeout: number = 8000): Promise<{ success: boolean; data: any }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!response.ok) {
      console.error(`Fetch failed for ${url} with status ${response.status}`);
      return { success: false, data: null };
    }
    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      console.error(`Fetch timed out: ${url}`);
    } else {
      console.error(`Fetch error for ${url}:`, error);
    }
    return { success: false, data: null };
  }
}


// ✅ Helper Function: Get Real Location Data (More Robust)
async function getVisitorGeoData(ip: string): Promise<{ country: string | null; city: string | null; query: string | null } | null> {
  try {
    let finalIp = ip;
    // For local testing, an empty IP string tells the APIs to use the request's IP
    if (ip === '::1' || ip === '127.0.0.1' || ip === 'Unknown IP') {
      finalIp = ''; 
    }

    // --- Attempt 1: ip-api.com ---
    const ipApiUrl = `http://ip-api.com/json/${finalIp}`;
    const { success: ipApiSuccess, data: ipApiData } = await fetchWithTimeout(ipApiUrl);
    if (ipApiSuccess && ipApiData.status === 'success') {
      return {
        country: ipApiData.country,
        city: ipApiData.city,
        query: ipApiData.query,
      };
    }

    // --- Attempt 2: freegeoip.app (Fallback) ---
    const freeGeoIpUrl = `https://freegeoip.app/json/${finalIp}`;
    const { success: freeGeoIpSuccess, data: freeGeoIpData } = await fetchWithTimeout(freeGeoIpUrl);
    if (freeGeoIpSuccess && freeGeoIpData.country_name) {
      return {
        country: freeGeoIpData.country_name,
        city: freeGeoIpData.city,
        query: freeGeoIpData.ip,
      };
    }

    // --- Attempt 3: ipapi.co (Second Fallback) ---
    const ipApiCoUrl = `https://ipapi.co/${finalIp ? finalIp + '/' : ''}json/`;
    const { success: ipApiCoSuccess, data: ipApiCoData } = await fetchWithTimeout(ipApiCoUrl);
    if (ipApiCoSuccess && !ipApiCoData.error) {
      return {
        country: ipApiCoData.country_name,
        city: ipApiCoData.city,
        query: ipApiCoData.ip,
      };
    }

  } catch (error) {
    console.error(`All GeoIP lookups failed for IP: ${ip}`, error);
  }
  return null;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) 
{
  // --- VISITOR TRACKING & BLOCKING LOGIC START ---
  
  // Initialize variables
  let finalIp = "Unknown IP";
  let country = "Unknown";
  let city = "Unknown City";
  let userAgent = "Unknown Device";
  let isBlocked = false;

  try {
    const headerList = await headers();
    
    // 1. Get raw IP
    const forwardedFor = headerList.get("x-forwarded-for");
    const initialIp = forwardedFor ? forwardedFor.split(',')[0] : "::1";
    
    // 2. Fetch Detailed Geo Data
    const geoData = await getVisitorGeoData(initialIp);

    // 3. Set Data
    finalIp = geoData?.query || initialIp; 
    country = geoData?.country || headerList.get("x-vercel-ip-country") || "Unknown Country";
    city = geoData?.city || "Unknown City";
    userAgent = headerList.get("user-agent") || "Unknown Device";
    
    // 4. CHECK IF COUNTRY IS TURKEY (Blocking Logic)
    // We check for common variations of the name just to be safe
    const blockedCountries = ['Turkey', 'Türkiye', 'Turkiye'];
    if (blockedCountries.includes(country)) {
      isBlocked = true;
    }

    // 5. Log the visit
    const now = new Date();
    const visitData = {
      status: isBlocked ? "BLOCKED" : "ALLOWED",
      ip: finalIp,
      country: country,
      city: city,
      userAgent: userAgent,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      timestamp: now.toISOString()
    };

    // In development, save to a local JSON file. This is useful for quick debugging.
    if (process.env.NODE_ENV === 'development') {
      const filePath = path.join(process.cwd(), 'visitor_logs.json');
      let logs = [];
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        if (fileContent) {
          try { logs = JSON.parse(fileContent); } catch (_e) { logs = []; }
        }
      }
      logs.push(visitData);
      fs.writeFileSync(filePath, JSON.stringify(logs, null, 2));
    }

    // TODO: In production (and optionally dev), save to your database here.
    // This ensures data persists correctly, especially in serverless environments.
    // Example: await db.logs.create({ data: visitData });

  } catch (error) {
    console.error("Tracking System Error:", error instanceof Error ? error.message : error);
  }
  // --- VISITOR TRACKING & BLOCKING LOGIC END ---


  // --- RENDER BLOCKED PAGE IF TURKEY ---
  if (isBlocked) {
    return (
      <html lang="en">
        <head>
          <title>Access Restricted</title>
          {/* Keep Google Analytics if you want to track blocked hits, otherwise remove */}
        </head>
        <body className={latoFont.className} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f8f9fa', margin: 0 }}>
          <div style={{ textAlign: 'center', padding: '40px', maxWidth: '600px', backgroundColor: 'white', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <h2 style={{ color: '#333', marginBottom: '20px', fontWeight: 'bold' }}>Welcome to CAGS</h2>
            <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.6' }}>
              We appreciate your interest in our products. 
              <br /><br />
              However, due to regional policies, our website is currently 
              unavailable.
            </p>
            <p style={{ marginTop: '15px', fontSize: '14px', color: '#999' }}>
              Thank you for your understanding.
            </p>
          </div>
        </body>
      </html>
    );
  }

  // --- RENDER NORMAL WEBSITE IF NOT BLOCKED ---
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Analytics & GTM Scripts */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-WW96XFSD2F"
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-WW96XFSD2F');
            `,
          }}
        />
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KVMPG68P');`,
          }}
        />

      </head>
      <body className={latoFont.className} suppressHydrationWarning>
{/**/} 
<noscript>
  <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KVMPG68P"
    height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe>
</noscript>
{/**/}

        <LanguageProvider> 
          <ClientLayout>
            {children}
          </ClientLayout>
        </LanguageProvider>
      </body>
    </html>
  );
}