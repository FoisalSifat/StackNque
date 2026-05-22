import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { 
  Globe, 
  ShoppingBag, 
  Briefcase, 
  Utensils, 
  Home, 
  Cloud, 
  Award, 
  Newspaper, 
  GraduationCap, 
  Calendar, 
  LayoutDashboard, 
  Shirt, 
  Rocket, 
  Zap, 
  PenTool, 
  Database,
  ArrowRight 
} from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import React from "react";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    id: "ecommerce",
    icon: ShoppingBag,
    titleEN: "E-Commerce",
    titleBN: "ই-কমার্স",
    tagEN: "Convert Visitors to Buyers",
    tagBN: "ভিজিটর ক্রেতা রূপান্তর",
    bulletsEN: ["01. Scalable Shopping Carts", "02. Safe Payment Gateways", "03. Live Inventory Engine", "04. Dynamic Conversion Funnel"],
    bulletsBN: ["০১. পরিমাপযোগ্য শপিং কার্ট", "০২. নিরাপদ পেমেন্ট গেটওয়ে", "০৩. লাইভ ইনভেন্টরি ইঞ্জিন", "০৪. ডাইনামিক অফার ম্যানেজমেন্ট"],
    badgeStyle: "bg-emerald-500/15 border-emerald-500/30 text-emerald-400",
  },
  {
    id: "company-website",
    icon: Globe,
    titleEN: "Company Website",
    titleBN: "কর্পোরেট ওয়েবসাইট",
    tagEN: "Solid Brand Authority",
    tagBN: "ব্র্যান্ড বিশ্বস্ততা অর্জন",
    bulletsEN: ["01. Tailored Responsive UI", "02. SEO Architecture Meta", "03. Interactive Visual Branding", "04. Accelerated Load Speeds"],
    bulletsBN: ["০১. কাস্টম রেসপন্সিভ ইউজার ইন্টারফেস", "০২. সার্চ ইঞ্জিন অপ্টিমাইজড আর্কিটেকচার", "০৩. ইন্টারঅ্যাক্টিভ ভিজ্যুয়াল ব্র্যান্ডিং", "০৪. দ্রুত গতির পেজ লোড"],
    badgeStyle: "bg-cyan-500/15 border-cyan-500/30 text-cyan-400",
  },
  {
    id: "portfolio",
    icon: Briefcase,
    titleEN: "Portfolio",
    titleBN: "পোর্টফোলিও",
    tagEN: "Stunning Showcases",
    tagBN: "অসাধারণ কাজের উপস্থাপনা",
    bulletsEN: ["01. Fluid Page Transitions", "02. Immersive Media Grid", "03. Advanced Typography Styles", "04. Creative Motion Triggers"],
    bulletsBN: ["০১. ফ্লুইড মসৃণ পেজ ট্রানজিশন", "০২. আকর্ষণীয় মিডিয়া গ্রিড", "০৩. আধুনিক টাইপোগ্রাফি স্টাইল", "০৪. ক্রিয়েটিভ মোশন ট্রিগার"],
    badgeStyle: "bg-indigo-500/15 border-indigo-500/30 text-indigo-400",
  },
  {
    id: "restaurant",
    icon: Utensils,
    titleEN: "Restaurant",
    titleBN: "রেস্টুরেন্ট ওয়েবসাইট",
    tagEN: "Digital Dining Spaces",
    tagBN: "ডিজিটাল ডাইনিং অভিজ্ঞতা",
    bulletsEN: ["01. Full Digital Food Menu", "02. Quick Ordering Interface", "03. QR Code Interactive Menu", "04. Custom POS Integration"],
    bulletsBN: ["০১. পূর্ণাঙ্গ ডিজিটাল ফুড মেনু", "০২. দ্রুত অর্ডার করার ইন্টারফেস", "০৩. কিউআর কোড ভিত্তিক মেনু", "০৪. কাস্টম পিওএস ইন্টিগ্রেশন"],
    badgeStyle: "bg-amber-500/15 border-amber-500/30 text-amber-400",
  },
  {
    id: "real-estate",
    icon: Home,
    titleEN: "Real Estate",
    titleBN: "রিয়েল এস্টেট",
    tagEN: "Immersive Property Hubs",
    tagBN: "সম্পত্তির ডিজিটাল প্রদর্শনী",
    bulletsEN: ["01. Smart Filtering & Maps", "02. Panoramic Photo Galleries", "03. Dynamic Agent Direct Connect", "04. Interactive Location Pins"],
    bulletsBN: ["০১. স্মার্ট ফিল্টারিং এবং ম্যাপস", "০২. প্যানোরামিক ফটো গ্যালারি", "০৩. ব্রোকারের সাথে সরাসরি যোগাযোগ", "০৪. ইন্টারেক্টিভ লোকেশন পিন"],
    badgeStyle: "bg-orange-500/15 border-orange-500/30 text-orange-400",
  },
  {
    id: "saas",
    icon: Cloud,
    titleEN: "SaaS Application",
    titleBN: "সাস (SaaS) অ্যাপ্লিকেশন",
    tagEN: "Scalable Web Engines",
    tagBN: "পরিমাপযোগ্য ওয়েব ইঞ্জিন",
    bulletsEN: ["01. Secure Multi-tenant Architecture", "02. Auto Subscription Billing", "03. Interactive User Charts", "04. Secured OAuth Gateways"],
    bulletsBN: ["০১. নিরাপদ মাল্টি-টেন্যান্ট সিস্টেম", "০২. স্বয়ংক্রিয় সাবস্ক্রিপশন বিলিং", "০৩. ইন্টারঅ্যাক্টিভ ইউজার চার্টস", "০৪. সুরক্ষিত অথেন্টিকেশন গেটওয়ে"],
    badgeStyle: "bg-blue-500/15 border-blue-500/30 text-blue-400",
  },
  {
    id: "personal-brand",
    icon: Award,
    titleEN: "Personal Brand",
    titleBN: "পার্সোনাল ব্র্যান্ড",
    tagEN: "Influence & Reach",
    tagBN: "ব্যক্তিগত পরিচিতি ও প্রভাব",
    bulletsEN: ["01. Professional Writing Blogs", "02. Automated Email Newsletters", "03. Responsive Bio Links", "04. Integrated Media Mentions"],
    bulletsBN: ["০১. প্রফেশনাল রাইটিং ব্লগ", "০২. স্বয়ংক্রিয় ইমেইল নিউজলেটার", "০৩. রেসপন্সিভ বায়ো লিংক", "০৪. ইন্টিগ্রেটেড মিডিয়া ফিচার"],
    badgeStyle: "bg-violet-500/15 border-violet-500/30 text-violet-400",
  },
  {
    id: "news-portal",
    icon: Newspaper,
    titleEN: "News Portal",
    titleBN: "নিউজ পোর্টাল",
    tagEN: "Dynamic Publishing Desk",
    tagBN: "গতিশীল প্রকাশনা পোর্টাল",
    bulletsEN: ["01. Rapid Static Page Serving", "02. Smart Categories Filter", "03. Ad Placements Integration", "04. Rich Text Editorial Flow"],
    bulletsBN: ["০১. অত্যন্ত দ্রুত পেজ লোডিং", "০২. স্মার্ট ক্যাটাগরি ফিল্টার", "০৩. সুবিধাজনক বিজ্ঞাপন প্লেসমেন্ট", "০৪. আকর্ষণীয় এডিটোরিয়াল লেআউট"],
    badgeStyle: "bg-emerald-600/15 border-emerald-600/30 text-emerald-400",
  },
  {
    id: "lms",
    icon: GraduationCap,
    titleEN: "LMS Portal",
    titleBN: "এলএমএস শিক্ষা প্ল্যাটফর্ম",
    tagEN: "Structured Learning Space",
    tagBN: "পরিকল্পিত লার্নিং প্ল্যাটফর্ম",
    bulletsEN: ["01. Structured Lessons & Video", "02. Student Progress Badges", "03. Auto Certificate Awards", "04. Secure Video Host DRM"],
    bulletsBN: ["০১. সাজানো লেকচার ও ভিডিও স্ট্রিমিং", "০২. শিক্ষার্থীর প্রোগ্রেস ট্র্যাকিং", "০৩. স্বয়ংক্রিয় সার্টিফিকেট প্রদান", "০৪. সুরক্ষিত ভিডিও হোস্টিং"],
    badgeStyle: "bg-pink-500/15 border-pink-500/30 text-pink-400",
  },
  {
    id: "booking-website",
    icon: Calendar,
    titleEN: "Booking Website",
    titleBN: "বুকিং ওয়েবসাইট",
    tagEN: "Frictionless Scheduling",
    tagBN: "সহজ শিডিউলিং সমাধান",
    bulletsEN: ["01. Real-time Slot Select", "02. Smart Auto-reminders", "03. Secure Reservation Engine", "04. Google Calendar Sync"],
    bulletsBN: ["০১. রিয়েল-টাইম স্লট সিলেকশন", "০২. স্বয়ংক্রিয় রিমাইন্ডার এলার্ট", "০৩. নিরাপদ রিজার্ভেশন ইঞ্জিন", "০৪. গুগল ক্যালেন্ডার সিঙ্ক"],
    badgeStyle: "bg-yellow-500/15 border-yellow-500/30 text-yellow-500",
  },
  {
    id: "dashboard",
    icon: LayoutDashboard,
    titleEN: "Dashboard/Admin Panel",
    titleBN: "ড্যাশবোর্ড ও অ্যাডমিন প্যানেল",
    tagEN: "Analytical Control Center",
    tagBN: "বিশ্লেষণমূলক নিয়ন্ত্রণ কেন্দ্র",
    bulletsEN: ["01. Complex Multi-source CRUD", "02. Advanced Recharts Integration", "03. Secure User Role Access", "04. Fast Bulk Export Sheets"],
    bulletsBN: ["০১. জটিল মাল্টি-সোর্স ডাটা CRUD", "০২. উন্নত চার্ট ও গ্রাফ ইন্টিগ্রেশন", "০৩. সুরক্ষিত ইউজার অ্যাক্সেস কন্ট্রোল", "০৪. দ্রুত এক্সেল শিট এক্সপোর্ট"],
    badgeStyle: "bg-rose-500/15 border-rose-500/30 text-rose-400",
  },
  {
    id: "fashion-brand",
    icon: Shirt,
    titleEN: "Fashion Brand",
    titleBN: "ফ্যাশন ব্র্যান্ড ওয়েবসাইট",
    tagEN: "Immersive Retail Look",
    tagBN: "প্রিমিয়াম রিটেইল ব্র্যান্ডিং",
    bulletsEN: ["01. Styled High-Res Lookbooks", "02. Seamless Shopping Cart", "03. Interactive Color Swatches", "04. Built-in Social Swipes"],
    bulletsBN: ["০১. চমৎকার হাই-রেজুলিউশন লুকবুক", "০২. স্মুদ শপিং কার্ট ও চেকআউট", "০৩. ইন্টারঅ্যাক্টিভ কালার সোয়াচ", "০৪. সোশ্যাল মিডিয়া ফিড সিঙ্ক"],
    badgeStyle: "bg-fuchsia-500/15 border-fuchsia-500/30 text-fuchsia-400",
  },
  {
    id: "agency-website",
    icon: Rocket,
    titleEN: "Agency Website",
    titleBN: "এজেন্সি ওয়েবসাইট",
    tagEN: "Attract Premium Inbound",
    tagBN: "প্রিমিয়াম ক্লায়েন্ট আকর্ষণ",
    bulletsEN: ["01. Dynamic Proof Showcases", "02. Multi-tier Value Grid", "03. Custom Diagnostic Forms", "04. High-converting CTAs"],
    bulletsBN: ["০১. চমৎকার কেস স্টাডি ও প্রুফ", "০২. আধুনিক মূল্য নির্ধারণের গ্রিড", "০৩. কাস্টম ডায়াগনস্টিক ফর্ম", "০৪. উচ্চ-কার্যকারী কল-টু-অ্যাকশন"],
    badgeStyle: "bg-lime-500/15 border-lime-500/30 text-lime-400",
  },
  {
    id: "landing-page",
    icon: Zap,
    titleEN: "Landing Page",
    titleBN: "ল্যান্ডিং পেজ",
    tagEN: "Hyper-focused Conversion",
    tagBN: "নির্দিষ্ট লক্ষ্য ভিত্তিক পেজ",
    bulletsEN: ["01. Ultra-precise Single Target", "02. Clear Benefits Breakdown", "03. Responsive Lead Extraction", "04. High Trust Proof Metrics"],
    bulletsBN: ["০১. সুনির্দিষ্ট ও একক লক্ষ্য ভিত্তিক ডিজাইন", "০২. সহজ ও স্পষ্ট ফিচার ব্রেকডাউন", "০৩. অসাধারণ লিড কালেকশন ফর্ম", "০৪. ট্রাস্ট ব্যাজ ও সোশ্যাল প্রুফ"],
    badgeStyle: "bg-blue-400/15 border-blue-400/30 text-blue-300",
  },
  {
    id: "blog",
    icon: PenTool,
    titleEN: "Blog Website",
    titleBN: "ব্লগ ওয়েবসাইট",
    tagEN: "Eye-Friendly Typography",
    tagBN: "স্বাচ্ছন্দ্যদায়ক পড়ার আউটলুক",
    bulletsEN: ["01. Reading-optimized Fonts", "02. Auto-social Distribution", "03. Instant Author Profiles", "04. Infinite Scroll Article Feed"],
    bulletsBN: ["০১. পড়ার জন্য অপ্টিমাইজড টাইপোগ্রাফি", "০২. স্বয়ংক্রিয় সোশ্যাল শেয়ার ট্রিগার", "০৩. ইন্টারেক্টিভ লেখক পরিচিতি প্যানেল", "০৪. ইনফিনিট স্ক্রল আর্টিকেল ফিড"],
    badgeStyle: "bg-zinc-500/15 border-zinc-500/30 text-zinc-400",
  },
  {
    id: "cms-website",
    icon: Database,
    titleEN: "CMS Website",
    titleBN: "সিএমএস ওয়েবসাইট",
    tagEN: "Dynamic Layout Control",
    tagBN: "সহজে কনটেন্ট কন্ট্রোল",
    bulletsEN: ["01. Headless Core Architecture", "02. User Action Logging Mat", "03. Dynamic Media Optimization", "04. Instant Static Site Pushes"],
    bulletsBN: ["০১. আধুনিক হেডলেস বা সিএমএস", "০২. ইউজার অ্যাকশন ও পাবলিশিং লগ", "০৩. অটোমেটিক মিডিয়া কম্প্রেশন", "০৪. ক্লিক করলেই কন্টেন্ট আপডেট"],
    badgeStyle: "bg-orange-600/15 border-orange-600/30 text-orange-400",
  }
];

const ServiceCard = ({ service, lang }: { service: typeof SERVICES[0]; lang: string; key?: React.Key }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlightBackground = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255, 98, 49, 0.06), transparent 80%)`;
  const isBN = lang === "BN";
  let detailRoute = "";
  if (service.id === "ecommerce") detailRoute = "/services/ecommerce";
  else if (service.id === "company-website") detailRoute = "/services/company";
  else if (service.id === "portfolio") detailRoute = "/services/portfolio";
  else if (service.id === "restaurant") detailRoute = "/services/restaurant";
  else if (service.id === "real-estate") detailRoute = "/services/real-estate";
  else if (service.id === "saas") detailRoute = "/services/saas";
  else if (service.id === "personal-brand") detailRoute = "/services/personal-brand";
  else if (service.id === "news-portal") detailRoute = "/services/news-portal";
  else if (service.id === "lms") detailRoute = "/services/lms";
  else if (service.id === "booking-website") detailRoute = "/services/booking-website";
  else if (service.id === "dashboard") detailRoute = "/services/dashboard";
  else if (service.id === "fashion-brand") detailRoute = "/services/fashion-brand";
  else if (service.id === "agency-website") detailRoute = "/services/agency-website";
  else if (service.id === "landing-page") detailRoute = "/services/landing-page";
  else if (service.id === "blog") detailRoute = "/services/blog";
  else if (service.id === "cms-website") detailRoute = "/services/cms";

  const hasDetailPage = detailRoute !== "";

  const cardContent = (
    <>
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spotlightBackground,
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* Service Icon inside premium colored circle container (matching image vibe) */}
          <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${service.badgeStyle} transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]`}>
            <service.icon size={20} className="stroke-[2.25]" />
          </div>
          
          <h4 className="mt-5 text-xl font-bold font-display text-white group-hover:text-primary-orange transition-colors duration-300 tracking-tight leading-snug flex items-center gap-1.5">
            <span>{isBN ? service.titleBN : service.titleEN}</span>
            {hasDetailPage && (
              <span className="inline-flex items-center text-[10px] bg-primary-orange/20 text-primary-orange border border-primary-orange/30 rounded px-1.5 py-0.5 animate-pulse select-none font-bold">
                {isBN ? "বিস্তারিত" : "Details"}
              </span>
            )}
          </h4>
          
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-500 block mt-1 select-none">
            {isBN ? service.tagBN : service.tagEN}
          </span>
        </div>

        {/* Bullet points mimicking the exact visual layout from the uploaded design image */}
        <div className="flex-1 flex flex-col justify-between">
          <ul className="mt-6 space-y-2 text-[12.5px] leading-relaxed border-t border-white/5 pt-4">
            {(isBN ? service.bulletsBN : service.bulletsEN).map((bullet, idx) => {
              const numPrefix = bullet.substring(0, 3);
              const contentText = bullet.substring(3);
              return (
                <li key={idx} className="flex items-start gap-1 transition-colors duration-200">
                  <span className="font-mono text-primary-orange/80 group-hover:text-primary-orange transition-colors duration-200 font-bold select-none mr-1 shrink-0">
                    {numPrefix}
                  </span>
                  <span className="font-sans text-slate-400 group-hover:text-slate-200 transition-colors duration-200">
                    {contentText}
                  </span>
                </li>
              );
            })}
          </ul>

          {hasDetailPage && (
            <div className="mt-5 pt-4 border-t border-white/5 text-[11px] font-bold text-primary-orange flex items-center justify-end gap-1 group-hover:underline transition-all duration-300">
              <span>{isBN ? "বিস্তারিত দেখতে ক্লিক করুন" : "Click to view details"}</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </div>
      </div>
    </>
  );

  if (hasDetailPage) {
    return (
      <Link
        to={detailRoute}
        className="block h-full cursor-pointer"
      >
        <motion.div
          onMouseMove={onMouseMove}
          className="group relative overflow-hidden rounded-[24px] border border-white/5 bg-[#121318]/40 p-6 sm:p-7 transition-all duration-300 hover:border-white/10 hover:bg-[#121318]/70 flex flex-col justify-between h-full shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
        >
          {cardContent}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.div
      onMouseMove={onMouseMove}
      className="group relative overflow-hidden rounded-[24px] border border-white/5 bg-[#121318]/40 p-6 sm:p-7 transition-all duration-300 hover:border-white/10 hover:bg-[#121318]/70 flex flex-col justify-between h-full shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
    >
      {cardContent}
    </motion.div>
  );
};

export const Services = () => {
  const { t, lang } = useTranslation();

  return (
    <section id="services" className="relative py-28 px-6 overflow-hidden">
      {/* Delicate background blur elements */}
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-primary-orange/[0.03] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-y-1/2 w-[500px] h-[500px] bg-accent-blue/[0.02] blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-xs font-bold uppercase tracking-[0.4em] text-slate-500 mb-4"
          >
            {t("services.heading")}
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-display font-black text-white leading-tight"
          >
            {lang === "BN" ? "অভিজ্ঞ ইনোভেশন দিয়ে" : "Powering ambition with"}{" "}
            <br /> <span className="text-primary-orange">{lang === "BN" ? "আপনাদের ব্যবসা এগিয়ে নেওয়া।" : "expert digital engineering."}</span>
          </motion.h3>
        </div>

        {/* 16 Responsive services block grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
};
