"use client";

import React, { useState, useEffect, useRef } from 'react';
import Styles from './style.module.css';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const IconMenu = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M3 4h18v2H3zm0 7h18v2H3zm0 7h18v2H3z" />
  </svg>
);

const IconX = ({ size }: { size: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M19.778 5.636L18.364 4.222 12 10.586 5.636 4.222 4.222 5.636 10.586 12l-6.364 6.364 1.414 1.414L12 13.414l6.364 6.364 1.414-1.414L13.414 12z" />
  </svg>
);

type Translations = {
  [lang: string]: {
    home: string;
    history: string;
    vision: string;
    mission: string;
    certifications: string;
    career: string;
    faqs: string;
    privacy: string;
    overview: string;
    homeUrl: string;
    company: string;
    companyUrl: string;
    overviewUrl: string;
    historyUrl: string;
    visionUrl: string;
    missionUrl: string;
    certificationsUrl: string;
    brands: string;
    brandsUrl: string;
    products: string;
    productsUrl: string;
    distribution: string;
    distributionUrl: string;
    news: string;
    newsUrl: string;
    contact: string;
    contactUrl: string;
    language: string;
    papersUrl: string;
    tubesUrl: string;
    accessoriesUrl: string;
    tobaccoUrl: string;
    careerUrl: string;
    faqsUrl: string;
    privacyUrl: string;
    tubes: string;
    accessories: string;
    tobacco: string;
    papers: string;
    communication: string;
    communicationUrl: string;
    waterpipe: string;
    waterpipeUrl: string;
    tagline: string;
    contactCta: string;
  };
};

export default function TranslatedHeader() {
  <script src="https://analytics.ahrefs.com/analytics.js" data-key="H2CaOJViOWP0I+FgEIjBBg" async></script>
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [language, setLanguage] = useState('English');
  let timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownRefs = {
    company: useRef<HTMLDivElement>(null),
    products: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null)
  };

  const translations: Translations = {
    English: {
      home: "Home", homeUrl: "/",
      company: "Company", companyUrl: "/about",
      brands: "Brands", brandsUrl: "/brands",
      products: "Products", productsUrl: "/products",
      distribution: "Distribution", distributionUrl: '/distribution',
      news: "News", newsUrl: "/events",
      contact: "Contact", contactUrl: "/contact",
      language: "Language",
      career: "Career", careerUrl: "/career",
      faqs: "FAQs", faqsUrl: "/faqs",
      privacy: "Privacy", privacyUrl: "/privacypolicy",
      overview: "Overview", overviewUrl: "/about/overview",
      history: "History", historyUrl: "/history",
      vision: "Vision", visionUrl: "/about/vision",
      mission: "Mission", missionUrl: "/about/mission",
      certifications: "Certifications", certificationsUrl: "/certificates",
      tubes: "Cigarette Tubes", tubesUrl: "/products/tubes",
      accessories: "Accessories", accessoriesUrl: "/products/accessories",
      tobacco: "Tobacco", tobaccoUrl: "/products/tobacco",
      papers: "Rolling Papers", papersUrl: "/products/papers",
      communication: "Contact Us", communicationUrl: "/contact",
      waterpipe: "Waterpipes", waterpipeUrl: "http://www.my10bak.com/",
      tagline: "Join Our Distribution Network and Grow Your Business",
      contactCta: "CONTACT US ➜"

    },
    Russian: {
      home: "Главная", homeUrl: "/home/HomeRu",
      company: "Компания", companyUrl: "/about/aboutRu",
      brands: "Бренды", brandsUrl: "/brands/brandsRu",
      products: "Продукты", productsUrl: "/products/productsRu",
      distribution: "Дистрибуция", distributionUrl: "/distribution/distributionRu",
      news: "Новости", newsUrl: "/events/eventsRu",
      contact: "Контакт", contactUrl: "/contact/contactRu",
      language: "Язык",
      career: "Карьера", careerUrl: "/career/careerRu",
      faqs: "Частые вопросы", faqsUrl: "/faqs/faqsRu",
      privacy: "Конфиденциальность", privacyUrl: "/privacypolicy/privacypolicyRu",
      overview: "Обзор", overviewUrl: "/about/aboutRu",
      history: "История", historyUrl: "/history/historyRu",
      vision: "Видение", visionUrl: "/about/visionRu",
      mission: "Миссия", missionUrl: "/about/missionRu",
      certifications: "Сертификаты", certificationsUrl: "/certificates/certificatesRu",
      tubes: "Трубки", tubesUrl: "/products/productsRu/tubes",
      accessories: "Аксессуары", accessoriesUrl: "/products/productsRu/accessories",
      tobacco: "Табак", tobaccoUrl: "/products/productsRu/tobacco",
      papers: "Бумага", papersUrl: "/products/productsRu/papers",
      communication: "Связь", communicationUrl: "/contact/contactRu",
      waterpipe: "Вода", waterpipeUrl: "http://www.my10bak.com/",
      tagline: "Присоединяйтесь к нашей дистрибьюторской сети и развивайте свой бизнес",
      contactCta: "СВЯЖИТЕСЬ С НАМИ ➜"

    },
    French: {
      home: "Accueil", homeUrl: "/home/HomeFr",
      company: "Entreprise", companyUrl: "/about/aboutFr",
      brands: "Marques", brandsUrl: "/brands/brandsFr",
      products: "Produits", productsUrl: "/products/productsFr",
      distribution: "Distribution", distributionUrl: "/distribution/distributionFr",
      news: "Actualités", newsUrl: "/events/eventsFr",
      contact: "Contact", contactUrl: "/contact/contactFr",
      language: "Langue",
      career: "Carrière", careerUrl: "/career/careerFr",
      faqs: "FAQ", faqsUrl: "/faqs/faqsFr",
      privacy: "Confidentialité", privacyUrl: "/privacypolicy/privacypolicyFr",
      overview: "Aperçu", overviewUrl: "/about/aboutFr",
      history: "Histoire", historyUrl: "/history/historyFr",
      vision: "Vision", visionUrl: "/about/visionFr",
      mission: "Mission", missionUrl: "/about/missionFr",
      certifications: "Certifications", certificationsUrl: "/certificates/certificatesFr",
      tubes: "Tubes", tubesUrl: "/products/productsFr/tubes",
      accessories: "Accessoires", accessoriesUrl: "/products/productsFr/accessories",
      tobacco: "Tabac", tobaccoUrl: "/products/productsFr/tobacco",
      papers: "Papiers", papersUrl: "/products/productsFr/papers",
      communication: "Communication", communicationUrl: "/contact/contactFr",
      waterpipe: "Eau", waterpipeUrl: "http://www.my10bak.com/",
      tagline: "Rejoignez notre réseau de distribution et développez votre entreprise",
      contactCta: "CONTACTEZ-NOUS ➜"

    },
    Arabic: {
      home: "الرئيسية", homeUrl: "/home/HomeAr",
      company: "الشركة", companyUrl: "/about/aboutAr",
      brands: "العلامات التجارية", brandsUrl: "/brands/brandsAr",
      products: "المنتجات", productsUrl: "/products/productsAr/",
      distribution: "التوزيع", distributionUrl: "/distribution/distributionAr",
      news: "الأخبار", newsUrl: "/events/eventsAr",
      contact: "اتصل بنا", contactUrl: "/contact/contactAr",
      language: "لغة",
      career: "وظائف", careerUrl: "/career/careerAr",
      faqs: "الأسئلة الشائعة", faqsUrl: "/faqs/faqsAr",
      privacy: "الخصوصية", privacyUrl: "/privacypolicy/privacypolicyAr",
      overview: "نظرة عامة", overviewUrl: "/about/aboutAr",
      history: "التاريخ", historyUrl: "/history/historyAr",
      vision: "الرؤية", visionUrl: "/about/visionAr",
      mission: "المهمة", missionUrl: "/about/missionAr",
      certifications: "الشهادات", certificationsUrl: "/certificates/certificatesAr",
      tubes: "الأنابيب", tubesUrl: "/products/productsAr/tubes",
      accessories: "الاكسسوارات", accessoriesUrl: "/products/productsAr/accessories",
      tobacco: "التبغ", tobaccoUrl: "/products/productsAr/tobacco",
      papers: "أوراق", papersUrl: "/products/productsAr/papers",
      communication: "التواصل", communicationUrl: "/contact/contactAr",
      waterpipe: "الماء", waterpipeUrl: "http://www.my10bak.com/",
      tagline: "انضم إلى شبكة التوزيع الخاصة بنا وادعم أعمالك التجارية",
      contactCta: "← اتصل بنا"
    }
  };

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    }
  }, []);

  const t = translations[language];
  const otherLanguages = ['English', 'French', 'Russian', 'Arabic'].filter(lang => lang !== language);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    document.documentElement.setAttribute('dir', language === 'Arabic' ? 'rtl' : 'ltr');
    return () => window.removeEventListener('scroll', handleScroll);
  }, [language]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1280;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMenuOpen(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
      
      const isOutsideAllDropdowns = Object.values(dropdownRefs).every(
        ref => ref.current && !ref.current.contains(event.target as Node)
      );
      
      if (isOutsideAllDropdowns && openDropdown) {
        setOpenDropdown(null);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen, openDropdown]);

  useEffect(() => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);
  
  const handleMobileNav = (url: string, e: React.MouseEvent) => {
    e.stopPropagation(); 
    router.push(url);
  };

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenDropdown(null), 300);
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleLanguageChange = (lang: string) => {
    localStorage.setItem('selectedLanguage', lang);
    setLanguage(lang);
    setOpenDropdown(null);
  };

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  const subMenus = {
    company: [
      { name: t.overview, url: t.companyUrl },
      { name: t.history, url: t.historyUrl },
      { name: t.certifications, url: t.certificationsUrl }
    ],
    products: [
      { name: t.papers, url: t.papersUrl },
      { name: t.tubes, url: t.tubesUrl },
      { name: t.tobacco, url: t.tobaccoUrl },
      { name: t.waterpipe, url: t.waterpipeUrl },
      { name: t.accessories, url: t.accessoriesUrl }
    ],
    contact: [
      { name: t.career, url: t.careerUrl },
      { name: t.faqs, url: t.faqsUrl },
      { name: t.communication, url: t.communicationUrl }
    ]
  };

  return (
   
    <header className={`w-full mb-0 top-0 z-[1000] transition-shadow duration-300 ${isScrolled ? 'shadow-lg bg-white/95 backdrop-blur-sm' : 'bg-white'}`}>
       <div className="border-b border-black">
        <div className="container-fluid mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between h-20 p-2`}>
            <Link href="/" className="flex-shrink-0 flex items-center">
              <img src="/Logo.png" alt="Logo" className="h-10 mr-4 ml-2 p-1" onError={(e) => e.currentTarget.src = 'https://placehold.co/150x40?text=Logo'} />
            </Link>

            <nav className={`hidden xl:flex ${language === 'Arabic' ? 'flex-row' : ''}`}>
              <Link href={t.homeUrl} className={Styles.menu_item}>{t.home}</Link>
              
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('company')}
                onMouseLeave={handleMouseLeave}
                ref={dropdownRefs.company}
              >
                <div
                  className={`${Styles.menu_item} cursor-pointer`}
                >
                  {t.company}
                </div>
              </div>
              
              <Link href={t.brandsUrl} className={Styles.menu_item}>{t.brands}</Link>
              
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('products')}
                onMouseLeave={handleMouseLeave}
                ref={dropdownRefs.products}
              >
                <div
                  className={`${Styles.menu_item} cursor-pointer`}
                >
                  {t.products}
                </div>
              </div>
              
              <Link href={t.distributionUrl} className={Styles.menu_item}>{t.distribution}</Link>
              <Link href={t.newsUrl} className={Styles.menu_item}>{t.news}</Link>
              
              <div className="relative" onMouseEnter={() => handleMouseEnter('contact')} onMouseLeave={handleMouseLeave} ref={dropdownRefs.contact}  >
                <div className={`${Styles.menu_item} cursor-pointer`}>
                  {t.contact}
                </div>
              </div>
              
              <div className="relative">
                <Link
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleDropdown('language');
                  }}
                  className={Styles.menu_item}
                >
                  {t.language}
                </Link>
                {openDropdown === 'language' && (
                  <div className={`${Styles.langMainmenu}`} style={{  top: '100%', [language === 'Arabic' ? 'left' : 'left']: 0, }}>
                    {otherLanguages.map(lang => (
                      <Link 
                          key={lang} 
                          href={translations[lang].homeUrl}
                          onClick={() => handleLanguageChange(lang)} 
                          className="block text-left w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
                      >
                        {lang.toUpperCase()}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            <div className="hidden xl:block fixed left-0 right-0 top-20 z-[1050]">
              {openDropdown === 'company' && (
                <div 
                  className={`w-[96%] bg-[#E7E6E6] shadow-lg py-6 px-6 ml-8 mr-4 transition-all duration-300 ease-in-out ${language === 'Arabic' ? 'text-right' : ''}`}
                  style={{ animation: 'fadeIn 0.3s ease-in-out' }}
                  onMouseEnter={() => handleMouseEnter('company')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className={`container mx-auto px-4 flex ${language === 'Arabic' ? 'flex-row' : ''}`}>
                    <div className={`w-2/8 ${language === 'Arabic' ? 'pl-8 border-l-[3px]' : 'pr-8 border-r-[3px]'} border-white`}>
                      <h3 className="text-[20px] color-black text-black leading-[25px] mt-1 mb-[3px] pb-[10px] m-2 uppercase font-lato font-lighter text-[#585a5f] border-b border-[#585a5f]">
                        {t.company}
                      </h3>
                    </div>
                    <div className={`w-2/8 grid grid-cols-1 gap-4 ${language === 'Arabic' ? 'pr-4' : 'pl-8'}`}>
                      {subMenus.company.map((item, index) => (
                        <Link 
                          key={item.name}
                          href={item.url}
                          className="text-[15px] text-[#1c242d] block uppercase
                          font-semibold leading-[20px] no-underline pl-0
                          min-w-[160px] hover:text-gray-600"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                    <div className={`w-4/8 ${language === 'Arabic' ? 'pr-6' : 'pl-8'}`}>
                      {language === 'Arabic' ? (
                        <>
                          <p className="text-lg w-full text-black mb-2">
                            {t.tagline}
                          </p>
                          <Link href={t.contactUrl} className="flex justify-start text-[20px] text-black font-bold transition-colors hover:text-gray-700">
                            {t.contactCta}
                          </Link>
                        </>
                      ) : (
                        <>
                          <p className="text-lg font-light w-full text-black mb-8">{t.tagline}</p>
                          <Link href={t.contactUrl} className="flex text-[20px] text-black font-light mt-6 transition-colors">
                                {t.contactCta}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {openDropdown === 'products' && (
                <div 
                  className={`w-[96%] bg-[#E7E6E6] shadow-lg py-6 px-6 ml-8 mr-4 transition-all duration-300 ease-in-out ${language === 'Arabic' ? 'text-right' : ''}`}
                  style={{ animation: 'fadeIn 0.3s ease-in-out' }}
                  onMouseEnter={() => handleMouseEnter('products')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="container mx-auto px-4 flex">
                    <div className={`w-2/8 ${language === 'Arabic' ? 'pl-8 border-l-[3px]' : 'pr-8 border-r-[3px]'} border-white`}>
                      <h3 className="text-[20px]  color-black text-black leading-[25px] mt-1 mb-[3px] pb-[10px] m-0 uppercase font-lato font-lighter text-[#585a5f] border-b border-[#585a5f]">{t.products}</h3>
                    </div>
                    <div  className={`w-2/8 grid grid-cols-1 gap-4 ${language === 'Arabic' ? 'pr-4' : 'pl-8'}`}>
                      {subMenus.products.map((item, index) => (
                        <Link 
                          key={item.name}
                          href={item.url}
                          className="text-[15px] text-[#1c242d] uppercase block font-semibold leading-[20px] no-underline min-w-[160px] p-[2px] pl-0"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                    <div className={`w-4/8 ${language === 'Arabic' ? 'pr-6' : 'pl-8'}`}>
                      {language === 'Arabic' ? (
                        <>
                          <p className="text-lg w-full text-black mb-2">
                            {t.tagline}
                          </p>
                          <Link href={t.contactUrl} className="flex justify-start text-[20px] text-black font-bold transition-colors hover:text-gray-700">
                            {t.contactCta}
                          </Link>
                        </>
                      ) : (
                        <>
                          <p className="text-lg font-light w-full text-black mb-8">{t.tagline}</p>
                          <Link href={t.contactUrl} className="flex text-[20px] text-black font- mt-6 transition-colors">
                            {t.contactCta}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {openDropdown === 'contact' && (
                <div 
                  className={`w-[96%] bg-[#E7E6E6] shadow-lg py-6 px-6 ml-8 mr-4 transition-all duration-300 ease-in-out ${language === 'Arabic' ? 'text-right' : ''}`}
                  style={{ animation: 'fadeIn 0.3s ease-in-out' }}
                  onMouseEnter={() => handleMouseEnter('contact')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="container mx-auto ml-2 flex">
                    <div className={`w-2/8 ${language === 'Arabic' ? 'pl-8 border-l-[3px]' : 'pr-8 border-r-[3px]'} border-white`}>
                      <h3 className="text-[20px]  color-black text-black leading-[25px] mt-1 mb-[3px] pb-[10px] m-0 uppercase font-lato font-lighter text-[#585a5f] border-b border-[#585a5f]">{t.contact}</h3>
                    </div>
                    <div  className={`w-2/8 grid grid-cols-1 gap-4 ${language === 'Arabic' ? 'pr-4' : 'pl-8'}`}>
                      {subMenus.contact.map((item, index) => (
                        <Link 
                          key={item.name}
                          href={item.url}
                          className="text-[15px] uppercase text-[#1c242d] block font-semibold leading-[20px] no-underline min-w-[160px] p-[2px] pl-0 "
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                    <div className={`w-4/8 ${language === 'Arabic' ? 'pr-6' : 'pl-8'}`}>
                      {language === 'Arabic' ? (
                        <>
                          <p className="text-lg w-full text-black mb-2">
                            {t.tagline}
                          </p>
                          <Link href={t.contactUrl} className="flex justify-start text-[20px] text-black font-bold transition-colors hover:text-gray-700">
                            {t.contactCta}
                          </Link>
                        </>
                      ) : (
                        <>
                          <p className="text-lg font-light w-full text-black mb-8">{t.tagline}</p>
                          <Link href={t.contactUrl} className="flex text-[20px] text-black font- mt-6 transition-colors">
                            {t.contactCta}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {isMobile && (
              <div className="xl:hidden flex items-center ml-2">
                <button
                  ref={menuButtonRef}
                  onClick={toggleMenu}
                  className="text-gray-700 focus:outline-none p-2"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                >
                  {isMenuOpen ? <IconX size={20} /> : <IconMenu size={20} />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobile && isMenuOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-0 z-[1001] bg-white transition-transform overflow-y-auto"
          style={{ 
            top: '5rem',
            bottom: 0,
            left: 0,
            right: 0
          }}
        >
          <nav className="flex flex-col p-4 space-y-4">
            <Link href={t.homeUrl} className={Styles.menu_item}>{t.home}</Link>
            
            {/* ✅ Company Menu - Always open */}
            <div>
              <div className={`${Styles.menu_item} font-bold text-gray-500`}>
                <span>{t.company}</span>
              </div>
              <div className={`${language === 'Arabic' ? 'pr-4' : 'pl-4'} mt-2 space-y-2`}>
                {subMenus.company.map((item) => (
                  <div 
                    key={item.name}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded cursor-pointer"
                    onClick={(e) => handleMobileNav(item.url, e)}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
            
            <Link href={t.brandsUrl} className={Styles.menu_item}>{t.brands}</Link>
            
            {/* ✅ Products Menu - Always open */}
            <div>
              <div className={`${Styles.menu_item} font-bold text-gray-500`}>
                <span>{t.products}</span>
              </div>
              <div className={`${language === 'Arabic' ? 'pr-4' : 'pl-4'} mt-2 space-y-2`}>
                {subMenus.products.map((item) => (
                  <div 
                    key={item.name}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded cursor-pointer"
                    onClick={(e) => handleMobileNav(item.url, e)}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
            
            <Link href={t.distributionUrl} className={Styles.menu_item}>{t.distribution}</Link>
            <Link href={t.newsUrl} className={Styles.menu_item}>{t.news}</Link>
            
            {/* ✅ Contact Menu - Always open */}
            <div>
              <div className={`${Styles.menu_item} font-bold text-gray-500`}>
                <span>{t.contact}</span>
              </div>
              <div className={`${language === 'Arabic' ? 'pr-4' : 'pl-4'} mt-2 space-y-2`}>
                {subMenus.contact.map((item) => (
                  <div 
                    key={item.name}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded cursor-pointer"
                    onClick={(e) => handleMobileNav(item.url, e)}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
            
            {/* ✅ Language Menu - Always open */}
            <div className="border-t pt-4 mt-4">
              <div className={`${Styles.menu_item} font-bold text-gray-500`}>
                <span>{t.language}</span>
              </div>
              <div className="mt-2 space-y-2">
                {otherLanguages.map(lang => (
                  <div
                    key={lang} 
                    onClick={(e) => {
                      handleLanguageChange(lang);
                      handleMobileNav(translations[lang].homeUrl, e);
                    }}
                    className="block text-left w-full px-4 py-2 text-gray-700 hover:bg-gray-100 rounded cursor-pointer"
                  >
                    {lang.toUpperCase()}
                  </div>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}