import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Utensils, 
  CheckCircle2, 
  Pizza, 
  Sparkles, 
  Clock, 
  Check, 
  Zap,
  BookOpen,
  MapPin,
  CalendarDays,
  Flame,
  Star
} from "lucide-react";
import { Link } from "react-router-dom";

export const RestaurantDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // Reservation simulator states
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "homepage", "menu", "reservation", "location"
  ]);
  const [includeGallery, setIncludeGallery] = useState<boolean>(true);
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "", attendees: "2" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const featuresList = [
    { id: "homepage", labelEN: "Elegant Food Visuals Hero Entry", labelBN: "লোভনীয় ফুড ভিজ্যুয়াল সহ এলিগেন্ট হোমপেজ", timeDays: 3 },
    { id: "menu", labelEN: "Dynamic Categorized Food Menu System", labelBN: "ক্যাটাগরি-ভিত্তিক ডাইনামিক ডিজিটাল ফুড মেনু", timeDays: 3 },
    { id: "reservation", labelEN: "Online Table Reservation & Confirmation", labelBN: "অনলাইন টেবিল বুকিং ও রিজার্ভেশন সিস্টেম", timeDays: 4 },
    { id: "location", labelEN: "Google Maps Location & Contact Integration", labelBN: "গুগল ম্যাপস লোকেশন ও ডিরেকশন ইন্টিগ্রেশন", timeDays: 1 },
    { id: "specials", labelEN: "Chef's Specials & Limited Offers Segment", labelBN: "শেফ স্পেশাল এবং লিমিটেড অফার সেকশন", timeDays: 2 },
    { id: "reviews", labelEN: "Verified Customer Reviews Feed", labelBN: "ভেরিফাইড কাস্টমার রিভিউ ও ফিডব্যাক প্যানেল", timeDays: 1 },
  ];

  const toggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  const computedTime = 4 + (includeGallery ? 2 : 0) + selectedFeatures.reduce((acc, curr) => {
    const item = featuresList.find(f => f.id === curr);
    return acc + (item ? item.timeDays : 0);
  }, 0);

  const totalPoints = 90 + (includeGallery ? 20 : 0) + selectedFeatures.length * 15;

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedInquiry(true);
    setTimeout(() => {
      setShowInquiryForm(false);
      setSubmittedInquiry(false);
      setFormData({ name: "", phone: "", message: "", attendees: "2" });
    }, 4500);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-slate-100 overflow-hidden font-sans">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-amber-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-orange-500/[0.03] blur-[160px] rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-[500px] h-[500px] bg-red-500/[0.02] blur-[150px] rounded-full" />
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

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-32">
        
        {/* HERO HEADER SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Utensils size={14} className="animate-pulse" />
                {isBN ? "🍕 ডিজিটাল ডাইনিং অভিজ্ঞতা" : "🍕 DIGITAL DINING DESIGN"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "রেস্টুরেন্ট ওয়েবসাইট" : "Restaurant Website"} <br />
                <span className="text-gradient-orange">{isBN ? "ডেভেলপমেন্ট সলিউশন" : "Development"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "একটি রেস্টুরেন্ট ওয়েবসাইট শুধু মেনু দেখানোর জায়গা না—এটা আপনার রেস্টুরেন্টের ডিজিটাল অভিজ্ঞতা। আজকের কাস্টমার আগে অনলাইনে ছবি ও রিভিউ দেখে সিদ্ধান্ত নেয়। একটি নিখুঁত সাইট আপনার ওয়াক-ইন মেহমান এবং অর্ডার বুস্ট করে।" 
                  : "A restaurant site is no longer just a digital menu card—it is the gateway to your guest experience. Our designs guide hungry prospects naturally into bookings and fast visits."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">1-Click</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সহজ টেবিল বুকিং" : "Table Booking"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-amber-400">Categories</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ডিজিটাল লাইভ মেনু" : "Digital Live Menu"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">SEO</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সার্চ ইঞ্জিন বুস্ট" : "Google Visibility"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive Graphic: Table Reservation Card Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-[#0c0d12]/60 border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-amber-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-amber-500/10 blur-[60px] rounded-full group-hover:bg-amber-500/15 transition-all duration-500" />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shadow-lg">
                  <Pizza size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Reserve Interactive
                </span>
              </div>

              {/* Reservation Preview Container */}
              <div className="space-y-4 my-6 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-3">
                  <div className="text-[11px] font-mono tracking-wider text-amber-500 uppercase">{isBN ? "গ্রাহক সন্তুষ্টির প্রতীক" : "Customer Attraction Core"}</div>
                  <div className="text-md font-bold text-white leading-snug">
                    {isBN ? "“অনলাইনে সুন্দর খাবারের ও ডাইনিং পরিবেশের ফার্স্ট ইমপ্রেশন”" : "“Beautiful digital showcase translates directly to walk-in reservations.”"}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span>5.0 (480+ Reviews Google)</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                    <Flame size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-white">{isBN ? "বুকিং প্রসেস হ্রাস" : "Friction-Free Table Reserve"}</div>
                    <div className="text-slate-400 text-[10px] leading-tight">{isBN ? "অহেতুক ফোন কল কমে সরাসরি অর্ডার ও বুকিং" : "Simplifies customer booking by 80%"}</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <BookOpen size={12} className="text-slate-400" />
                  <span>Interactive Menu UI</span>
                </div>
                <span>Premium Quality</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* REASONING BLOCKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-amber-950/[0.15] border border-amber-500/20 rounded-[32px] hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(245,158,11,0.03)]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-6">
                <Pizza size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "আকর্ষণীয় ফুড ভিজ্যুয়াল" : "Visual Hunger Appeal"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "গ্রাহক প্রথমে ভালো ছবি দেখে আকৃষ্ট হয়। আমরা আপনার স্পেশাল ফুড প্লেট ও পরিবেশের আকর্ষণীয় ছবিসহ সাইট আর্কিটেক্ট করি যা ক্ষুধা বাড়ায়।"
                  : "We place your finest culinary plates at the very top. High-resolution imagery combined with pristine layouts naturally drives appetite."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // DINING MINDSET
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-orange-950/[0.15] border border-orange-500/20 rounded-tr-[48px] rounded-bl-[48px] hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(249,115,22,0.03)]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <CalendarDays size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "স্মুথ বুকিং ও সুবিধা" : "Frictionless Booking Grid"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "বারবার ফোন করার ঝামেলা এড়িয়ে গ্রাহক সরাসরি ফোন বা ওয়েবসাইট থেকে টেবিল সিলেক্ট করে বুকিং পাঠাতে পারে অত্যন্ত সহজে।"
                  : "Remove intermediate telephone coordination. Let customers choose slots, specify counts, and send automated live bookings."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // OPERATION FLOW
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
                <MapPin size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "লোকাল গুগল এসইও" : "Google Local Maps Power"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "মানুষ যখন আশেপাশে কোনো ক্যাফে বা রেস্টুরেন্ট খোঁজে, আপনার ওয়েবসাইট থাকলে তা গুগল ম্যাপে সবার আগে শো করে ট্রাফিক বাড়ায়।"
                  : "Integrate exact geolocation API markers. Capture continuous local searches when hungry users look for the best diners nearby."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // LOCAL AUTHORITY
            </span>
          </motion.div>
        </div>

        {/* ANATOMY TABLE DETAILS */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "রেস্টুরেন্ট প্ল্যাটফর্মের রূপরেখা" : "THE DIGITAL KITCHEN BLUEPRINT"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "আপনার ফুড সাইটে যা যা থাকছে" : "Designed for Seamless Dining Reach"}</h3>
            <p className="text-sm text-slate-400 mt-3">{isBN ? "আমরা প্রতিটি এলিমেন্টকে আকর্ষণীয় কালারস ও দ্রুত গতির ইমেজের সাহায্যে তৈরি করি" : "Every plate, menu card, and location pin is fine-tuned for high user retention"}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MEMBER 01</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "হিরো ফুড ব্যানার" : "Aesthetic Hero Food Layout"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার মূল ডিশ ও ইন্টারিয়র ভিউ সম্বলিত হাই-ডেফিনিশন ব্যানার এবং কাস্টম স্বাগত বচন।" : "Rich visual banners, showcasing your restaurant ambiance and signature hot dishes."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MEMBER 02</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "ডিজিটাল মেনু সিস্টেম" : "Category Wise Digital Menu"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "খাবারের ক্যাটাগরি, উপাদান ও আকর্ষণীয় দাম আলাদা করার চমৎকার ডিজিটাল মেনু।" : "Sort breakfast, lunch, and mocktails cleanly. Guests can browse menu items with ease."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MEMBER 03</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "টেবিল বুকিং সেটআপ" : "Online Reservation System"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "তারিখ, সময় ও মেহমান সংখ্যা নির্ধারণ করে ঝামেলাহীন এবং ইনস্ট্যান্ট বুকিং।" : "Allows guests to specify details in seconds, keeping your tables fully booked."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MEMBER 04</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "দিকনির্দেশনা ও ম্যাপ" : "Location & Maps Integration"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার রেস্টুরেন্টের সঠিক ভৌগোলিক কো-অর্ডিনেট এবং ক্লিক টু গুগল ডিরেকশন সার্ভিস।" : "Enables customers to calculate exact routing to your physical outlet via touch."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MEMBER 05</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "শেফ স্পেশাল এবং অফার্স" : "Chef's Specials Segment"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "লিমিটেড অফার বা বিশেষ ইভেন্টের আকর্ষণীয় ফুড কম্বো উপস্থাপন প্যানেল।" : "Publish discounts and seasonal packages with dynamic urgency banners."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MEMBER 06</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "ফটো ও অ্যাম্বিয়েন্স গ্যালারি" : "Photo Gallery & Ambiance"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "খাবারের দারুণ ক্লাইম্যাক্স এবং আপনার রেস্টুরেন্টের নান্দনিক আবহ ফুটিয়ে তোলার গ্রিড।" : "Let guests feel the dining vibe. Beautiful imagery helps convert browsers into diners."}</p>
            </div>
          </div>
        </div>

        {/* INTERACTIVE SPEC CALCULATOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-28 bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-amber-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider bg-amber-500/5 px-3 py-1 rounded-md border border-amber-500/10">
              <Zap size={12} />
              Diner Setup Customizer
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "মডিউল কাস্টমাইজ করুন" : "Configure Custom Modules"}
            </h3>
            
            <p className="text-sm text-slate-400">
              {isBN 
                ? "আপনার সাইটে যে সব কাস্টম মডিউল রাখতে চান তা পছন্দ করুন এবং এটি ডেলিভারি স্পিড ও ডিজাইনের জটিলতায় কেমন প্রভাব ফেলছে তা দেখে নিন।" 
                : "Select or deselect features below to fine-tune your estimated layout structure and delivery speed on the fly."}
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
                        ? "bg-amber-500/5 border-amber-500/30 text-white" 
                        : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                        isSelected ? "bg-amber-500 border-amber-500 text-black" : "border-slate-600"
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
                onClick={() => setIncludeGallery(!includeGallery)}
                className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  includeGallery 
                    ? "bg-primary-orange/5 border-primary-orange/30 text-white" 
                    : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                    includeGallery ? "bg-primary-orange border-primary-orange text-black" : "border-slate-600"
                  }`}>
                    {includeGallery && <Check size={14} className="stroke-[3]" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-semibold">{isBN ? "প্রিমিয়াম রেস্টুরেন্ট ছবি ও ফুড গ্যালারি মডিউল?" : "Include High-Def Food Grid Gallery?"}</span>
                    <span className="text-[10px] text-slate-500">{isBN ? "খাবারের দারুণ ফ্লেভার এবং রেস্টুরেন্টের নান্দনিক আবহ" : "Publish custom high-definition ambient restaurant images"}</span>
                  </div>
                </div>
                <span className="text-xs opacity-60 font-mono">+2d</span>
              </button>
            </div>
          </div>

          {/* Blueprint estimation results right */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between bg-black/40 border border-white/5 p-8 rounded-2xl relative">
            <div className="space-y-6">
              <h4 className="text-md font-bold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-4">
                {isBN ? "আর্কিটেকচার মিটার" : "Diner Blueprint"}
              </h4>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{isBN ? "ডিজাইনিং এবং স্ট্রাকচারিং পয়েন্ট:" : "Design Work Weight:"}</span>
                    <span className="font-mono text-white font-bold">{Math.round(totalPoints)} pts</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-amber-400 to-orange-500" 
                      animate={{ width: `${Math.min(100, (totalPoints / 300) * 100)}%` }} 
                      transition={{ type: "spring", stiffness: 80 }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-y border-white/5">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-amber-400" />
                    <span className="text-xs text-slate-400">{isBN ? "সম্ভাভ্য ডেলিভারি স্পিড:" : "Est. Delivery Speed:"}</span>
                  </div>
                  <span className="text-lg font-black font-mono text-white">~ {computedTime} {isBN ? "দিন" : "Days"}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  {isBN ? "টুইকস ও অপ্টিমাইজেশন:" : "Diner Highlights:"}
                </span>
                <div className="text-xs space-y-2 text-slate-400 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-amber-400 shrink-0" />
                    <span>Instant Category Filters for Food Cards</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-amber-400 shrink-0" />
                    <span>Touch Friendly Mobile Order Triggers</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => setShowInquiryForm(true)}
                className="w-full py-4 px-6 rounded-xl bg-amber-500 hover:bg-amber-600 font-bold text-sm text-black hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isBN ? "ফ্রি কনসালটেশন নিন" : "Request Free Consultation"}
                <Sparkles size={16} className="animate-spin-slow text-black group-hover:text-white" />
              </button>
              <span className="text-[10px] text-center block text-slate-500 mt-2">
                {isBN ? "আমাদের প্রফেশনাল টিম ২৪ ঘণ্টার মধ্যে যোগাযোগ করবে" : "We will revert with custom mockup concepts in 24 hours"}
              </span>
            </div>
          </div>
        </div>

        {/* Form Modal Dialog popup */}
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
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-505/5 blur-3xl pointer-events-none" />
                
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "ফ্রি ডেমো এবং কনসালটেশন" : "Restaurant Solution Request"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার খাবারের ধরণ, রেস্টুরেন্টের লক্ষ্য এবং অন্যান্য ফিচার নিয়ে কথা বলতে আপনার তথ্য সাবমিট করুন।" 
                    : "Fill in the details below. Our design architects will map out custom visual concepts tailored to your cuisine."}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "অনুরোধ সাকসেসফুল!" : "Request Sent!"}</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        {isBN ? "ধন্যবাদ! কিছুক্ষণের মধ্যেই আমাদের টিম আপনার সাথে সলভ ডিসকাশনে ফিরে আসবে।" : "We have successfully registered your interest. Our strategist will connect shortly."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "রেস্টুরেন্ট / ক্যাফে নাম:" : "Restaurant / Cafe Name:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: ঢাকা কড়াই বা কফি বার" : "e.g., Coffee Bar or Dhaka Diner"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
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
                        placeholder={isBN ? "যেমন: 013XXXXXXXX" : "e.g., +880 13..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার ফুড টাইপ ও বিশেষ কোনো রিকোয়ারমেন্টস:" : "Cuisine Type & Any Special Layout Needs:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমাদের কুইক হোম ডেলিভারি ও ডিজিটাল কিউআর কোড মেনু লাগবে..." : "e.g., Spicy local and western dishes. Need custom reservation charts..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-xs font-bold text-black hover:text-white transition-all text-center shadow-lg"
                      >
                        {isBN ? "বুকিং রিকোয়েস্ট পাঠান" : "Submit Consultation"}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER QUOTE */}
        <div className="border-t border-white/5 pt-16 max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#444] block">💡 OUR CORE VISION // আমাদের লক্ষ্য</span>
          <p className="text-md sm:text-lg text-gradient-orange font-bold font-display italic">
            {isBN 
              ? "“আমরা শুধু ওয়েবসাইট তৈরি করি না—আমরা আপনার রেস্টুরেন্টের স্বাদ ও আতিথেয়তাকে ডিজিটাল মাধ্যমে রিয়েল গ্রোথে কনভার্ট করি।”" 
              : "“We don't just build sites—we transform your dining flavor and hospitality style into robust digital growth opportunities.”"}
          </p>
        </div>

      </div>
    </div>
  );
};
