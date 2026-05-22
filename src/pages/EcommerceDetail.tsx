import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  ShoppingBag, 
  CheckCircle2, 
  TrendingUp, 
  Smartphone, 
  Lock, 
  Sparkles, 
  Search, 
  MousePointerClick, 
  Truck, 
  Building2, 
  Layers, 
  Percent, 
  HelpCircle,
  Clock,
  MessageSquare,
  Activity,
  User,
  Zap,
  Check
} from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import { Link } from "react-router-dom";

export const EcommerceDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // State for Interactive Scope Configuration Widget
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "checkout", "payment"
  ]);
  const [customCatalogSize, setCustomCatalogSize] = useState<number>(50); // number of products
  const [customPOS, setCustomPOS] = useState<boolean>(false);
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const featuresList = [
    { id: "checkout", labelEN: "Smooth Cart & One-Click Checkout", labelBN: "সহজ শপিং কার্ট ও ওয়ান-ক্লিক চেকআউট", priceIndex: 10, timeDays: 3 },
    { id: "payment", labelEN: "Secure Card & Online Payment Gateways", labelBN: "নিরাপদ কার্ড ও অনলাইন পেমেন্ট গেটওয়ে ইন্টিগ্রেশন", priceIndex: 15, timeDays: 4 },
    { id: "filtering", labelEN: "Category-wise Smart Filtering", labelBN: "ক্যাটাগরি অনুযায়ী স্মার্ট ফিল্টারিং", priceIndex: 8, timeDays: 2 },
    { id: "search", labelEN: "Advanced Auto-suggest Live Search", labelBN: "অ্যাডভান্সড অটো-সাজেস্ট লাইভ সার্চ", priceIndex: 12, timeDays: 2 },
    { id: "tracking", labelEN: "Real-time Order Status Tracking", labelBN: "রিয়েল-টাইম অর্ডার স্ট্যাটাস ট্র্যাকিং", priceIndex: 10, timeDays: 3 },
    { id: "dashboard", labelEN: "Customer & Sales Analytics Dashboard", labelBN: "গ্রাহক ও সেলস অ্যানালিটিক্স ড্যাশবোর্ড", priceIndex: 20, timeDays: 5 },
    { id: "multiLanguage", labelEN: "Bilingual (EN / Bangla) Support", labelBN: "দ্বি-ভাষিক (ইংরেজি ও বাংলা) সাপোর্ট", priceIndex: 12, timeDays: 3 },
  ];

  const toggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  // Compute estimate
  const baseTime = 7; // days
  const computedTime = baseTime + 
    (customCatalogSize > 100 ? 3 : customCatalogSize > 50 ? 1 : 0) + 
    (customPOS ? 4 : 0) +
    selectedFeatures.reduce((acc, currentId) => {
      const trait = featuresList.find(f => f.id === currentId);
      return acc + (trait ? trait.timeDays : 0);
    }, 0);

  const totalPoints = 100 + 
    (customCatalogSize * 0.5) + 
    (customPOS ? 60 : 0) + 
    selectedFeatures.length * 25;

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedInquiry(true);
    setTimeout(() => {
      setShowInquiryForm(false);
      setSubmittedInquiry(false);
      setFormData({ name: "", phone: "", message: "" });
    }, 4500);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-slate-100 overflow-hidden font-sans">
      
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-primary-orange/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/3 right-10 w-[550px] h-[550px] bg-sky-500/[0.03] blur-[160px] rounded-full" />
        <div className="absolute bottom-20 left-1/3 w-[500px] h-[500px] bg-emerald-500/[0.03] blur-[150px] rounded-full" />
      </div>

      {/* Breadcrumb / Nav Actions bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 flex flex-row justify-between items-center gap-4">
        <Link 
          to="/services" 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 hover:border-primary-orange/30 transition-all duration-300"
        >
          <ArrowLeft size={14} className="text-primary-orange" />
          {isBN ? "সার্ভিসসমূহে ফিরে যান" : "Back to Services"}
        </Link>

        {/* Local Page Language Switcher Toggle */}
        <div className="flex items-center gap-1 bg-[#121318]/90 border border-white/10 p-1 rounded-full text-[11px] font-bold shrink-0 shadow-lg">
          <button
            onClick={() => setLocalLang("BN")}
            className={`px-3.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              localLang === "BN"
                ? "bg-primary-orange text-black font-black shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            বাংলা
          </button>
          <button
            onClick={() => setLocalLang("EN")}
            className={`px-3.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              localLang === "EN"
                ? "bg-primary-orange text-black font-black shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-32">
        
        {/* HERO TITLE GRID SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-primary-orange/10 border border-primary-orange/20 text-xs font-bold text-primary-orange uppercase tracking-wider">
                <ShoppingBag size={14} className="animate-pulse" />
                {isBN ? "🛒 প্রিমিয়াম ই-কমার্স সার্ভিস" : "🛒 PREMIUM E-COMMERCE DEVELOPMENT"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "ই-কমার্স ওয়েবসাইট" : "E-commerce Website"} <br />
                <span className="text-gradient-orange">{isBN ? "ডেভেলপমেন্ট সলিউশন" : "Development"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "একটি E-commerce website শুধু একটি অনলাইন দোকান না—এটা আপনার পুরো ব্যবসাকে ডিজিটাল দুনিয়ায় নিয়ে যাওয়ার এবং স্ক্যাল করার একটি স্পেশালাইজড পাওয়ার-কোর।" 
                  : "An E-commerce website isn't just an online storefront—it's a high-performance system designed to convert interest into revenue and scale your business limits."}
              </p>

              {/* Instant Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">3 Click</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "অপ্টিমাইজড চেকআউট" : "Optimized Checkout"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-sky-400">24/7</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "স্বয়ংক্রিয় সেলস ফ্লো" : "Automated Sales Flow"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">100%</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সিকিউরড পেমেন্ট স্লট" : "Secured Gateways"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive animated graphical component in right visual area */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-[#0c0d12]/60 border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-primary-orange/20 transition-all duration-500"
            >
              {/* Spinning background halo */}
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-primary-orange/10 blur-[60px] rounded-full group-hover:bg-primary-orange/15 transition-all duration-500" />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-primary-orange/10 border border-primary-orange/20 flex items-center justify-center text-primary-orange shadow-lg">
                  <ShoppingBag size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live Conversions
                </span>
              </div>

              {/* Minimalist Dashboard Visual Mimic */}
              <div className="space-y-4 my-6 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{isBN ? "আজকের মোট সেলস" : "Today's Gross Store Sales"}</span>
                    <span className="text-xs text-emerald-400 font-bold font-mono">+34.8%</span>
                  </div>
                  <div className="text-2xl font-black text-white font-mono">৳ 1,48,520</div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary-orange" 
                      initial={{ width: 0 }} 
                      animate={{ width: "84%" }} 
                      transition={{ duration: 1.5, delay: 0.5 }} 
                    />
                  </div>
                </div>

                {/* Instant Notification Hook Mimic */}
                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-white">Sifat (Dhaka)</div>
                    <div className="text-slate-400 text-[10px]">{isBN ? "২ মিনিট আগে ১টি অর্ডার সম্পন্ন করেছেন" : "Checked out 1 item • 2 mins ago"}</div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">৳৯,৫০০</span>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <Lock size={12} className="text-slate-400" />
                  <span>Enrypted</span>
                </div>
                <span>React SPA Architecture</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BRUTALIST & USER INTEGRATED COPY BLOCKS - TRADING VISITOR ATTENTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 relative group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <TrendingUp size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ডিজিটাল ট্রান্সফরমেশন" : "Complete Transformation"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আজকের দিনে মানুষ দোকানে যাওয়ার আগে অনলাইনে সার্চ করে ও সিদ্ধান্ত নেয়। আপনার ডাইরেক্ট ইকোনমি যদি অফলাইন-লিমিটেড থাকে, তাহলে রেডি বায়াররা চলে যাচ্ছেন আপনার প্রতিযোগীর কাছে।"
                  : "Today, customers compare options online before making choices. If your inventory scales only physically, potential buyers who are ready to purchase will bypass you."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] group-hover:text-primary-orange/50 transition-colors mt-8 uppercase block">
              01 // MARKET LANDSCAPE
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 relative group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6">
                <Smartphone size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "মোবাইল-ফার্স্ট অপ্টিমাইজেশন" : "Fully Optimized Sales"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আমরা শুধু সুন্দর লেআউট বানাই না, বরং মোবাইল ডিভাইস থেকে শুরু করে ডেস্কটপে সহজে ৩ ক্লিকের মধ্যে অর্ডার কমপ্লিট করার মতো গতিশীল স্কেলিং তৈরি করি।"
                  : "We combine flawless modern aesthetics with speed science. Our builds reduce shopping friction so users complete orders in seconds right from their handheld screens."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] group-hover:text-cyan-400/50 transition-colors mt-8 uppercase block">
              02 // CONVERSION DRIVEN
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 relative group flex flex-col justify-between md:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">
                <Sparkles size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "২৪/৭ উন্মুক্ত রানিং শপ" : "Open 24/7 Globally"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "একটি ফিজিক্যাল শপের সময় ও সীমারেখা থাকে। কিন্তু ই-কমার্স ওয়েবসাইট আপনার দোকানকে অনাবিল চব্বিশ ঘণ্টা সচল রাখে। আপনি ঘুমালেও সেলস অটোমেটিক হতেই থাকে।"
                  : "A brick-and-mortar storefront faces operational caps on hours, locations, and headcount. An integrated digital storefront is open 24/7, making money even while you sleep."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] group-hover:text-emerald-400/50 transition-colors mt-8 uppercase block">
              03 // SCALABLE REVENUE
            </span>
          </motion.div>
        </div>

        {/* DEEP ARCHITECTURAL CAPABILITIES - DENSE VISUAL CARDS MAPS FROM USER CONTENT */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "সিস্টেম কম্পোনেন্টস" : "SYSTEM FEATURES"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "আমরা কীভাবে আপনার ই-কমার্স রেডি করি" : "How We Engineer Your Shopping Engine"}</h3>
            <p className="text-sm text-slate-400 mt-3">{isBN ? "১ম দিন থেকে হাই কনভার্সন রেট নিশ্চিত করতে আমরা প্রতিটি খুঁটিনাটি আর্কিটেক্ট করি" : "We sculpt every micro-interaction to defend and maximize your sales conversions"}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* 1 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-primary-orange/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-primary-orange/10 flex items-center justify-center text-primary-orange mb-4 font-mono font-bold text-xs select-none">
                01
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "ক্যাটালগ সিস্টেম" : "Modern Product Catalog"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "অত্যন্ত স্টাইলিশ এবং রেসপন্সিভ হাই-রেজুলিউশন গ্রিড, যেখানে গ্রাহক সহজে প্রোডাক্ট পছন্দ করতে পারেন।" : "High-fidelity galleries optimized for compression, letting users load and explore your collections instantaneously."}</p>
            </div>

            {/* 2 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-sky-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400 mb-4 font-mono font-bold text-xs select-none">
                02
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "স্মার্ট ফিল্টারিং" : "Smart Categories & Filter"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "সাইজ, কালার ও ব্র্যান্ড অনুযায়ী নিমিষে ফিল্টার ও খোঁজার জন্য অ্যাডভান্সড কুয়েরি অপ্টিমাইজেশন।" : "Instant category and attribute search patterns so clients discover exactly what they need in seconds."}</p>
            </div>

            {/* 3 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-emerald-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4 font-mono font-bold text-xs select-none">
                03
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "নিরাপদ পেমেন্ট গেটওয়ে" : "Secure Payment Gateway"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "বিভিন্ন ডমেস্টিক ও ইন্টারন্যাশনাল কার্ড এবং অনলাইন পেমেন্ট মেথডের সাথে ফুল ইন্টিগ্রেটেড কাস্টম পেমেন্ট সলিউশন।" : "Flawless API integrations with domestic and international payment tools, enabling error-free credit card steps."}</p>
            </div>

            {/* 4 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-violet-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 mb-4 font-mono font-bold text-xs select-none">
                04
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "অর্ডার ট্র্যাকিং" : "Order Tracker Desk"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "প্রোডাক্ট প্যাকিং থেকে ডেলিভারি পর্যন্ত গ্রাহকদের রিয়েল-টাইম এসএমএস ও ওয়েব ট্র্যাকিং।" : "Dynamic status workflows allowing clients to securely trace their orders from warehouse dispatch to doorstep."}</p>
            </div>

            {/* 5 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-4 font-mono font-bold text-xs select-none">
                05
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "অ্যাডমিন ড্যাশবোর্ড" : "Sleek Admin Control"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "স্টক কন্ট্রোল, অর্ডার রিসিভ, ক্যাম্পেইন বাজেট ট্র্যাকিং-এর জন্য একটি আধুনিক ড্যাশবোর্ড।" : "Control catalog inventory, view real-time sales curves, and process shipments inside an administrative panel."}</p>
            </div>

            {/* 6 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-rose-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400 mb-4 font-mono font-bold text-xs select-none">
                06
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "দ্রুত চেকআউট" : "Easy 2-Step Checkout"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "কার্ট পেজে অতিরিক্ত জটিলতা এড়িয়ে সরাসরি ২ পদক্ষেপে অর্ডার কমপ্লিট ফানেল।" : "Engineered step counts to suppress cart abandonment, converting warm traffic beautifully."}</p>
            </div>

            {/* 7 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-lime-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-lime-500/10 flex items-center justify-center text-lime-400 mb-4 font-mono font-bold text-xs select-none">
                07
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "ইনভেন্টরি অ্যালার্ট" : "Stock Alert Manager"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "প্রোডাক্টের স্টক কমে গেলে স্বয়ংক্রিয় অ্যাডমিন ইমেইল বা ইনডেক্স নোটিফিকেশন।" : "Auto SMS or dashboard logs prompting admin when dynamic product stock hits critically low thresholds."}</p>
            </div>

            {/* 8 */}
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-fuchsia-500/30 transition-all duration-300">
              <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400 mb-4 font-mono font-bold text-xs select-none">
                08
              </div>
              <h4 className="text-lg font-bold font-display text-slate-100 mb-2">{isBN ? "কাস্টম পিওএস সিঙ্ক" : "Custom POS System"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "ফিজিক্যাল শো-রুম থাকলে, সেটির সেলস ডেটার সাথে আপনার ওয়েবসাইটের লাইভ স্টক ইন্টিগ্রেশন।" : "Synchronize your offline physical outlet sales records instantly with the online web inventory engine."}</p>
            </div>

          </div>
        </div>

        {/* HIGHLY INTERACTIVE UX COMPONENT: THE CONFIGURATION SCOPE ESTIMATOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-28 bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-primary-orange/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-orange uppercase tracking-wider bg-primary-orange/5 px-3 py-1 rounded-md border border-primary-orange/10">
              <Zap size={12} />
              Interactive Builder
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার ই-কমার্স স্টোর কনফিগার করুন" : "Configure Your Store Scope"}
            </h3>
            
            <p className="text-sm text-slate-400">
              {isBN 
                ? "আমাদের ইন্টারেক্টিভ কনফিগারেশন টুলের মাধ্যমে আপনি যে ফিচারগুলো চান তা অন/অফ করুন ও লাইভ সিস্টেমে রেন্ডার হওয়ার সময়কাল ও জটিলতার মিটার চেক করুন।" 
                : "Select features dynamically below to adjust estimated engineering hours and complexity rating for your store builder layout."}
            </p>

            {/* Features choices grid */}
            <div className="space-y-3 pt-4">
              {featuresList.map((trait) => {
                const isSelected = selectedFeatures.includes(trait.id);
                return (
                  <button
                    key={trait.id}
                    onClick={() => toggleFeature(trait.id)}
                    className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                      isSelected 
                        ? "bg-primary-orange/5 border-primary-orange/30 text-white" 
                        : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                        isSelected ? "bg-primary-orange border-primary-orange text-black" : "border-slate-600"
                      }`}>
                        {isSelected && <Check size={14} className="stroke-[3]" />}
                      </div>
                      <span className="text-xs sm:text-sm font-semibold">{isBN ? trait.labelBN : trait.labelEN}</span>
                    </div>
                    <span className="text-xs opacity-60 font-mono">+{trait.timeDays}d</span>
                  </button>
                );
              })}
            </div>

            {/* Range slider for product volume */}
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-semibold text-slate-200">
                  {isBN ? "প্রোডাক্ট কন্সট্রাকশন ভলিউম (ক্যাটালগ সাইজ):" : "Estimated Product Catalog Size:"}
                </span>
                <span className="text-xs font-mono font-bold text-primary-orange bg-primary-orange/10 px-2 py-0.5 rounded">
                  {customCatalogSize}+ {isBN ? "প্রোডাক্টস" : "Products"}
                </span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="500" 
                step="10"
                value={customCatalogSize} 
                onChange={(e) => setCustomCatalogSize(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary-orange"
              />
            </div>

            {/* Toggle button for physical shop sync */}
            <div className="pt-2">
              <button
                onClick={() => setCustomPOS(!customPOS)}
                className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                  customPOS 
                    ? "bg-sky-500/5 border-sky-500/30 text-white" 
                    : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                    customPOS ? "bg-sky-400 border-sky-400 text-black" : "border-slate-600"
                  }`}>
                    {customPOS && <Check size={14} className="stroke-[3]" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-semibold">{isBN ? "শো-রুম কাস্টম POS সিস্টেম সিঙ্ক?" : "Showroom Custom POS System Integration?"}</span>
                    <span className="text-[10px] text-slate-500">{isBN ? "ফিজিক্যাল শোরুমের লাইভ স্টক আপডেট হবে" : "Keep brick-and-mortar register in sync"}</span>
                  </div>
                </div>
                <span className="text-xs opacity-60 font-mono">+4d</span>
              </button>
            </div>
          </div>

          {/* Configuration Summary Output Column */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between bg-black/40 border border-white/5 p-8 rounded-2xl relative">
            <div className="space-y-6">
              <h4 className="text-md font-bold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-4">
                {isBN ? "কনফিগারেশন স্যাম্পল" : "Live Complexity Scope"}
              </h4>

              {/* Development scale estimation */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{isBN ? "ডিজাইন এবং কোডিং জটিলতা:" : "Engineering Points:"}</span>
                    <span className="font-mono text-white font-bold">{Math.round(totalPoints)} pts</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-orange-500 to-sky-500" 
                      animate={{ width: `${Math.min(100, (totalPoints / 400) * 100)}%` }} 
                      transition={{ type: "spring", stiffness: 80 }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-y border-white/5">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-primary-orange" />
                    <span className="text-xs text-slate-400">{isBN ? "সম্ভাব্য ডেলিভারি সময়কাল:" : "Est. Delivery Speed:"}</span>
                  </div>
                  <span className="text-lg font-black font-mono text-white">~ {computedTime} {isBN ? "দিন" : "Days"}</span>
                </div>
              </div>

              {/* Specs outline summaries based on selections */}
              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  {isBN ? "নির্বাচিত আর্কিটেকচার সেটআপ:" : "Selected Stack Highlights:"}
                </span>
                <div className="text-xs space-y-2 text-slate-400 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                    <span>SPA Frame with Optimized API Handlers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                    <span>Server-Side Secure Checkout Verification</span>
                  </div>
                  {customPOS && (
                    <div className="flex items-center gap-2 text-sky-400">
                      <CheckCircle2 size={12} className="text-sky-400 shrink-0" />
                      <span>Two-Way Real-time Inventory Webhook</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Direct inquiry trigger inside the card for high engagement! */}
            <div className="pt-8">
              <button 
                onClick={() => setShowInquiryForm(true)}
                className="w-full py-4 px-6 rounded-xl bg-primary-orange hover:bg-orange-600 font-bold text-sm text-black hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isBN ? "ফ্রি কনসালটেশন নিন" : "Request Free Consultation"}
                <Sparkles size={16} className="animate-spin-slow text-black group-hover:text-white" />
              </button>
              <span className="text-[10px] text-center block text-slate-500 mt-2">
                {isBN ? "আমাদের স্পেশালিস্ট ২৪ ঘণ্টার মধ্যে যোগাযোগ করবেন" : "We'll get back to you within 24 hours"}
              </span>
            </div>
          </div>
        </div>

        {/* HIGH-END CONVERSIVE POPUP MODAL FOR LEADS */}
        <AnimatePresence>
          {showInquiryForm && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative w-full max-w-md bg-[#0d0e12] border border-white/10 rounded-[28px] p-8 shadow-2xl overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-orange/5 blur-3xl pointer-events-none" />
                
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "ফ্রি পরামর্শ ও স্কেলিং প্ল্যান" : "Get Free Expert Consultation"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার বিজনেস মডেল অনুযায়ী প্রফেশনাল টিম কেমন সলিউশন তৈরি করবে তার ফ্রি গাইডলাইন দিতে আমাদের আপনার ফোন ও নাম সাবমিট করুন।" 
                    : "Enter your contact details. Our senior designer will audit your store requirements and reach out and draft a scope proposal."}
                </p>

                {submittedInquiry ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                      <Check className="stroke-[3]" size={32} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white">{isBN ? "সাবমিট সফল হয়েছে!" : "Received Successfully!"}</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        {isBN ? "ধন্যবাদ! আমাদের প্রতিনিধি দ্রুত আপনার সাথে যোগাযোগ করবে।" : "Thank you. Our senior designer is allocating time blocks for your inquiry now."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার নাম / প্রতিষ্ঠানের নাম:" : "Name / Brand Name:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: সুমিত হাসান" : "e.g., Sumit Hasan"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-orange transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "হোয়াটসঅ্যাপ / মোবাইল নাম্বর:" : "WhatsApp / Mobile Number:"}</label>
                      <input 
                        type="tel" 
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: 017XXXXXXXX" : "e.g., +880 1712 ..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-orange transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "বিশেষ কোনো প্রয়োজনীয়তা থাকলে বলুন:" : "Any Specific Feature Requirement?"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমি কাস্টম ইনভেন্টরি কানেক্ট করতে চাই..." : "e.g., Integrate physical stock register..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary-orange transition-colors resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button" 
                        onClick={() => setShowInquiryForm(false)}
                        className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/10 transition-all text-center"
                      >
                        {isBN ? "বাতিল করুন" : "Cancel"}
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 py-3 px-4 rounded-xl bg-primary-orange hover:bg-orange-600 text-xs font-bold text-black hover:text-white transition-all text-center shadow-lg"
                      >
                        {isBN ? "অনুরোধ পাঠান" : "Submit Request"}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CHIC CORE VALUE PROP PARAGRAPH */}
        <div className="border-t border-white/5 pt-16 max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#444] block">💡 OUR CORE BELIEF // আমাদের লক্ষ্য</span>
          <p className="text-md sm:text-lg text-gradient-orange font-bold font-display italic">
            {isBN 
              ? "“আমরা শুধু একটি সাধারণ ওয়েবসাইট তৈরি করি না—আমরা আপনার ব্যবসাকে একটি পরিমাপযোগ্য (Scalable) ডিজিটাল স্টোরে রূপান্তর করি।”" 
              : "“We don’t just construct code and upload layout designs—we transform your operations into a fully scalable digital profit engine.”"}
          </p>
        </div>

      </div>
    </div>
  );
};
