import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Cloud, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Zap,
  Lock,
  Database,
  BarChart3,
  Key,
  Cpu,
  Terminal,
  Layers
} from "lucide-react";
import { Link } from "react-router-dom";

export const SaasDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // State configurations values
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "landing", "auth", "sub", "admin"
  ]);
  const [isSecureSSL, setIsSecureSSL] = useState<boolean>(true);
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const featuresList = [
    { id: "landing", labelEN: "Modern Explanatory Landing Page (SEO Ready)", labelBN: "আধুনিক এক্সপ্লানেটরি প্রডাক্ট ল্যান্ডিং পেজ", timeDays: 4 },
    { id: "auth", labelEN: "Secure Authentication & User Registration System", labelBN: "সুরক্ষিত অথেনটিকেশন ও ইউজার রেজিষ্ট্রেশন সিস্টেম", timeDays: 3 },
    { id: "sub", labelEN: "Automated Stripe Subscription Setup & Dynamic Plans", labelBN: "স্বয়ংক্রিয় সাবস্ক্রিপশন ও পেমেন্ট ইন্টিগ্রেশন (Stripe)", timeDays: 4 },
    { id: "admin", labelEN: "Executive Admin Dashboard & Customer Metrics", labelBN: "অ্যাডমিন ড্যাশবোর্ড ও কাস্টমার এনালিটিক্স চার্ট", timeDays: 4 },
    { id: "panel", labelEN: "Feature-based Restricted Dynamic User Panel", labelBN: "ফিচার-ভিত্তিক কাস্টম ডিক্লেয়ার্ড ইউজার প্যানেল", timeDays: 3 },
  ];

  const toggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  const computedTime = 8 + (isSecureSSL ? 1 : 0) + selectedFeatures.reduce((acc, curr) => {
    const item = featuresList.find(f => f.id === curr);
    return acc + (item ? item.timeDays : 0);
  }, 0);

  const totalPoints = 120 + (isSecureSSL ? 20 : 0) + selectedFeatures.length * 20;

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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-blue-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-cyan-500/[0.03] blur-[160px] rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-[500px] h-[500px] bg-violet-500/[0.02] blur-[150px] rounded-full" />
      </div>

      {/* Navigation actions bar */}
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
        
        {/* HERO HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-blue-400 uppercase tracking-wider">
                <Cloud size={14} className="animate-pulse" />
                {isBN ? "⚙️ পরিমাপযোগ্য ওয়েব আর্কিটেকচার" : "⚙️ SCALABLE SOFTWARE ARCHITECTURE"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "সাস (SaaS) অ্যাপ্লিকেশন" : "SaaS Platform"} <br />
                <span className="text-gradient-orange">{isBN ? "ডেভেলপমেন্ট সলিউশন" : "Development"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "একটি SaaS website শুধু landing page না, এটা আপনার complete product ecosystem। আমরা এমন SaaS platform তৈরি করি যা scalable, secure এবং user-friendly হয়—যার সাহায্যে আপনি সাবস্ক্রিপশন-ভিত্তিক গ্লোবাল রেভিনিউ জেনারেট করতে পারবেন।" 
                  : "A SaaS interface is a high-performance business machine. It handles instant onboarding, subscription logic, and detailed administrative analytics under a secured umbrella."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Secured</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "মাল্টি-টেন্যান্ট লক" : "Tenant Lock"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Stripe</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "স্বয়ংক্রিয় পেমেন্ট" : "Sub Billing"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">99.9%</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "হাই-টাইম আপটাইম" : "API Uptime"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive mockup visually detailing client token metrics */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-[#0c0d12]/60 border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-blue-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-blue-500/10 blur-[60px] rounded-full group-hover:bg-blue-500/15 transition-all duration-500" />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-lg">
                  <Cpu size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  SaaS Sandbox Live
                </span>
              </div>

              {/* Secure API Key Concept Box */}
              <div className="space-y-4 my-6 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-3">
                  <div className="text-[11px] font-mono tracking-wider text-blue-500 uppercase">{isBN ? "ডেভেলপার স্যান্ডবক্স" : "Investor-Ready Standards"}</div>
                  <div className="text-md font-bold text-white leading-snug">
                    {isBN ? "“গ্লোবাল গাইডলাইন মেনে স্কেলেবল কোড ও হাই-সিকিউরিটি মেজারস”" : "“Enterprise-ready code architecture designed to sustain high concurrent hits.”"}
                  </div>
                  <div className="flex gap-1.5 items-center text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded border border-white/5">
                    <Terminal size={12} className="text-blue-400" />
                    <span>$ npm run production</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Lock size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-white">{isBN ? "নিরাপদ ডাটাবেজ" : "Database Shield"}</div>
                    <div className="text-slate-400 text-[10px] leading-tight">{isBN ? "মাল্টি-টেন্যান্ট সিকিউরিটি ও ডাটা পৃথকীকরণ" : "Secured behind Supabase RLS and custom tokens"}</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <BarChart3 size={12} className="text-slate-400" />
                  <span>Interactive user charts</span>
                </div>
                <span>React Flow Stack</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BRUTALIST KEY HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6">
                <Key size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ইউজার ম্যানেজমেন্ট ও লগইন" : "Authentication Auth Flow"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "গ্রাহকদের অত্যন্ত নিরাপদে অ্যাকাউন্ট খোলার ও ওথ (OAuth) বা ম্যাজিক লিংকের সাহায্যে ঝামেলাহীন লগইন করার ব্যবস্থা।"
                  : "Fully structured registration and login engines utilizing modern magic link systems and email OTP confirmation."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // CORE DECK USER
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <Layers size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "সাবস্ক্রিপশন ও বিলিং বাস্ট" : "Stripe Billing Infrastructure"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "স্বয়ংক্রিয় বিলিং প্ল্যান (ম্যানথলি/ইয়ারলি) যার মাধ্যমে কার্ড এবং বিটিসি দিয়ে গ্লোবাল পেমেন্ট গ্রহণ করা সহজ হয়।"
                  : "Stripe recurring billing with secure webhooks to activate/deactivate client premium tiers instantly based on payment."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // REVENUE ENGINE
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">
                <BarChart3 size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "বিশ্লেষণমূলক ড্যাশবোর্ড" : "High-Impact Charts"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "অ্যাডমিন এবং ইনভেস্টরদের জন্য রিচার্টস বা ডি৩ দ্বারা প্রস্তুতকৃত অত্যন্ত ভিজ্যুয়াল গ্রাফ ও ইউজার ড্যাশবোর্ড প্যানেল।"
                  : "Incorporate D3/Recharts data analytics. Allow administration to check MRR, user count increments, and active licenses."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // VALUATION HUB
            </span>
          </motion.div>
        </div>

        {/* DETAILED FEATURES LIST */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "সাস প্রজেক্ট ব্লুপ্রিন্ট" : "SAAS ARCHITECT FRAMEWORK"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "আমাদের প্রযুক্তির পূর্ণাঙ্গ কাঠামো" : "Sustained Velocity For Growth"}</h3>
            <p className="text-sm text-slate-400 mt-3">{isBN ? "একটি গ্লোবাল প্রোডাক্ট ডিস্ট্রিবিউশন করার সব প্রয়োজনীয় প্যারামিটার নিচে দেওয়া হলো" : "Configure features that suit corporate requirements in a unified dashboard"}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-blue-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-blue-400 select-none">MEMBER 01</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "কিলার ল্যান্ডিং পেজ" : "Conversion Landing Page"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার সফটওয়্যারের প্রধান জটিলতার নিখুঁত সমাধান, ফিচারস ব্রেকডাউন ও চমৎকার ইউজার রিটেনশন লুপ।" : "Clear UX flow detailing value propositions, feature sets, and pricing packages."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-blue-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-blue-400 select-none">MEMBER 02</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "নিরাপদ রেজিস্ট্রেশন" : "Auth Gateways"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "গুগল, গিটহাব ওয়ান-ক্লিক বা কাস্টম জোনে ইমেইল পাসওয়ার্ড সিকিউরড আইডি হ্যান্ডলিং।" : "Integrate secured login gates supporting OAuth standard authentication blocks."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-blue-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-blue-400 select-none">MEMBER 03</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "সাবস্ক্রিপশন প্ল্যান" : "Automated Stripe Billing"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "পছন্দমাফিক ডাইনামিক লাইসেন্স প্ল্যান যা ক্রেডিট কার্ড বা লোকাল মেথড দিয়ে পে করা সম্ভব।" : "Fully integrated Stripe subscriptions module for dynamic multi-plan checkouts."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-blue-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-blue-400 select-none">MEMBER 04</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "এক্সিকিউটিভ ড্যাশবোর্ড" : "SaaS Master Dashboard"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "টোটাল সেলস ট্র্যাকিং, নতুন ইউজার এ্যাক্টিভিটি এবং এমআরআর (MRR) রিপোর্ট দেখার কলাম।" : "Check users retention, track churn metrics, and browse dynamic system logs."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-blue-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-blue-400 select-none">MEMBER 05</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "ফিচার-ভিত্তিক প্যানেল" : "Dynamic Workspace Panel"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "ফ্রি গ্রাহকদের থেকে প্রো গ্রাহকদের আলাদা করে প্রিভিলেজ এসাইন করার আর্কিটেকচার।" : "Dynamic layouts giving clients exact panel privileges based on active subscription tiers."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-blue-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-blue-400 select-none">MEMBER 06</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "উন্নত কোডবেস" : "Scalable API Core"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "পোস্টগ্রেস এবং নোড ব্যাকএন্ড দিয়ে তৈরি অত্যন্ত শক্তিশালী এপিআই গেটওয়ে।" : "Node/Supabase optimized backend ensuring 99.9% uptime and enterprise capability."}</p>
            </div>
          </div>
        </div>

        {/* PRICE CONFIGURATOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-28 bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-blue-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-500/5 px-3 py-1 rounded-md border border-blue-500/10">
              <Zap size={12} />
              SaaS Blueprint Customizer
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "সফটওয়্যার মডিউল নির্বাচন" : "Configure Core Capabilities"}
            </h3>
            
            <p className="text-sm text-slate-400">
              {isBN 
                ? "আপনার সাস ফ্রেমে কি কি সিকিউরড আর্কিটেকচার প্রয়োজন তা বেছে নিয়ে সম্ভাব্য ডিজাইনিং রেটিং বুস্ট করুন:" 
                : "Choose dynamic layout modules below to analyze work complexity and project point indicators on the fly."}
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
                        ? "bg-blue-500/5 border-blue-500/30 text-white" 
                        : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                        isSelected ? "bg-blue-500 border-blue-500 text-black" : "border-slate-600"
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
                onClick={() => setIsSecureSSL(!isSecureSSL)}
                className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  isSecureSSL 
                    ? "bg-primary-orange/5 border-primary-orange/30 text-white" 
                    : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                    isSecureSSL ? "bg-primary-orange border-primary-orange text-black" : "border-slate-600"
                  }`}>
                    {isSecureSSL && <Check size={14} className="stroke-[3]" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-semibold">{isBN ? "কমপ্লায়েন্স অডিট এবং এডভান্স ডেটা প্রোটেকশন?" : "Advanced Compliance & Data Shield?"}</span>
                    <span className="text-[10px] text-slate-500">{isBN ? "এসএসএল এনক্রিপশন এবং কাস্টম ডাটা প্রটেক্টিভ সিলস" : "Incorporates secured SSL setup & custom strict data safety guidelines"}</span>
                  </div>
                </div>
                <span className="text-xs opacity-60 font-mono">+1d</span>
              </button>
            </div>
          </div>

          {/* Blueprint estimates panel right */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between bg-black/40 border border-white/5 p-8 rounded-2xl relative">
            <div className="space-y-6">
              <h4 className="text-md font-bold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-4">
                {isBN ? "সাস প্রজেক্ট মিটার" : "SaaS Architecture Meter"}
              </h4>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{isBN ? "ডিজাইনিং এবং স্ট্রাকচারিং পয়েন্ট:" : "Design Work Weight:"}</span>
                    <span className="font-mono text-white font-bold">{Math.round(totalPoints)} pts</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-blue-400 to-cyan-500" 
                      animate={{ width: `${Math.min(100, (totalPoints / 300) * 100)}%` }} 
                      transition={{ type: "spring", stiffness: 80 }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 border-y border-white/5">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-blue-400" />
                    <span className="text-xs text-slate-400">{isBN ? "সম্ভাব্য ডেলিভারি স্পিড:" : "Est. Delivery Speed:"}</span>
                  </div>
                  <span className="text-lg font-black font-mono text-white">~ {computedTime} {isBN ? "দিন" : "Days"}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  {isBN ? "টেকনিক্যাল হাইলাইটস:" : "Engineering Highlights:"}
                </span>
                <div className="text-xs space-y-2 text-slate-400 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-blue-400 shrink-0" />
                    <span>PostgreSQL database with extreme indexing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-blue-400 shrink-0" />
                    <span>Scalable server-less infrastructure capability</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => setShowInquiryForm(true)}
                className="w-full py-4 px-6 rounded-xl bg-blue-500 hover:bg-blue-600 font-bold text-sm text-black hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isBN ? "ফ্রি আর্কিটেকচার কনসালটেশন নিন" : "Request SaaS Architecture Call"}
                <Sparkles size={16} className="animate-spin-slow text-black group-hover:text-white" />
              </button>
              <span className="text-[10px] text-center block text-slate-500 mt-2">
                {isBN ? "আমাদের সিনিয়র সফটওয়্যার আর্কিটেক্ট ২৪ ঘণ্টার মধ্যে সলভ করবেন" : "We'll coordinate with mockup details within 24 hours"}
              </span>
            </div>
          </div>
        </div>

        {/* Modal form layout */}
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
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-505/5 blur-3xl pointer-events-none" />
                
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "সাস প্রজেক্ট কনসালটেশন" : "SaaS Solution Application"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার কন্টাক্ট ইনফরমেশন এবং সফটওয়্যার প্রোডাক্টের লক্ষ্যসমূহ এখানে দিন। আমাদের সিনিয়র ডেভেলপার সেশন সাজাবেন।" 
                    : "Describe your workspace target below. Our tech leads will respond with complete structural proposals."}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "অনুরোধ সাকসেসফুল!" : "Request Succeeded!"}</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        {isBN ? "ধন্যবাদ! আমাদের টেকনিক্যাল ডিরেক্টর শীঘ্রই আপনার সাথে ফিরে আসবেন।" : "Thank you. Our executive developer has been queued to compile modular maps."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "সফটওয়্যার বা আইডিয়ার নাম:" : "Software / Idea Title:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: ফোকাস পস সলিউশন" : "e.g., Focus POS System"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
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
                        placeholder={isBN ? "যেমন: +880 15..." : "e.g., +880 15..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "ফিচারস বা স্পেশাল ব্যাকএন্ড রিকোয়ারমেন্টস:" : "Core Functions & Backend Needs:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমাদের কাস্টম ডাটাবেজ মডিউল ও পেমেন্ট ওয়েবহুক দরকার..." : "e.g., Need customized users roles with dynamic panels & analytics integrations..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-xs font-bold text-black hover:text-white transition-all text-center shadow-lg"
                      >
                        {isBN ? "প্রস্তাব সাবমিট" : "Submit Scope Definition"}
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
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#444] block">💡 DEVELOPMENT COMMITMENT</span>
          <p className="text-md sm:text-lg text-gradient-orange font-bold font-display italic">
            {isBN 
              ? "“সরাসরি পরিমাপযোগ্য ও হাই-সিকিউরড কোডিং স্ট্যান্ডার্ডস মেনে তৈরি সাস প্রোডাক্ট মানেই ইনভেস্টরদের কাছে নির্ভরযোগ্য সাকসেস ইঞ্জিন।”" 
              : "“A secure, highly structured SaaS code layout represents unmatched trust with downstream investors and scales seamlessly with user increments.”"}
          </p>
        </div>

      </div>
    </div>
  );
};
