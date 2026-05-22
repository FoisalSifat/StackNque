import React, { createContext, useContext, useState } from "react";

type Language = "EN" | "BN";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations = {
  EN: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.products": "Products",
    "nav.case-studies": "Case Studies",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.start": "Get Quote",
    "hero.title": "Architecting the Future of Web Experiences.",
    "hero.sub": "We build high-performance digital ecosystems, sleek user interfaces, and custom web applications tailored for businesses that refuse to settle for ordinary.",
    "hero.cta": "Start A Project",
    "hero.explore": "Explore Products",
    "services.heading": "Core Expertise",
    "services.title": "Systems Engineered To Outperform.",
    "products.heading": "Internal Ventures",
    "products.title": "Studio Products & Labs.",
    "products.sub": "We don't just build for others. We build our own ecosystems to test the boundaries of digital engineering.",
    "process.heading": "Our Methodology",
    "process.title": "From Idea To Scalable Product.",
    "contact.title": "Let’s Build Something Exceptional.",
    "contact.sub": "Whether you’re a startup or an enterprise, we engineer solutions that drive results and define categories.",
    "why.heading": "The Studio Belief",
    "why.title": "Why Visionaries Choose Stack N Que.",
    "about.heading": "Our Identity",
    "about.title": "We design systems people actually enjoy using.",
  },
  BN: {
    "nav.home": "হোম",
    "nav.services": "সার্ভিস",
    "nav.products": "প্রোডাক্ট",
    "nav.case-studies": "কেস স্টাডি",
    "nav.about": "আমাদের সম্পর্কে",
    "nav.contact": "যোগাযোগ",
    "nav.start": "কোটেশন পান",
    "hero.title": "ভবিষ্যতের আধুনিক ডিজিটাল ইকোসিস্টেম।",
    "hero.sub": "আমরা শুধু ওয়েবসাইট বানাই না, আমরা তৈরি করি ব্যবসার সম্পূর্ণ ডিজিটাল পরিচয়। Stack N-এর আধুনিক ডিজাইন এবং শক্তিশালী ইঞ্জিনিয়ারিং আপনার ব্যবসাকে নিয়ে যাবে গ্লোবাল স্ট্যান্ডার্ডে।",
    "hero.cta": "প্রজেক্ট শুরু করুন",
    "hero.explore": "প্রোডাক্ট দেখুন",
    "services.heading": "মূল দক্ষতা",
    "services.title": "পারফর্ম্যান্সের জন্য তৈরি সিস্টেম।",
    "products.heading": "অভ্যন্তরীণ উদ্যোগ",
    "products.title": "স্টুডিও প্রোডাক্ট এবং ল্যাবস।",
    "products.sub": "আমরা শুধু অন্যদের জন্যই তৈরি করি না। আমরা ডিজিটাল ইঞ্জিনিয়ারিংয়ের সীমানা পরীক্ষা করার জন্য আমাদের নিজস্ব ইকোসিস্টেম তৈরি করি।",
    "process.heading": "আমাদের পদ্ধতি",
    "process.title": "পরিকল্পনা থেকে স্কেলেবল প্রোডাক্ট পর্যন্ত।",
    "contact.title": "আসুন অসাধারণ কিছু তৈরি করি।",
    "contact.sub": "আপনি স্টার্টআপ হোন বা এন্টারপ্রাইজ, আমরা এমন সমাধান তৈরি করি যা ফলাফল বয়ে আনে এবং ক্যাটাগরি সংজ্ঞায়িত করে।",
    "why.heading": "স্টুডিওর বিশ্বাস",
    "why.title": "কেন স্বপ্নদ্রষ্টারা Stack N Que বেছে নেন।",
    "about.heading": "আমাদের পরিচয়",
    "about.title": "আমরা এমন সিস্টেম ডিজাইন করি যা মানুষ ব্যবহার করে আনন্দ পায়।",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Language>("EN");

  const toggleLang = () => setLang(prev => (prev === "EN" ? "BN" : "EN"));
  
  const t = (key: string) => {
    return (translations[lang] as any)[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useTranslation must be used within LanguageProvider");
  return context;
};
