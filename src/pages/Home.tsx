import { Hero } from "../components/Hero";
import { useTranslation } from "../context/LanguageContext";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { 
  ArrowRight, 
  ShoppingBag, 
  Globe, 
  Cloud, 
  Wrench, 
  Zap, 
  Sparkles, 
  Layers, 
  MousePointerClick, 
  ArrowUpRight,
  Workflow,
  Fuel,
  Cpu,
  BadgeAlert,
  Send,
  Sliders,
  Shirt,
  Palette
} from "lucide-react";
import React, { useRef, useState } from "react";

// Interactive service card with custom mouse spotlight movement
const HomeServiceCard = ({ service, lang }: { service: any; lang: string }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlightBackground = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, ${service.spotlightColor}, transparent 80%)`;
  const IconComponent = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      className="group relative rounded-3xl bg-[#0c0d12]/90 border border-white/5 p-8 transition-all hover:border-white/10 overflow-hidden flex flex-col justify-between"
      style={{ minHeight: "340px" }}
    >
      {/* Interactive Hover Spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlightBackground }}
      />
      
      {/* Background Subtle Gradient Glow */}
      <div className={`absolute top-0 right-0 w-36 h-36 blur-3xl opacity-10 rounded-full transition-transform group-hover:scale-125 ${service.bgGlow}`} />

      <div className="relative z-10">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 mb-6 ${service.iconStyle}`}>
          <IconComponent size={24} className="transition-transform duration-500 group-hover:rotate-12" />
        </div>

        <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-mono tracking-widest font-bold uppercase mb-3 ${service.badgeStyle}`}>
          {lang === "BN" ? service.tagBN : service.tagEN}
        </span>

        <h3 className="text-2xl font-bold font-display text-white tracking-tight leading-snug group-hover:text-primary-orange transition-colors">
          {lang === "BN" ? service.titleBN : service.titleEN}
        </h3>

        <p className="text-slate-400 text-sm mt-3 leading-relaxed">
          {lang === "BN" ? service.descBN : service.descEN}
        </p>
      </div>

      <div className="relative z-10 pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs font-mono text-slate-500 font-bold group-hover:text-slate-300 transition-colors">
          {lang === "BN" ? "বিস্তারিত দেখুন" : "View Architecture"}
        </span>
        <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-primary-orange flex items-center justify-center transition-all duration-300">
          <ArrowRight size={14} className="text-slate-400 group-hover:text-white transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </motion.div>
  );
};

export const Home = () => {
  const { lang, t } = useTranslation();
  const isBN = lang === "BN";



  // State for miniature interactive contact glimpse
  const [inquiryType, setInquiryType] = useState("custom-web");
  const [carQuery, setCarQuery] = useState("");

  const servicesData = [
    {
      icon: ShoppingBag,
      titleEN: "E-Commerce Systems",
      titleBN: "ই-কমার্স কাস্টম ইঞ্জিন",
      tagEN: "Carlayy Mode",
      tagBN: "কার্লে মোড",
      descEN: "Ultra-fast shopping carts, premium accessory retails, inventory synchronization, and zero-loss secure payment routing.",
      descBN: "অত্যন্ত দ্রুতগতির শপিং কার্ট, প্রিমিয়াম অ্যাক্সেসরিজ রিটেল, ইনভেন্টরি অটো-সিঙ্ক ও নিখুঁত পেমেন্ট গেটওয়ে সেটআপ।",
      spotlightColor: "rgba(0, 234, 255, 0.08)", // Cyan
      bgGlow: "bg-cyan-500",
      iconStyle: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]",
      badgeStyle: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
      link: "/services/ecommerce"
    },
    {
      icon: Wrench,
      titleEN: "Booking Platforms",
      titleBN: "অটোমোটিভ গ্যারেজ বুকিং",
      tagEN: "Auto Sprint Lab",
      tagBN: "অটো স্প্রিন্ট ল্যাব",
      descEN: "Intuitive garage workshop dashboards, diagnostic update visualizers, live scheduling workflows, and parts tracking integration.",
      descBN: "মেকানিক কর্মদক্ষতা বৃদ্ধি, গাড়ির সমস্যা নির্ণয় ট্র্যাকিং, লাইভ শিডিউলিং ওয়ার্কফ্লো এবং খুচরা যন্ত্রাংশ ট্র্যাকিং ও মেইন্টেন্যান্স পোর্টাল।",
      spotlightColor: "rgba(255, 98, 49, 0.08)", // Racing Red/Orange
      bgGlow: "bg-primary-orange",
      iconStyle: "bg-primary-orange/10 border-primary-orange/20 text-primary-orange group-hover:border-primary-orange/50 group-hover:shadow-[0_0_20px_rgba(255,98,49,0.3)]",
      badgeStyle: "bg-primary-orange/10 border-primary-orange/20 text-primary-orange",
      link: "/services/booking-website"
    },
    {
      icon: Cloud,
      titleEN: "SaaS Web Engines",
      titleBN: "স্কেলেবল সাস ক্লাউড",
      tagEN: "High Performance",
      tagBN: "হাই পারফরম্যান্স",
      descEN: "Secure multi-tenant database clusters, automated subscription plans, immersive dashboards, and custom secure OAuth controls.",
      descBN: "নিরাপদ মাল্টি-টেন্যান্ট ডেটাবেস সিস্টেম, অটোমেটেড সাবস্ক্রিপশন প্ল্যান, আকর্ষণীয় চার্ট সমৃদ্ধ ড্যাশবোর্ড ও ক্লাউড সিকিউরিটি গেট।",
      spotlightColor: "rgba(139, 92, 246, 0.08)", // Violet
      bgGlow: "bg-violet-500",
      iconStyle: "bg-violet-500/10 border-violet-500/20 text-violet-400 group-hover:border-violet-500/50 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]",
      badgeStyle: "bg-violet-500/10 border-violet-500/20 text-violet-400",
      link: "/services/saas"
    },
    {
      icon: Globe,
      titleEN: "Corporate & Brands",
      titleBN: "ব্র্যান্ড ও কর্পোরেট ওয়েবসাইট",
      tagEN: "Ultimate Speed",
      tagBN: "সর্বোচ্চ গতিসম্পন্ন",
      descEN: "Precision designed landing structures to capture hyper-targeted market conversions, with responsive glassmorphism and pristine layouts.",
      descBN: "নির্দিষ্ট কাস্টমারকে আকর্ষণ করার জন্য বিশেষ টাইপোগ্রাফি, আকর্ষণীয় অ্যানিমেশন এবং দ্রুততম রেসপন্স রেট সমৃদ্ধ কর্পোরেট সমাধান।",
      spotlightColor: "rgba(16, 185, 129, 0.08)", // Emerald
      bgGlow: "bg-emerald-500",
      iconStyle: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 group-hover:border-emerald-500/50 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]",
      badgeStyle: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
      link: "/services/company"
    }
  ];

  return (
    <div className="relative bg-[#06070a] min-h-screen text-white overflow-hidden selection:bg-primary-orange/30">
      
      {/* 1. Hero Section */}
      <Hero />

      {/* Decorative Wave Divider between Hero and Core Glimpses */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* 2. SERVICES GLIMPSE: Tech & Automotive Capabilities */}
      <section className="py-24 sm:py-32 px-6 relative">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary-orange/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/5 mb-4"
              >
                <Sparkles size={12} className="text-primary-orange" />
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-slate-400">
                  {isBN ? "ইঞ্জিনিয়ারিং সামর্থ্য" : "ENGINEERING CAPABILITIES"}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight"
              >
                {isBN ? (
                  <>ডিজিটাল ইকোসিস্টেম যা <span className="text-gradient-orange">সবচেয়ে এগিয়ে</span></>
                ) : (
                  <>Ecosystems Built For <span className="text-gradient-orange">Peak Performance</span></>
                )}
              </motion.h2>
              <p className="text-slate-400 mt-4 max-w-xl text-base leading-relaxed">
                {isBN 
                  ? "আমরা শুধু কোড লিখি না, আপনার ব্যবসার চাহিদা অনুযায়ী সমাধান ডিজাইন করি। আমাদের চমৎকার ও প্রফেশনাল টিম সেরা সার্ভিস নিশ্চিত করতে বদ্ধপরিকর।" 
                  : "We combine high-end aesthetic layouts with robust structural performance, ensuring your system outperforms code standards and captivates users."}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 py-3 rounded-2xl glass border-white/10 font-bold hover:border-primary-orange/40 text-sm hover:text-white transition-all flex items-center gap-2.5"
                >
                  {isBN ? "সবগুলি সার্ভিস বিশ্লেষণ করুন" : "Explore All Services"}
                  <ArrowUpRight size={16} className="text-primary-orange" />
                </motion.button>
              </Link>
            </motion.div>
          </div>

          {/* Service Cards Grid (Glimpse) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {servicesData.map((service, index) => (
              <Link key={index} to={service.link}>
                <HomeServiceCard service={service} lang={lang} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS GLIMPSE: High-Fidelity Ventured Ecosystems */}
      <section className="py-28 px-6 bg-[#040508]/60 relative border-y border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[180px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/5 mb-4"
            >
              <Layers size={12} className="text-cyan-400 animate-pulse" />
              <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-slate-400">
                {isBN ? "একচেটিয়া প্রোডাক্ট শোকেস" : "EXCLUSIVE PLATFORM INITIATIVES"}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight"
            >
              {isBN ? (
                <>আমাদের নিজস্ব <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-cyan-400 font-bold">টেক ভেনচারস</span></>
              ) : (
                <>Engineered Internal <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-cyan-400 font-bold">Studio Platforms</span></>
              )}
            </motion.h2>
            <p className="text-slate-400 mt-4 leading-relaxed max-w-2xl mx-auto text-sm sm:text-base">
              {isBN 
                ? "আমরা শুধু অন্যান্য ব্র্যান্ডের সলিউশন তৈরি করি না, স্ট্যাক এন কিউ থেকে নিজস্ব ইকোসিস্টেম উদ্ভাবন করি যা ইন্ডাস্ট্রির সেরা প্রযুক্তিগত দৃষ্টান্ত প্রমাণ করে।" 
                : "We build fully functioning businesses to prove our architecture. From real-time workshop controllers to automated developer systems."}
            </p>
          </div>

          {/* High-Fidelity Bento Grid Glimpse */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            
            {/* Bento Block 1: AUTO SPRINT (Garage Operations + Premium Retail) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 bg-[#0a0b10] border border-red-500/10 rounded-[32px] p-8 md:p-10 relative overflow-hidden group hover:border-red-500/20 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Racing Red Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-orange via-red-600 to-transparent" />
              <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-red-600/10 blur-[100px] rounded-full pointer-events-none transition-transform group-hover:scale-110" />

              <div>
                <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20 text-primary-orange">
                      <Wrench size={22} className="animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold font-display text-white tracking-tight group-hover:text-primary-orange transition-colors">
                        Auto Sprint
                      </h3>
                      <p className="text-xs font-mono text-slate-500">
                        {isBN ? "গ্যারেজ অটোমেশন ও ইকোসিস্টেম" : "GARAGE OPERATIONS & AUTOMOTIVE ECOSYSTEM"}
                      </p>
                    </div>
                  </div>
                  <span className="bg-red-500/15 border border-red-500/30 text-primary-orange text-[10px] font-mono tracking-widest font-bold uppercase py-1 px-3 rounded-full">
                    Active Venturing
                  </span>
                </div>

                <h4 className="text-lg font-bold text-slate-200 tracking-tight mb-3">
                  {isBN 
                    ? "সম্পূর্ণ সমাধান: গ্যারেজ বুকিং এবং কার্লে প্রিমিয়াম রিটেল" 
                    : "The Ultimate Digital Garage: Advanced Workshop ERP & Client Tracking"}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {isBN 
                    ? "একটি সম্পূর্ণ ইন্টিগ্রেটেড ওয়ার্কশপ ম্যানেজমেন্ট পোর্টাল, যা গাড়ির মালিকদের লাইভ ডায়াগনস্টিক রিপোর্ট জানার সুযোগ করে দেয়। পাশাপাশি কার্লে (Carlayy) ব্র্যান্ডের দুর্দান্ত সব প্রিমিয়াম মোডিফিকেশন এক ক্লিক-এ চেকআউট করার অভিজ্ঞতা।" 
                    : "Designed explicitly for premium auto services. Built with automated mechanic schedules, custom interactive POS routing, and deep structural accessories retail on top of Supabase."}
                </p>

                {/* Micro tech indicators */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {["React.js", "Express.js", "Supabase", "Carlayy Retail Engine", "Framer Motion"].map((tech, i) => (
                    <span key={i} className="bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg text-xs font-mono text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <img 
                  src="/src/assets/images/auto_sprint_hub_1779445743346.png" 
                  alt="Auto Sprint Hub" 
                  className="w-full h-48 md:h-56 object-cover rounded-2xl border border-white/5 group-hover:border-red-500/20 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-mono font-bold">
                    {isBN ? "কার্লে এর সাথে সংযুক্ত এবং চালু আছে" : "Synchronized directly with Carlayy brand"}
                  </span>
                  <Link to="/case-study/auto-sprint" className="inline-flex items-center gap-1.5 text-xs text-primary-orange font-bold hover:underline">
                    {isBN ? "ব্র্যান্ড জার্নি দেখুন" : "View Brand Journey"}<ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Bento Block 2: COMBINED FASHIONS & ART IN */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 flex flex-col gap-6 justify-between"
            >
              
              {/* Product Card 1: Combined Fashions */}
              <div className="bg-[#0a0b10] border border-amber-500/10 rounded-[32px] p-7 md:p-8 relative overflow-hidden group hover:border-amber-500/20 transition-all duration-300 flex-1 flex flex-col justify-between">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-600 to-transparent" />
                <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-amber-500/10 blur-[80px] rounded-full pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20">
                        <Shirt size={18} />
                      </div>
                      <h3 className="text-xl font-bold font-display text-white">Combined Fashions</h3>
                    </div>
                    <span className="bg-amber-500/10 text-amber-400 text-[9px] font-mono tracking-widest font-bold px-2.5 py-0.5 rounded border border-amber-500/20">
                      TEXTILE VENTURE
                    </span>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-xs leading-relaxed mb-4">
                    {isBN
                      ? "২০০৩ সাল থেকে বিশ্বমানের অ্যাপারেল প্রস্তুতকারক ও টেক্সটাইল ব্র্যান্ডের নির্ভরযোগ্য পার্টনার পোর্টফোলিও।"
                      : "A premium digital home for Dhaka's elite textile manufacturer, established in 2003, presenting industrial printing and global apparel export maps."}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2">{isBN ? "ব্যবহৃত টেকনোলজি" : "ARCHITECTURE USED"}</div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {["React.js", "Tailwind CSS", "Framer Motion"].map((tech, i) => (
                      <span key={i} className="bg-white/5 px-2 py-0.5 rounded text-[10px] font-mono text-slate-400 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link to="/products" className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-bold hover:underline">
                    {isBN ? "প্রোডাক্ট দেখুন" : "Explore Textile Platform"}<ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Product Card 2: Art In */}
              <div className="bg-[#0a0b10] border border-pink-500/10 rounded-[32px] p-7 md:p-8 relative overflow-hidden group hover:border-pink-500/20 transition-all duration-300 flex-1 flex flex-col justify-between">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-400 via-rose-600 to-transparent" />
                <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-pink-500/10 blur-[80px] rounded-full pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400 border border-pink-500/20">
                        <Palette size={18} />
                      </div>
                      <h3 className="text-xl font-bold font-display text-white">Art In</h3>
                    </div>
                    <span className="bg-pink-500/10 text-pink-400 text-[9px] font-mono tracking-widest font-bold px-2.5 py-0.5 rounded border border-pink-500/20">
                      CREATIVE STUDIO
                    </span>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-xs leading-relaxed mb-4">
                    {isBN
                      ? "গাণিতিক ফর্মুলা এবং ত্রিমাত্রিক ম্যাপিং সমন্বিত জেনারেটিভ মোশন আর্ট প্রজেকশন গ্যালারি।"
                      : "Algorithmic mathematics combined with physical spatial installations, complete with browser-rendered mathematical canvas designs."}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2">{isBN ? "ব্যবহৃত টেকনোলজি" : "ARCHITECTURE USED"}</div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {["Three.js", "GSAP Animations", "Canvas API"].map((tech, i) => (
                      <span key={i} className="bg-white/5 px-2 py-0.5 rounded text-[10px] font-mono text-slate-400 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link to="/products" className="inline-flex items-center gap-1.5 text-xs text-pink-400 font-bold hover:underline">
                    {isBN ? "স্টুডিও প্রোডাক্ট দেখুন" : "Explore Spatial Designs"}<ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

            </motion.div>
          </div>

          {/* Beautiful "Make Yours" CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 rounded-[32px] bg-gradient-to-r from-[#0d0e15] to-[#06070a] border border-white/5 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF6231]/5 via-transparent to-[#00f0ff]/5 pointer-events-none" />
            
            <div className="space-y-2 text-center sm:text-left z-10">
              <h4 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
                {isBN ? "আপনার নিজের কাস্টম প্ল্যাটফর্ম তৈরি করতে চান?" : "Want to Engine Your Own Custom Platform?"}
              </h4>
              <p className="text-xs text-slate-400 max-w-xl">
                {isBN 
                  ? "আপনার নিজস্ব রিকোয়ারমেন্ট অনুযায়ী সম্পূর্ণ কাস্টম ডিজাইন, প্রিমিয়াম টাইপোগ্রাফি এবং সুপার-ফাস্ট ফিচার নিয়ে আজই শুরু করুন।" 
                  : "Let's assemble a bespoke layout featuring beautiful interactions, clean databases, and custom typography fitted exactly to your business."}
              </p>
            </div>

            <Link to="/quote">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-2xl bg-gradient-orange text-white text-xs font-bold font-mono tracking-wider uppercase shadow-lg shadow-primary-orange/20 hover:shadow-primary-orange/30 shrink-0 z-10 flex items-center gap-2 outline-none cursor-pointer"
              >
                <span>{isBN ? "নিজের মতো তৈরি করুন" : "Make Yours"}</span>
                <ArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>

        </div>
      </section>

      {/* 4. BRAND IDENTITY CRAFTING: How We Make Brands Stand Out */}
      <section className="py-24 sm:py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Columns: Text Content */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/5 mb-4"
              >
                <Sparkles size={12} className="text-primary-orange" />
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-slate-400">
                  {isBN ? "ডিজিটাল ব্র্যান্ডিং দর্শন" : "OUR IDENTITY PHILOSOPHY"}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight"
              >
                {isBN ? (
                  <>সাধারণ টেমপ্লেট নয়, আমরা বানাই ব্র্যান্ডের <span className="text-gradient-orange">আসল সত্ত্বা</span></>
                ) : (
                  <>How We Build Digital Identities that <span className="text-gradient-orange">Stand Out</span></>
                )}
              </motion.h2>

              <p className="text-slate-400 mt-6 text-base leading-relaxed">
                {isBN 
                  ? "স্ট্যাক এন কিউ (Stack N Que) অত্যন্ত সতর্কভাবে প্রতিটি ইন্টারফেস তৈরি করে। আমরা বিশ্বাস করি অফলাইন ব্যবসায় আপনার যে সুনাম ও কাজের গভীরতা রয়েছে, তা ওয়েবসাইটে ফুটিয়ে তুলতে রেডিমেড ডিজাইনের চেয়ে ডেডিকেটেড ভিজ্যুয়াল ব্র্যান্ডিং প্রয়োজন। কাস্টম টাইপোগ্রাফি, রেসপন্সিভ টাচপয়েন্ট এবং দ্রুতগতির টেকনোলজির সমন্বয়ে আমরা ভিজিটরদের সরাসরি বিশ্বস্ত ক্লায়েন্টে রূপান্তর করি।" 
                  : "We don't build generic, cookie-cutter templates. We believe your physical quality and attention to detail deserve a custom, luxury web presence. By pairing fast modern code with clean typography and smart interactive details, we turn visitor scrolls into verified customer trust."}
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-primary-orange/10 flex items-center justify-center text-primary-orange shrink-0 mt-1">
                    <Zap size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{isBN ? "১. অনন্য ভিজ্যুয়াল সিস্টেম (Visual Distinction)" : "1. Tailored Visual Distinction"}</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      {isBN 
                        ? "কোনো সাধারণ ডিজাইন কোড নয়, প্রতিটি ব্র্যান্ডের জন্য আমরা মেকিউলেসলি কাস্টম ডিসপ্লে হেডিং এবং আধুনিক স্পেসিং তৈরি করি যেন ইউজারের প্রথম চোখেই প্রিমিয়াম ফিল অনুভূত হয়।" 
                        : "Every layout is meticulously tailored with professional display typography, generous negative space, and premium visual pacing representing your unique brand character."}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 shrink-0 mt-1">
                    <Sliders size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{isBN ? "২. রিয়েল-টাইম ইন্টারেক্টিভ ইন্টিগ্রেশন (Smart UX Widgets)" : "2. Engagement-Focused UX Widgets"}</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      {isBN 
                        ? "ঠিক যেমনটি আমরা করেছি অটো স্প্রিন্টের জন্য — কাস্টমারদের রেট খোঁজার জটিলতা দূর করতে রিয়েলটাইম ইন্টারেক্টিভ কাস্টম উইজেট বা ক্যালকুলেটর যুক্ত করে দ্রুত বুকিং সুনিশ্চিত করা।" 
                        : "Like the interactive rate estimator engineered for Auto Sprint, we design action-oriented interactive modules that instantly answer user questions and accelerate business conversion."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-gradient-orange text-white font-bold py-3.5 px-8 rounded-2xl text-sm transition-all shadow-lg shadow-primary-orange/20"
                  >
                    {isBN ? "আমাদের সাথে আলোচনা শুরু করুন" : "Start Your Brand Journey"}
                  </motion.button>
                </Link>
                <Link to="/products">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white/5 border border-white/10 hover:border-white/20 text-white font-bold py-3.5 px-8 rounded-2xl text-sm transition-all"
                  >
                    {isBN ? "আমাদের প্রোডাক্ট ডেক দেখুন" : "Explore Product Deck"}
                  </motion.button>
                </Link>
              </div>
            </div>

            {/* Right Columns: Minimalist Bento-Style Workflow Roadmap */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-primary-orange/5 blur-3xl rounded-full" />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative bg-gradient-to-br from-[#0e1017] to-black border border-white/5 p-8 rounded-[40px] shadow-2xl z-15 space-y-6"
              >
                <div className="border-b border-white/5 pb-4">
                  <h4 className="text-white font-bold text-base font-display">{isBN ? "ডিজিটাল রূপান্তর প্রক্রিয়া" : "Digital Transformation Blueprint"}</h4>
                  <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase tracking-wider">{isBN ? "ব্র্যান্ড প্রতিষ্ঠার ৪টি এলিট ধাপ" : "Four phases to custom brand dominance"}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <span className="text-primary-orange font-mono font-bold text-xs mt-0.5">01</span>
                    <div>
                      <h5 className="text-white text-xs font-bold font-mono uppercase">{isBN ? "ইনস্পেকশন ও অডিট" : "Business Audit"}</h5>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                        {isBN ? "আপনার অফলাইন কার্যক্রম, লক্ষ্য এবং প্রতিযোগীদের কঠোরভাবে বিশ্লেষণ করে দুর্বলতা এবং সম্ভাবনা চিহ্নিত করা।" : "Deep dive into your brick-and-mortar operations to pinpoint conversion gaps."}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start border-t border-white/5 pt-4">
                    <span className="text-cyan-400 font-mono font-bold text-xs mt-0.5">02</span>
                    <div>
                      <h5 className="text-white text-xs font-bold font-mono uppercase">{isBN ? "নান্দনিক ও পরিচ্ছন্ন ভিজ্যুয়াল ডিজাইন" : "Signature Aesthetic Tailoring"}</h5>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                        {isBN ? "আপনার ইউনিক কালার প্যালেট, প্রিমিয়াম টাইপোগ্রাফি এবং আধুনিক গ্লাস মরফিজম ইন্টারফেস ডিজাইন।" : "Construct unique typography scales, custom dark/light palettes, and beautiful layout styles."}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start border-t border-white/5 pt-4">
                    <span className="text-white font-mono font-bold text-xs mt-0.5">03</span>
                    <div>
                      <h5 className="text-white text-xs font-bold font-mono uppercase">{isBN ? "মেকানিক্যাল ইন্টারেক্টিভ ইঞ্জিনিয়ারিং" : "Custom Flow Engineering"}</h5>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                        {isBN ? "অত্যন্ত ফাস্ট রেন্ডারিং কোড, রিয়েলটাইম ইন্টারেক্টিভ রেট চার্ট এবং ইনস্ট্যান্ট বুকিং সল্যুশন।" : "Optimized code base development paired with lightweight animations to load instantly."}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start border-t border-white/5 pt-4">
                    <span className="text-emerald-400 font-mono font-bold text-xs mt-0.5">04</span>
                    <div>
                      <h5 className="text-white text-xs font-bold font-mono uppercase">{isBN ? "লিড অ্যান্ড কনভার্সন অপ্টিমাইজেশন" : "High-Action Lead Portals"}</h5>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                        {isBN ? "সহজে ব্যবহারযোগ্য সাবমিশন মেকানিজম যা কাস্টমারকে দ্বিধাদ্বন্দ্ব ছাড়াই সরাসরি কানেক্ট করতে সাহায্য করে।" : "Deploy minimal client entry steps directly connected with cloud diagnostic storage."}</p>
                    </div>
                  </div>
                </div>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. CONTACT GLIMPSE: High-Conversion Interactive Configurator */}
      <section className="py-24 sm:py-32 px-6 bg-gradient-to-t from-black to-[#050609] relative border-t border-white/5">
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-primary-orange/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="glass rounded-[40px] p-8 md:p-14 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-600/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 items-center">
              
              {/* Left text block */}
              <div className="lg:col-span-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-orange/10 border border-primary-orange/20 mb-4"
                >
                  <Send size={12} className="text-primary-orange" />
                  <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-primary-orange-light">
                    {isBN ? "গ্রোথ জার্নি শুরু করুন" : "LAUNCH YOUR BRAND TODAY"}
                  </span>
                </motion.div>

                <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight leading-none">
                  {isBN ? (
                    <>চলুন একসাথে <br/><span className="text-gradient-orange">অনন্য রূপান্তর ঘটাই</span></>
                  ) : (
                    <>Let’s Forge <br/><span className="text-gradient-orange">A Distinctive Presence</span></>
                  )}
                </h3>

                <p className="text-slate-400 mt-6 leading-relaxed max-w-sm text-sm sm:text-base">
                  {isBN 
                    ? "আপনার ব্যবসার জন্য একটি গতিশীল, সুন্দর এবং কনভার্সন-ফ্রেন্ডলি ওয়েব ডিজাইন করতে চান? নিচে ক্যাটাগরি বেছে নিয়ে আমাদের জানান।" 
                    : "Ready to take your business online with pristine typography and flawless loading speeds? Select a project framework below to begin."}
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    <span className="text-xs font-mono text-slate-300">
                      {isBN ? "২৪ ঘণ্টার মধ্যে এস্টিমেটেড ডিল এবং স্ট্র্যাটেজি সেশন" : "Full timeline and branding design strategy in 24h"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    <span className="text-xs font-mono text-slate-300">
                      {isBN ? "১০০% কাস্টম-টেইলর্ড কোড ও ইন্টারেক্টিভ উইজেটস" : "100% custom-tailored layouts without rigid templates"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right interactive micro form teaser */}
              <div className="lg:col-span-6 bg-black/40 border border-white/5 rounded-3xl p-6 sm:p-8">
                
                <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">
                  {isBN ? "ধাপ ১: আপনার প্রজেক্টের ধরন নির্বাচন করুন" : "STEP 1: SELECT YOUR PROJECT FORMAT"}
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    onClick={() => setInquiryType("custom-web")}
                    className={`py-3 px-4 rounded-xl border text-xs font-mono transition-all font-bold ${
                      inquiryType === "custom-web"
                        ? "bg-primary-orange/10 border-primary-orange text-primary-orange shadow-[0_0_15px_rgba(255,98,49,0.15)]"
                        : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                    }`}
                  >
                    Custom Web Portal
                  </button>
                  <button
                    onClick={() => setInquiryType("ecommerce")}
                    className={`py-3 px-4 rounded-xl border text-xs font-mono transition-all font-bold ${
                      inquiryType === "ecommerce"
                        ? "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                        : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                    }`}
                  >
                    E-Commerce Platform
                  </button>
                </div>

                {inquiryType === "custom-web" ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 mb-6"
                  >
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                        {isBN ? "আপনার মূল ফোকাস বা প্রয়োজনীয় ফিচারসমুহ" : "Target Features or Business Focus"}
                      </label>
                      <input 
                        type="text"
                        value={carQuery}
                        onChange={(e) => setCarQuery(e.target.value)}
                        placeholder="e.g. Lead appointment bookings, customer estimators, showcase..."
                        className="w-full bg-[#050609] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-orange transition-colors"
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 mb-6"
                  >
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 ml-1">
                        {isBN ? "প্রোডাক্টের বিবরণ ও পেমেন্ট চাহিদা" : "Product Nature & Payment Integrations"}
                      </label>
                      <input 
                        type="text"
                        value={carQuery}
                        onChange={(e) => setCarQuery(e.target.value)}
                        placeholder="e.g. Retail shop checkout, invoice generator, customer accounts..."
                        className="w-full bg-[#050609] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </motion.div>
                )}

                <Link to="/quote" className="w-full">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-orange text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-primary-orange/20 hover:shadow-primary-orange/30 transition-shadow outline-none cursor-pointer"
                  >
                    {isBN ? "সম্পূর্ণ কোটেশন ফর্মে যান" : "Proceed to Full Quote Inquiry"}
                    <ArrowRight size={16} />
                  </motion.button>
                </Link>

                <p className="text-[10px] text-center text-slate-500 mt-4 font-mono">
                  {isBN ? "* আমরা ২৪ ঘণ্টার মধ্যে প্রতিক্রিয়া দিয়ে থাকি" : "No initial payment required for quotation design mapping."}
                </p>

              </div>

            </div>
          </div>
        </div>
      </section>



    </div>
  );
};
