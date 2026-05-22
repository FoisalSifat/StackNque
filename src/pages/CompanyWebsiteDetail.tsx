import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Globe, 
  CheckCircle2, 
  TrendingUp, 
  Smartphone, 
  Lock, 
  Sparkles, 
  Laptop, 
  Users, 
  MapPin, 
  Layers, 
  ShieldCheck, 
  Clock, 
  Check,
  Zap
} from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import { Link } from "react-router-dom";

export const CompanyWebsiteDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // State for Interactive Feature configuration
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "home", "about", "services", "contact"
  ]);
  const [includeMaps, setIncludeMaps] = useState<boolean>(true);
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const featuresList = [
    { id: "home", labelEN: "Professional Homepage with Strong Branding", labelBN: "স্ট্রং ব্র্যান্ডিং সহ প্রফেশনাল হোমপেজ", timeDays: 3 },
    { id: "about", labelEN: "About Section (Story & Core Values)", labelBN: "অ্যাবাউট সেকশন (প্রতিষ্ঠানের ইতিহাস ও ভিশন)", timeDays: 2 },
    { id: "services", labelEN: "Services Breakdown (Clear & Structured)", labelBN: "সার্ভিস ব্রেকডাউন সেকশন (স্পষ্ট ও স্ট্রাকচার্ড)", timeDays: 2 },
    { id: "portfolio", labelEN: "Case Studies / Portfolio Showcase Grid", labelBN: "পোর্টফোলিও বা কেস স্টাডিজ গ্রিড", timeDays: 3 },
    { id: "testimonials", labelEN: "Client Testimonials & Feedback Hub", labelBN: "ক্লায়েন্ট টেস্টিমোনিয়াল ও ফিডব্যাক হাব", timeDays: 1 },
    { id: "contact", labelEN: "Lead Capture Inquiry Forum & Quick Contact", labelBN: "লিড ক্যাপচার এবং কুইক কন্টাক্ট সিস্টেম", timeDays: 2 },
  ];

  const toggleFeature = (id: string) => {
    // Keep at least layout essentials
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  const computedTime = 5 + (includeMaps ? 1 : 0) + selectedFeatures.reduce((acc, curr) => {
    const item = featuresList.find(f => f.id === curr);
    return acc + (item ? item.timeDays : 0);
  }, 0);

  const totalPoints = 80 + (includeMaps ? 15 : 0) + selectedFeatures.length * 20;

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
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-primary-orange/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-cyan-500/[0.03] blur-[160px] rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-[500px] h-[500px] bg-emerald-500/[0.02] blur-[150px] rounded-full" />
      </div>

      {/* Breadcrumb & Language Switcher */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 flex flex-row justify-between items-center gap-4">
        <Link 
          to="/services" 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 hover:border-primary-orange/30 transition-all duration-300"
        >
          <ArrowLeft size={14} className="text-primary-orange" />
          {isBN ? "সার্ভিসসমূহে ফিরে যান" : "Back to Services"}
        </Link>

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

      {/* Main Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-32">
        
        {/* HERO TITLE SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                <Globe size={14} className="animate-pulse" />
                {isBN ? "🏢 কর্পোরেট ডিজিটাল আইডেন্টিটি" : "🏢 CORPORATE DIGITAL IDENTITY"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "কর্পোরেট ওয়েবসাইট" : "Company Website"} <br />
                <span className="text-gradient-orange">{isBN ? "ডেভেলপমেন্ট সলিউশন" : "Development"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "একটি company website হলো আপনার business এর digital identity। কেউ যখন আপনার company সম্পর্কে জানে না, তখন প্রথম impression তৈরি হয় আপনার website দেখে। আর এই প্রথম আকর্ষণটাই ক্লায়েন্টদের দীর্ঘস্থায়ী সিদ্ধান্ত তৈরি করতে সবচেয়ে বড় ভূমিকা রাখে।" 
                  : "A beautiful company website acts as your business's ultimate digital passport. It shapes the critical first impression that convinces prospects to partner with you over competitors."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Secs 5-10</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ইনস্ট্যান্ট ট্রাস্ট গ্র্যাব" : "Attention Capture"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-cyan-400">100%</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "প্রফেশনাল আউটলুক" : "C-Suite Authority"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">SEO</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সার্চ ইঞ্জিন রেডি" : "Google Optimized"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Graphical Display Badge */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-[#0c0d12]/60 border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-cyan-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-cyan-500/10 blur-[60px] rounded-full group-hover:bg-cyan-500/15 transition-all duration-500" />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shadow-lg">
                  <Globe size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Established Brand
                </span>
              </div>

              {/* Company Branding Concept Visual */}
              <div className="space-y-4 my-6 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-3">
                  <div className="text-[11px] font-mono tracking-wider text-slate-500 uppercase">{isBN ? "গ্লোবাল ব্র্যান্ড ইমপ্যাক্ট" : "Brand Reputation Key"}</div>
                  <div className="text-lg font-bold text-white leading-snug">
                    {isBN ? "“আমরা এই বিজনেস নিয়ে সিরিয়াস ও পারফেক্ট”" : "“We are established, fully serious, and reliable.”"}
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s} className="w-2.5 h-1 bg-cyan-400 rounded-full" />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-black">
                    i
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-white">{isBN ? "ফার্স্ট ইমপ্রেশন বিল্ডার" : "First Contact Ready"}</div>
                    <div className="text-slate-400 text-[10px] leading-tight">{isBN ? "৫-১০ সেকেন্ডের মধ্যে বিশ্বাসযোগ্যতা ও মেসেজ ডেলিভারি" : "Establishes authority in less than 10 seconds"}</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={12} className="text-slate-400" />
                  <span>Trustworthy UI</span>
                </div>
                <span>Clean & High End</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* TRUST AND DESIGN MINDSET MODULES */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[24px] bg-[#121318]/40 p-8 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6">
                <Laptop size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ব্র্যান্ড ক্ল্যারিটি এবং ট্রাস্ট" : "Clarity & Trust First"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আমাদের ডিজাইনের প্রধান ফোকাস থাকে ট্রাস্ট, ক্ল্যারিটি এবং প্রফেশনালিজম। এমন একটি স্ট্রাকচার যা মুহূর্তের মধ্যে মানুষকে বুঝিয়ে দেয় আপনি কী করছেন।"
                  : "We place maximum emphasis on brand clarity. Your clients will instantly capture what you do, who you serve, and why you are the absolute best choice."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-600 mt-8 uppercase block">
              01 // DESIGN MINDSET
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 p-8 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <Users size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "নতুনদের বড় হিসেবে উপস্থাপন" : "Positioning Powerhouse"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "সবকিছু এমনভাবে ডিজাইন করা হয় যাতে আপনার বিজনেস অনেক নির্ভরযোগ্য ও বড় মনে হয়—এমনকি যদি আপনি একটি নতুন স্টার্টআপও হয়ে থাকেন।"
                  : "We design with visual weight and balance. Even if you are a newly founded startup, our layouts command authority and build trust with enterprise clients."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-600 mt-8 uppercase block">
              02 // SCALE IDENTITY
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 p-8 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">
                <TrendingUp size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "গুগলে বিশ্বাসযোগ্যতা লাভ" : "Serious About Growth"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আজকের কাস্টমাররা গুগল সার্চ মারার পর যেকোনো ব্র্যান্ড বিশ্বাস করে। একটি চমৎকার ও মসৃণ প্রফেশনাল কোম্পানি সাইট না থাকা মানে কাস্টমার হারানো।"
                  : "A distinct website sets you apart in competitive spaces. It acts as your silent 24/7 advocate, reinforcing that you are a serious and committed business."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-600 mt-8 uppercase block">
              03 // GROWTH FUEL
            </span>
          </motion.div>
        </div>

        {/* VISUAL BREAKDOWN OF COMPONENT BLOCKS */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "প্রিমিয়াম লেআউটের অংশসমূহ" : "ANATOMY OF THE WEBSITE"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "একটি আদর্শ কোম্পানি ওয়েবসাইটে যা যা থাকবে" : "Everything Built For Performance"}</h3>
            <p className="text-sm text-slate-400 mt-3">{isBN ? "আমরা নিম্নলিখিত অংশগুলোকে অত্যন্ত কাস্টমাইজড আকারে ফুটিয়ে তুলি" : "Each segment is engineered using custom components for a rich user experience"}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-cyan-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-cyan-400 select-none">MODULE 01</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "প্রফেশনাল হোমপেজ" : "Interactive Homepage"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার শক্তিশালী ব্র্যান্ডিং মেসেজ, কাস্টম ভিজ্যুয়াল ও স্ট্রং কল-টু-অ্যাকশন সমৃদ্ধ মেইন পেজ।" : "An entry experience matching your color palette, delivering your value proposition directly."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-cyan-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-cyan-400 select-none">MODULE 02</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "আমাদের গল্প (About Section)" : "About Section & Vision"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার লক্ষ্য, ইতিহাস এবং প্রতিষ্ঠানের সফলতার মূল ভিশনকে চমৎকারভাবে তুলে ধরা।" : "Showcase your origins, milestones, and strategic objectives using elegant scrolling grids."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-cyan-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-cyan-400 select-none">MODULE 03</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "পরিষ্কার সার্ভিস ব্রেকডাউন" : "Structured Services grid"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার দেওয়া সার্ভিসসমূহকে পৃথক পৃথক ইন্টারেক্টিভ কলামে সাজিয়ে প্রদর্শন করার ব্যবস্থা।" : "Display your distinct commercial services with bullet lists and sleek vector card graphics."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-cyan-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-cyan-400 select-none">MODULE 04</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "কেস স্টাডিজ ও পোর্টফোলিও" : "Case Studies Grid"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "পূর্বে করা জটিল প্রজেক্টের সমাধান ও সেগুলোর সাকসেস রেশিও সুন্দর ক্যাটালগে রাখা।" : "Build undeniable proof of delivery with structured image grids and performance metrics."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-cyan-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-cyan-400 select-none">MODULE 05</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "ক্লায়েন্ট ফিডব্যাক হাব" : "Customer Trust Center"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার সন্তুষ্ট ক্লায়েন্টদের অরিজিনাল মন্তব্য ও রিভিউ দিয়ে বিশ্বাস গড়ে তোলা।" : "Publish verified reviews and user reviews structured perfectly to convince visiting leads."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-cyan-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-cyan-400 select-none">MODULE 06</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "জিজ্ঞাসাবাদ ও গুগল ম্যাপস" : "Lead Forms & Maps Contact"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "ক্লায়েন্টদের সরাসরি যোগাযোগ করার সুন্দর ইনকোয়ারি ফর্ম এবং অপশনাল লোকেশন পিন।" : "Capture direct custom requests. Connect a tailored Google map so local clients find you easily."}</p>
            </div>

          </div>
        </div>

        {/* INTERACTIVE BUILDER - CALCULATE ESTIMATED SPECS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-28 bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-cyan-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 uppercase tracking-wider bg-cyan-500/5 px-3 py-1 rounded-md border border-cyan-500/10">
              <Zap size={12} />
              Branding Customizer
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "ওয়েবসাইটের মডিউলসমূহ সাজান" : "Configure Page Segments"}
            </h3>
            
            <p className="text-sm text-slate-400">
              {isBN 
                ? "আপনার কোম্পানি ওয়েবসাইটে যে যে মডিউল ও ইন্টিগ্রেশন চান তা কাস্টমাইজ করুন এবং কাজের জটিলতা ও সময় নির্ধারণের পরিবর্তন সরাসরি পর্যবেক্ষণ করুন।" 
                : "Select features dynamically below to adjust estimated engineering time blocks and design points for your website layout."}
            </p>

            <div className="space-y-3 pt-4">
              {featuresList.map((trait) => {
                const isSelected = selectedFeatures.includes(trait.id);
                return (
                  <button
                    key={trait.id}
                    onClick={() => toggleFeature(trait.id)}
                    className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                      isSelected 
                        ? "bg-cyan-500/5 border-cyan-500/30 text-white" 
                        : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                        isSelected ? "bg-cyan-500 border-cyan-500 text-black" : "border-slate-600"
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

            <div className="pt-2">
              <button
                onClick={() => setIncludeMaps(!includeMaps)}
                className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  includeMaps 
                    ? "bg-primary-orange/5 border-primary-orange/30 text-white" 
                    : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                    includeMaps ? "bg-primary-orange border-primary-orange text-black" : "border-slate-600"
                  }`}>
                    {includeMaps && <Check size={14} className="stroke-[3]" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-semibold">{isBN ? "ইন্টারেক্টিভ গুগল ম্যাপ ও কাস্টম পিন?" : "Custom Interactive Google Map?"}</span>
                    <span className="text-[10px] text-slate-500">{isBN ? "শোরুম বা অফিসের ভৌগোলিক রিয়েল-টাইম লোকেশন দেখানোর জন্য" : "Let local customers locate your address directly"}</span>
                  </div>
                </div>
                <span className="text-xs opacity-60 font-mono">+1d</span>
              </button>
            </div>
          </div>

          {/* Project Estimator Panel Right */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between bg-black/40 border border-white/5 p-8 rounded-2xl relative">
            <div className="space-y-6">
              <h4 className="text-md font-bold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-4">
                {isBN ? "আর্কিটেকচার মিটার" : "Corporate Blueprint"}
              </h4>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{isBN ? "ডিজাইনিং এবং স্ট্রাকচারিং পয়েন্ট:" : "Design Work Weight:"}</span>
                    <span className="font-mono text-white font-bold">{Math.round(totalPoints)} pts</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-cyan-400 to-orange-500" 
                      animate={{ width: `${Math.min(100, (totalPoints / 300) * 100)}%` }} 
                      transition={{ type: "spring", stiffness: 80 }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-y border-white/5">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-cyan-400" />
                    <span className="text-xs text-slate-400">{isBN ? "সম্ভাব্য ডেলিভারি স্পিড:" : "Est. Delivery Speed:"}</span>
                  </div>
                  <span className="text-lg font-black font-mono text-white">~ {computedTime} {isBN ? "দিন" : "Days"}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  {isBN ? "টেকনিক্যাল বেনিফিটস:" : "Engineering Highlights:"}
                </span>
                <div className="text-xs space-y-2 text-slate-400 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-cyan-400 shrink-0" />
                    <span>SEO Ready Semantics for Google SERP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-cyan-400 shrink-0" />
                    <span>Fully CSS Responsive Layout Adaptivity</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => setShowInquiryForm(true)}
                className="w-full py-4 px-6 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-sm text-black hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isBN ? "ফ্রি পরামর্শ ও ডেমো নিন" : "Request Free Brand Consultation"}
                <Sparkles size={16} className="animate-spin-slow text-black group-hover:text-white" />
              </button>
              <span className="text-[10px] text-center block text-slate-500 mt-2">
                {isBN ? "আমাদের প্রফেশনাল টিম ২৪ ঘণ্টার মধ্যে মকআপ নিয়ে আলোচনা করবে" : "We'll follow up with design concepts in 24 hours"}
              </span>
            </div>
          </div>
        </div>

        {/* Lead Submission Modal Form */}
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
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-505/5 blur-3xl pointer-events-none" />
                
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "ফ্রি কনসালটেশন ফর্ম" : "Brand Identity Consultation"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার প্রতিষ্ঠানের লক্ষ্য ও বিজনেস ক্যাটাগরি বিশ্লেষণ করে একটি আকর্ষণীয় প্রফেশনাল লেআউটের রূপরেখা দিতে নিচের তথ্য প্রদান করুন।" 
                    : "Describe your service goals and company profile below. Our branding experts will respond with clean structured layout directions."}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "অনুরোধ গৃহীত হয়েছে!" : "Received Successfully!"}</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        {isBN ? "ধন্যবাদ! অচিরেই আমাদের সিনিয়র আর্কিটেক্ট আপনার সাথে যোগাযোগ করবেন।" : "Thank you. Our senior interface architect is reviewing your brand targets."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "কোম্পানির নাম / প্রোফাইল নাম:" : "Company or Project Name:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: কম্বাইন্ড ফ্যাশনস" : "e.g., Combined Fashions"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "মোবাইল / হোয়াটসঅ্যাপ নাম্বর:" : "Mobile / WhatsApp Number:"}</label>
                      <input 
                        type="tel" 
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: 017XXXXXXXX" : "e.g., +880 17... "}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "স্পেশাল কোনো ভিশন বা ডিটেইলস:" : "Describe Brand Vision (if any):"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমাদের কাস্টম ড্যাশবোর্ড বা কেস বুকিং সার্ভিস লাগবে..." : "e.g., We need specific pages showcase plus dynamic client hubs..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button" 
                        onClick={() => setShowInquiryForm(false)}
                        className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/10 transition-all text-center"
                      >
                        {isBN ? "বাতিল" : "Cancel"}
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-xs font-bold text-black hover:text-white transition-all text-center shadow-lg"
                      >
                        {isBN ? "অনুরোধ সাবমিট" : "Submit Proposal"}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CORE QUOTE */}
        <div className="border-t border-white/5 pt-16 max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#444] block">💡 OUR COMMITMENT</span>
          <p className="text-md sm:text-lg text-gradient-orange font-bold font-display italic">
            {isBN 
              ? "“আমরা বিশ্বাস করি—একটি ভালো ওয়েবসাইট শুধু একটি ডিজাইন না, এটি একটি রিয়েল গ্রোথ ইঞ্জিন যা আপনার আদর্শ বিশ্বস্ততার মেসেজ বহন করে।”" 
              : "“We believe a superior website isn't just an image—it's a direct engine of credibility that delivers serious professional impact.”"}
          </p>
        </div>

      </div>
    </div>
  );
};
