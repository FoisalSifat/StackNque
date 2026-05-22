import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Home, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Zap,
  Map,
  Filter,
  Image,
  Layers,
  PhoneCall,
  MapPin
} from "lucide-react";
import { Link } from "react-router-dom";

export const RealEstateDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // State configurations values
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "listing", "gallery", "filters", "maps"
  ]);
  const [hasAgentDashboard, setHasAgentDashboard] = useState<boolean>(false);
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const featuresList = [
    { id: "listing", labelEN: "Property Listing Engine (For Sale / Rent)", labelBN: "প্রপার্টি লিস্টিং ইঞ্জিন (বিক্রয় ও ভাড়া প্রদর্শনী)", timeDays: 4 },
    { id: "gallery", labelEN: "High-Quality Multi-image & Video Gallery", labelBN: "হাই-কোয়ালিটি গ্যালারি ও ফ্লুইড ইমেজ স্লাইডার", timeDays: 2 },
    { id: "filters", labelEN: "Advanced Geographic & Price Smart Filters", labelBN: "অ্যাডভান্সড প্রাইস ও লোকেশন স্মার্ট ফিল্টারিং", timeDays: 3 },
    { id: "maps", labelEN: "Interactive Google Maps Location Integration", labelBN: "গুগল ম্যাপস ইন্টারেক্টিভ জোন পিন মানচিত্র", timeDays: 2 },
    { id: "inquiry", labelEN: "Direct Lead Intake & Property Booking Forms", labelBN: "গ্রাহকের সরাসরি যোগাযোগ ও লিড ইনটেক সিস্টেম", timeDays: 1 },
  ];

  const toggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  const computedTime = 6 + (hasAgentDashboard ? 4 : 0) + selectedFeatures.reduce((acc, curr) => {
    const item = featuresList.find(f => f.id === curr);
    return acc + (item ? item.timeDays : 0);
  }, 0);

  const totalPoints = 100 + (hasAgentDashboard ? 45 : 0) + selectedFeatures.length * 15;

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
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-orange-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-red-500/[0.03] blur-[160px] rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-[500px] h-[500px] bg-amber-500/[0.02] blur-[150px] rounded-full" />
      </div>

      {/* Navigation bar */}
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

      {/* Main layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-32">
        
        {/* HERO HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-xs font-bold text-orange-400 uppercase tracking-wider">
                <Home size={14} className="animate-pulse" />
                {isBN ? "🏡 সম্পত্তি ব্রাউজিং ও প্রদর্শনী" : "🏡 PREMIUM PROPERTY SEARCH ENGINE"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "রিয়েল এস্টেট ওয়েবসাইট" : "Real Estate Website"} <br />
                <span className="text-gradient-orange">{isBN ? "ডেভেলপমেন্ট সলিউশন" : "Development"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "রিয়েল এস্টেট বিজনেসে ট্রাস্ট, প্রেজেন্টেশন এবং ক্ল্যারিটি হলো সবচেয়ে গুরুত্বপূর্ণ। কাস্টমার চমৎকার ছবি, লোকেশন ও প্রাইস স্পষ্টভাবে দেখতে চায়। আমরা এমন রেডি সাইট বিল্ড করি যা আপনার ভিউ বাড়ায় এবং লিড উৎপন্ন করে।" 
                  : "Trust, details clarity, and stunning layouts are the blueprints of high-conviction real estate deals. Our platform delivers advanced directory searches and maps integrations."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Sell/Rent</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "প্রপার্টি তালিকা" : "Directory Setup"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-orange-400">Maps 2.0</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "লোকেশন পিন জোন" : "Interactive Pins"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">Leads</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "দ্রুত কন্টাক্ট ইনফো" : "Direct Intake"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Graphical Blueprint Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-[#0c0d12]/60 border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-orange-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-orange-500/10 blur-[60px] rounded-full group-hover:bg-orange-500/15 transition-all duration-500" />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shadow-lg">
                  <Home size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Premium Listing Live
                </span>
              </div>

              {/* Real Estate Theme mockup */}
              <div className="space-y-4 my-6 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-3">
                  <div className="text-[11px] font-mono tracking-wider text-orange-500 uppercase">{isBN ? "রিয়েল এস্টেট মেন্টালিটি" : "Aesthetic Standard Key"}</div>
                  <div className="text-md font-bold text-white leading-snug">
                    {isBN ? "“প্রিমিয়াম ডিজাইন মানেই দ্রুত প্রপার্টি ভ্যালু উপলব্ধি”" : "“Stunning layouts convey high resale valuation and prompt decisions.”"}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin size={12} className="text-orange-400" />
                    <span>Dhaka, Gulshan Zone Pins</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400">
                    <Layers size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-white">{isBN ? "স্মার্ট সার্চ ফিল্টার" : "Geo Filter Optimized"}</div>
                    <div className="text-slate-400 text-[10px] leading-tight">{isBN ? "লোকেশন ও বাজেট সিলেক্ট করে কয়েক সেকেন্ডে প্রপার্টি ফিল্টার" : "Filter flats by size, price ranges, and locality"}</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <Map size={12} className="text-slate-400" />
                  <span>Google Maps SDK API</span>
                </div>
                <span>Premium Quality Build</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BRUTALIST GRID MODULES */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-orange-950/[0.15] border border-orange-500/20 rounded-[32px] hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(249,115,22,0.03)]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <Filter size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "উন্নত সার্চ ফিল্টার" : "Smart Spatial Filter"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "বাইন্ডার বা রেন্টাল গ্রাহক যাতে মুহূর্তের মধ্যে নিজের কাঙ্খিত লোকেশন ও বাজেটের ফ্ল্যাট বা অ্যাপার্টমেন্ট খুঁজে পায় তার অত্যাধুনিক ফিল্টারিং সিস্টেম।"
                  : "Empower prospects to find the ideal apartment in seconds. Filters categorize by size ranges, cost weights, and dynamic parameters."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-600 mt-8 uppercase block">
              01 // FINDER INTUITIVE
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-amber-950/[0.15] border border-amber-500/20 rounded-tr-[48px] rounded-bl-[48px] hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(245,158,11,0.03)]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <Image size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "গ্ল্যামারাস ইমেজ গ্যালারি" : "HD Visual Galleries"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "রিয়েল এস্টেটের মূল শক্তি হলো সুন্দর ছবি। আমরা এমন রেসপন্সিভ মিডিয়া স্লাইডার সেটআপ করি যা প্রতিটি প্রপার্টিকে অত্যন্ত নান্দনিক দেখায়।"
                  : "Stunning image sliders combined with interior/exterior detail blocks make flats look attractive, maximizing dynamic walk-in leads."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // HIGH CONVICTION
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-red-950/[0.15] border border-red-500/20 rounded-tl-[48px] rounded-br-[48px] hover:border-red-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(239,68,68,0.03)] md:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">
                <Map size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "সরাসরি গুগল ইন্টিগ্রেশন" : "Embedded Geolocation"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "প্রপারার্টির সঠিক ভৌগোলিক অবস্থান এবং আশেপাশের প্রধান প্রতিষ্ঠানের দূরত্ব রিয়েল-টাইমে পরিমাপ করার ম্যাপস কানেকশন।"
                  : "Connect Google location APIs so leads can immediately analyze neighboring facilities, hospitals, and educational options."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // ZONE BLUEPRINT
            </span>
          </motion.div>
        </div>

        {/* SPEC LAYOUT GRID */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "প্রপার্টি পোর্টালে যা যা থাকছে" : "REAL ESTATE ANATOMY GRID"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "একটি আদর্শ প্রপার্টি ডিরেকটরি ডিজাইন" : "Built Built For Scale Real Estate"}</h3>
            <p className="text-sm text-slate-400 mt-3">{isBN ? "আমরা নিম্নলিখিত অ্যাডভান্সড মডিউল দিয়ে সাইটটি প্রস্তুত করি" : "Pristine components designed to capture and validate hot client prospects easily."}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-orange-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-orange-400 select-none">LIST 01</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "সাজানো প্রোপার্টি লিস্টিং" : "Elegant Flat Catalog"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "ফ্ল্যাট বা কমার্শিয়াল সাইটের আলাদা আলাদা ডাইনামিক পেজ ও ডিটেইলস গ্রিড।" : "Dedicated descriptive slots showcasing flat area, layout, and resale status cleanly."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-orange-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-orange-400 select-none">LIST 02</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "স্মার্ট জিপিএস লোকেশন" : "API Interactive Zone Map"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "রিয়েল-টাইম জিপিএস ইন্টিগ্রেশন যার মাধ্যমে কোনো ফ্ল্যাট কোন মহল্লায় তা ম্যাপে দেখা যাবে।" : "Seamless interactive zoom map allowing users to pinpoint Gulshan or Banani coordinates."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-orange-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-orange-400 select-none">LIST 03</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "উন্নত সার্চ মডিউল" : "Advanced Multi-Criteria Sorting"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "বেডরুমের সংখ্যা, সাইজ এবং বাথ কাউন্ট ও ওরিয়েন্টেশন দিয়ে ফিল্টার।" : "Filter by facing direction, total room metrics, garage space availability easily."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-orange-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-orange-400 select-none">LIST 04</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "তাত্ক্ষণিক লিড ইনটেক" : "Agent Lead Generation Forms"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "নির্দিষ্ট ফ্ল্যাটের পাশে থাকা ব্রোকার কন্টাক্ট এবং সরাসরি ইনকোয়ারি ফর্ম।" : "Allows leads to queue scheduling requests or direct phone intakes in touch."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-orange-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-orange-400 select-none">LIST 05</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "ব্রোকার ড্যাশবোর্ড" : "Agent Dashboard Core"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "এজেন্টদের জন্য কাস্টম প্রপার্টি যোগ বা মূল্য পরিবর্তনের সহজ ড্যাশবোর্ড।" : "Easy drag-drop interface enabling realtors to adjust listing cards from mobile screens."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-orange-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-orange-400 select-none">LIST 06</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "প্যানোরামিক ভিউ শো" : "Panoramic Image Engine"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "প্রপারার্টির ড্রোন ওভারভিউ এবং অ্যাম্বিয়েন্স সুন্দর ল্যান্ডস্কেপ মিডিয়া।" : "Enables custom drone footage loops, making property cards look high-valued."}</p>
            </div>
          </div>
        </div>

        {/* ESTIMATION MODULE CALCULATOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-28 bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-orange-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 uppercase tracking-wider bg-orange-500/5 px-3 py-1 rounded-md border border-orange-500/10">
              <Zap size={12} />
              Directory Customizer
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "কনফিগারেশন সাজান" : "Configure Page Segments"}
            </h3>
            
            <p className="text-sm text-slate-400">
              {isBN 
                ? "আপনার রিয়েল এস্টেট সাইটে কি কি এক্সপার্টাইজ এবং অপশন রাখতে চান তা পরিবর্তন করে ডেলিভারি স্পিড অনুমান করুন:" 
                : "Toggle specific layout modules dynamically below to scale estimated design complexity values easily."}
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
                        ? "bg-orange-500/5 border-orange-500/30 text-white" 
                        : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                        isSelected ? "bg-orange-500 border-orange-500 text-black" : "border-slate-600"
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
                onClick={() => setHasAgentDashboard(!hasAgentDashboard)}
                className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  hasAgentDashboard 
                    ? "bg-primary-orange/5 border-primary-orange/30 text-white" 
                    : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                    hasAgentDashboard ? "bg-primary-orange border-primary-orange text-black" : "border-slate-600"
                  }`}>
                    {hasAgentDashboard && <Check size={14} className="stroke-[3]" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-semibold">{isBN ? "মাল্টি-এজেন্ট লগইন ও সেলফ পোস্টিং ড্যাশবোর্ড?" : "Secure Multi-agent Posting Portal?"}</span>
                    <span className="text-[10px] text-slate-500">{isBN ? "স্মার্ট ফ্ল্যাট পোস্টিং এবং রিপ্রেজেন্টেশন ড্যাশবোর্ড" : "Allows team agents to list flats securely on their own screens"}</span>
                  </div>
                </div>
                <span className="text-xs opacity-60 font-mono">+4d</span>
              </button>
            </div>
          </div>

          {/* Estimates right column blueprint */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between bg-black/40 border border-white/5 p-8 rounded-2xl relative">
            <div className="space-y-6">
              <h4 className="text-md font-bold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-4">
                {isBN ? "আর্কিটেকচার মিটার" : "Property Blueprint"}
              </h4>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{isBN ? "ডিজাইনিং এবং স্ট্রাকচারিং পয়েন্ট:" : "Design Work Weight:"}</span>
                    <span className="font-mono text-white font-bold">{Math.round(totalPoints)} pts</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-orange-400 to-amber-500" 
                      animate={{ width: `${Math.min(100, (totalPoints / 300) * 100)}%` }} 
                      transition={{ type: "spring", stiffness: 80 }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-y border-white/5">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-orange-400" />
                    <span className="text-xs text-slate-400">{isBN ? "সম্ভাব্য ডেলিভারি স্পিড:" : "Est. Delivery Speed:"}</span>
                  </div>
                  <span className="text-lg font-black font-mono text-white">~ {computedTime} {isBN ? "দিন" : "Days"}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  {isBN ? "টেকনিক্যাল হাইলাইটস:" : "Architecture Highlights:"}
                </span>
                <div className="text-xs space-y-2 text-slate-400 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-orange-400 shrink-0" />
                    <span>Gulshan/Banani Fast Search Coordinates API</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-orange-400 shrink-0" />
                    <span>Auto Responsive Drone Video Compression</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => setShowInquiryForm(true)}
                className="w-full py-4 px-6 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-sm text-black hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isBN ? "কোটেবিল আলোচনা করুন" : "Request Free Property Layout"}
                <Sparkles size={16} className="animate-spin-slow text-black group-hover:text-white" />
              </button>
              <span className="text-[10px] text-center block text-slate-500 mt-2">
                {isBN ? "আমাদের সিনিয়র ডেভেলপার ২৪ ঘণ্টার মধ্যে মকআপ পেজ নিয়ে কথা বলবেন" : "Consult with our property interface experts in 24 hours"}
              </span>
            </div>
          </div>
        </div>

        {/* Form dialog submission modal */}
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
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-505/5 blur-3xl pointer-events-none" />
                
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "প্রোপার্টি পোর্টাল আলোচনা" : "Real Estate Platform Request"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার বিজনেসের পরিধি ও কাস্টম লোকেশন পছন্দসমূহ প্রদান করুন। আমাদের টিম কাস্টম লেআউট ডেমো নিয়ে আলোচনা করবে।" 
                    : "Define your catalog target and agent count below. Our specialist real estate developers will reach out shortly."}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "অনুরোধ সাকসেসফুল!" : "Proposal Logged!"}</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        {isBN ? "অশেষ ধন্যবাদ! আমাদের সিনিয়র আর্কিটেক্ট দ্রুত যোগাযোগ করবেন।" : "Successfully queued! Our expert architectural designer will align with you soon."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "কোম্পানি / এজেন্সির নাম:" : "Project / Agency Name:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: রূপায়ন প্রোপার্টির" : "e.g., Green Property Ltd."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "মোবাইল / হোয়াটসঅ্যাপ নাম্বার:" : "Mobile / WhatsApp Number:"}</label>
                      <input 
                        type="tel" 
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: +880 16..." : "e.g., +880 16..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার বিশেষ লক্ষ্য বা কাস্টম রিকোয়ারমেন্টস:" : "Any Custom Map or Listing Requirements:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমরা উত্তরায় মূলত অ্যাপার্টমেন্ট বিক্রি করি, অটো এসএমএস এলার্ট দরকার..." : "e.g., We cover mostly apartments in Gulshan. Need multi-owner filters..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-400 transition-colors resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold text-black hover:text-white transition-all text-center shadow-lg"
                      >
                        {isBN ? "রিকোয়েস্ট পাঠান" : "Book Custom Flow"}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CORE FOOTER BRAND INTENT */}
        <div className="border-t border-white/5 pt-16 max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#444] block">💡 OUR COMMITMENT</span>
          <p className="text-md sm:text-lg text-gradient-orange font-bold font-display italic">
            {isBN 
              ? "“রিয়েল এস্টেট বিজনেসে চমৎকার ভিজ্যুয়াল শো মানেই প্রোপার্টির দ্বিগুণ ভ্যালু এবং ক্লায়েন্টদের দ্রুত ট্রাস্ট।”" 
              : "“In the real estate ecosystem, elite presentation is the key that multiplies perceived flats valuation and instantly solidifies buyer trust.”"}
          </p>
        </div>

      </div>
    </div>
  );
};
