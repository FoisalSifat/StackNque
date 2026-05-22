import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Phone, 
  Check, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Flame, 
  Zap, 
  Compass, 
  Code,
  ShieldAlert,
  Send,
  MessageSquare
} from "lucide-react";
import { useTranslation } from "../context/LanguageContext";

const projectTypes = [
  { id: "mobile-app", labelEN: "Mobile App", labelBN: "মোবাইল অ্যাপ" },
  { id: "ecommerce", labelEN: "E-commerce", labelBN: "ই-কমার্স" },
  { id: "company", labelEN: "Company Website", labelBN: "কোম্পানি ওয়েবসাইট" },
  { id: "portfolio", labelEN: "Portfolio", labelBN: "পোর্টফোলিও" },
  { id: "restaurant", labelEN: "Restaurant", labelBN: "রেস্টুরেন্ট" },
  { id: "realestate", labelEN: "Real Estate", labelBN: "রিয়েল এস্টেট" },
  { id: "saas", labelEN: "SaaS", labelBN: "স্যাস (SaaS)" },
  { id: "personal", labelEN: "Personal Brand", labelBN: "পার্সোনাল ব্র্যান্ড" },
  { id: "news", labelEN: "News Portal", labelBN: "নিউজ পোর্টাল" },
  { id: "lms", labelEN: "LMS Solution", labelBN: "এলএমএস (শিক্ষা পোর্টাল)" },
  { id: "booking", labelEN: "Booking Website", labelBN: "বুকিং ওয়েবসাইট" },
  { id: "dashboard", labelEN: "Dashboard/Admin Panel", labelBN: "ড্যাশবোর্ড / অ্যাডমিন" },
  { id: "fashion", labelEN: "Fashion Brand", labelBN: "ফ্যাশন ব্র্যান্ড" },
  { id: "agency", labelEN: "Agency Website", labelBN: "এজেন্সি ওয়েবসাইট" },
  { id: "landing", labelEN: "Landing Page", labelBN: "ল্যান্ডিং পেজ" },
  { id: "blog", labelEN: "Blog Website", labelBN: "ভ্লগ ওয়েবসাইট" },
  { id: "cms", labelEN: "CMS Website", labelBN: "সিএমএস ওয়েবসাইট" }
];

const packageTiers = [
  { 
    id: "basic", 
    nameEN: "Basic Website", 
    nameBN: "বেসিক ওয়েবসাইট", 
    descEN: "Clean essential startup presence", 
    descBN: "জরুরি ফিচারসহ আকর্ষণীয় স্টার্টার সাইট" 
  },
  { 
    id: "standard", 
    nameEN: "Standard Website", 
    nameBN: "স্ট্যান্ডার্ড ওয়েবসাইট", 
    descEN: "High-speed interactive dynamic pages", 
    descBN: "ফাস্ট ও ডাইনামিক ইন্টারঅ্যাক্টিভ সাইট" 
  },
  { 
    id: "premium", 
    nameEN: "Premium Fully Customised Website", 
    nameBN: "প্রিমিয়াম কাস্টমাইজড ওয়েবসাইট", 
    descEN: "Bespoke database-backed platform", 
    descBN: "সম্পূর্ণ নিজস্ব চাহিদা অনুযায়ী কাস্টম পোর্টাল" 
  }
];

const steps = [
  {
    icon: Compass,
    iconColor: "text-primary-orange",
    bgColor: "bg-primary-orange/5",
    titleEN: "Phase 1: Discovery & Strategy",
    titleBN: "১ম ধাপ: অডিট ও স্কোপিং স্ট্র্যাটেজি",
    descEN: "We dissect your business goals, target audience, and feature priorities to outline a streamlined architecture. A crystal-clear blueprint ready in under 24 hours.",
    descBN: "আপনার ব্যবসার লক্ষ্য ও প্রয়োজনীয় ফিচার পুঙ্খানুপুঙ্খভাবে বিশ্লেষণ করে আমরা একটি মসৃণ ও আধুনিক রোডম্যাপ তৈরি করি। যা ২৪ ঘণ্টার মধ্যেই আপনার জন্য রেডি হয়।"
  },
  {
    icon: Layers,
    iconColor: "text-cyan-400",
    bgColor: "bg-cyan-500/5",
    titleEN: "Phase 2: Custom Digital Identity",
    titleBN: "২য় ধাপ: সিগনেচার ভিজ্যুয়াল লেআউট",
    descEN: "No repetitive template slop. We design highly immersive interface styles constructed with clean display typography, generous negative space, and premium glassmorphism accents.",
    descBN: "কোনো গতানুগতিক রেডিমেড টেমপ্লেট নয়। ব্র্যান্ডের গুরুত্ব বাড়াতে আমরা আকর্ষণীয় টাইপোগ্রাফি, সুপরিম স্পেসিং এবং মেকানিকাল লাক্সারি ইন্টারফেস ডিজাইন করি।"
  },
  {
    icon: Code,
    iconColor: "text-pink-400",
    bgColor: "bg-pink-500/5",
    titleEN: "Phase 3: Pixel-Perfect Code",
    titleBN: "৩য় ধাপ: ফাস্ট মেকানিজম অ্যান্ড কোড",
    descEN: "We engineer dynamic multi-view environments on premium frontend tech stack (React.js, Tailwind CSS, and Framer Motion) paired with high latency server integration for immediate response.",
    descBN: "আধুনিক প্রযুক্তির সমন্বয়ে আমরা একটি ফাস্ট, ইন্টারঅ্যাক্টিভ ও লাইটওয়েট কোডবেস ডেভেলপ করি যেন প্রতিটি সাবমিশন ও রেন্ডারিং বিদ্যুৎ গতিতে সম্পন্ন হয়।"
  },
  {
    icon: Flame,
    iconColor: "text-emerald-400",
    bgColor: "bg-emerald-500/5",
    titleEN: "Phase 4: Optimization & Launch",
    titleBN: "৪র্থ ধাপ: টেস্টিং ও এলিট হ্যান্ডওভার",
    descEN: "Comprehensive multi-device layout assurance, responsive viewport checks, and fast performance scaling. Your platform is deployed with perfect SEO and edge performance routing.",
    descBN: "সকল মোবাইল ও ডেস্কটপ ভিউপয়েন্ট সঠিকভাবে ভেরিফাই, স্পিড অপ্টিমাইজেশন এবং মেটিকিউলাস বাগ ফিক্সিং শেষ করার পর প্রজেক্ট চমৎকারভাবে হোস্ট ও বুঝিয়ে দেওয়া হয়।"
  }
];

export const QuotePage = () => {
  const { lang } = useTranslation();
  const isBN = lang === "BN";
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "ecommerce",
    servicePackage: "standard",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Dedicated Quote Form Saved:", formData);
    setSubmitted(true);
    // Reset or keep submitted view
  };

  return (
    <div className="bg-[#050609] min-h-screen text-slate-100 relative overflow-hidden pt-28 pb-20">
      {/* Background Decorative Ambient light */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary-orange/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Breadcrumb / Meta info */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-orange/10 border border-primary-orange/20 text-xs font-mono tracking-wider font-bold text-primary-orange uppercase"
          >
            <Sparkles size={12} />
            {isBN ? "কাস্টম প্রজেক্ট কনফিগারেশন" : "Bespoke System Configurator"}
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white tracking-tight leading-tight"
          >
            {isBN ? (
              <>আসুন আজই আপনার <br/><span className="text-gradient-orange">স্বপ্নের প্ল্যাটফর্ম</span> গড়ি</>
            ) : (
              <>Let's Assemble Your Unique <br/><span className="text-gradient-orange">Web Architecture</span></>
            )}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
          >
            {isBN 
              ? "কোনো গতানুগতিক বা কপি-পেস্ট ডিজাইন নয়। আপনার অফলাইন সুনামকে প্রফেশনালি বুস্ট করতে এবং প্রথম ভিউতেই ক্লায়েন্ট কনভার্সন বাড়াতে আমরা কাজ করছি।"
              : "Discard standard rigid frames. Configure your essential specifications, choose your core classifications, and map your digital assets with our specialists."}
          </motion.p>
        </div>

        {/* Outer Split Wrapper: Left side is HOW WE WORK, Right side is THE FORM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: Flow of "How We Work / আমরা যেভাবে কাজ করি" */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="border border-white/5 bg-[#0a0b10] rounded-[32px] p-8 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-orange/5 blur-[40px] pointer-events-none rounded-full" />
              
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-xl font-display font-bold text-white">
                  {isBN ? "আমরা যেভাবে কাজ করি" : "Our Engineering Process"}
                </h3>
                <p className="text-xs text-slate-500 font-mono tracking-wider uppercase mt-1">
                  {isBN ? "ডিজিটাল প্রতিষ্ঠার ৪টি নিখুঁত ধাপ" : "4 steps to elite custom deployment"}
                </p>
              </div>

              {/* Steps render */}
              <div className="space-y-6">
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="flex gap-4 items-start group">
                      <div className={`w-10 h-10 rounded-xl ${step.bgColor} flex items-center justify-center ${step.iconColor} shrink-0 mt-1 border border-white/5 group-hover:scale-105 transition-transform`}>
                        <Icon size={18} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-white text-sm font-bold font-mono">
                          {isBN ? step.titleBN : step.titleEN}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {isBN ? step.descBN : step.descEN}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Micro client indicator */}
            <div className="bg-gradient-to-r from-red-600/10 via-primary-orange/5 to-transparent border border-white/5 rounded-2xl p-5 flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary-orange/10 flex items-center justify-center text-primary-orange shrink-0 mt-0.5">
                <ShieldAlert size={16} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-white">
                  {isBN ? "১০০% কাস্টম-টেইলর্ড গ্যারান্টি" : "Our Immutable Quality Clause"}
                </p>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  {isBN 
                    ? "আমরা কোনো ওয়ার্ডপ্রেস থিম বা প্রি-মেড টেমপ্লেট দিয়ে কাজ করি না। ব্র্যান্ডের স্বকীয়তা ও লাইট স্পিড বজায় রাখতে সম্পূর্ণ কোডিং আমাদের ভিত্তি।" 
                    : "Zero usage of rigid visual templates or visual site-builders. Handcrafted raw animations and server integrations that load without delay."}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Embedded Detailed Form */}
          <div className="lg:col-span-7">
            <div className="border border-white/5 bg-[#0a0b10] rounded-[32px] p-6 sm:p-8 md:p-10 relative">
              {/* Upper Glow indicator */}
              <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-primary-orange/30 to-transparent" />
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center space-y-6 py-16"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary-orange to-red-500 flex items-center justify-center shadow-lg shadow-primary-orange/20 animate-pulse">
                      <Send className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-bold text-white mb-2">
                        {isBN ? "কোটেশন সাবমিট কমপ্লিট!" : "Blueprint Pipeline Initialized!"}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed max-w-md mx-auto">
                        {isBN 
                          ? "আপনার তথ্য আমাদের ডেভেলপমেন্ট টিমের কাছে পৌঁছেছে। আপনার নির্দিষ্ট করা চ্যানেলে (ফোনে অথবা সরাসরি টেক্সটে) ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।" 
                          : "Your product parameters have reached our head engineers. We will analyze the requirements and contact you with full mockups within 24 hours."}
                      </p>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          projectType: "ecommerce",
                          servicePackage: "standard",
                          message: ""
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl border border-white/10 text-xs text-slate-300 hover:text-white transition-colors"
                    >
                      {isBN ? "অন্য আরেকটি প্রজেক্ট চেক করুন" : "Configure Another Project"}
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="space-y-1">
                      <h3 className="text-lg md:text-xl font-display font-bold text-white">
                        {isBN ? "প্রজেক্ট প্যারামিটার কনফিগার করুন" : "Configure Parameters"}
                      </h3>
                      <p className="text-slate-500 text-xs font-mono">
                        {isBN ? "অনুগ্রহ করে নিচের ফর্মটি যথাযথভাবে পূরণ করুন" : "Select desired credentials and target system packages"}
                      </p>
                    </div>

                    <div className="space-y-5">
                      {/* Form Row 1: Credentials */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500 font-bold block">
                          {isBN ? "১. যোগাযোগ ডিটেইলস" : "01. Personal Identity"}
                        </span>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {/* Name Input */}
                          <div className="relative group">
                            <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-orange transition-colors" />
                            <input 
                              type="text" 
                              placeholder={isBN ? "আপনার নাম" : "Your Name"}
                              className="w-full bg-[#050609] border border-white/5 rounded-xl py-3.5 pl-10 pr-4 text-white text-xs outline-none focus:border-primary-orange/40 focus:bg-black/40 transition-all placeholder:text-slate-600"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                          </div>

                          {/* Email Input */}
                          <div className="relative group">
                            <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-orange transition-colors" />
                            <input 
                              type="email" 
                              placeholder={isBN ? "আপনার ইমেইল" : "Your Email"}
                              className="w-full bg-[#050609] border border-white/5 rounded-xl py-3.5 pl-10 pr-4 text-white text-xs outline-none focus:border-primary-orange/40 focus:bg-black/40 transition-all placeholder:text-slate-600"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                          </div>

                          {/* Phone Input */}
                          <div className="relative group">
                            <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-orange transition-colors" />
                            <input 
                              type="tel" 
                              placeholder={isBN ? "আপনার ফোন নম্বর" : "Your Phone"}
                              className="w-full bg-[#050609] border border-white/5 rounded-xl py-3.5 pl-10 pr-4 text-white text-xs outline-none focus:border-primary-orange/40 focus:bg-black/40 transition-all placeholder:text-slate-600"
                              required
                              value={formData.phone}
                              onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Form Row 2: Selected Project Type */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500 font-bold block">
                            {isBN ? "২. প্রজেক্টের টাইপ নির্বাচন করুন" : "02. Select System Frame Classification"}
                          </span>
                          <span className="text-[9px] font-mono text-primary-orange">
                            {isBN ? "* যেকোনো ১টি" : "* Interactive Selector"}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/5">
                          {projectTypes.map(type => (
                            <button
                              key={type.id}
                              type="button"
                              onClick={() => setFormData({...formData, projectType: type.id})}
                              className={`py-3 px-4 rounded-xl border text-[11px] font-mono transition-all flex items-center justify-between gap-1.5 cursor-pointer text-left ${
                                formData.projectType === type.id 
                                ? 'bg-primary-orange/15 border-primary-orange text-white shadow-[0_0_15px_rgba(255,98,49,0.1)]' 
                                : 'bg-[#050609] border-white/5 text-slate-400 hover:border-white/10 hover:text-slate-200'
                              }`}
                            >
                              <span className="truncate">{isBN ? type.labelBN : type.labelEN}</span>
                              {formData.projectType === type.id && (
                                <span className="w-3.5 h-3.5 rounded-full bg-primary-orange flex items-center justify-center shrink-0">
                                  <Check size={9} className="text-white" />
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Form Row 3: Service Package Tiers */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500 font-bold block">
                          {isBN ? "৩. টার্গেট ডেভেলপমেন্ট টিয়ার" : "03. Target Engineering Tier Layer"}
                        </span>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {packageTiers.map(tier => (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setFormData({...formData, servicePackage: tier.id})}
                              className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between space-y-2 cursor-pointer ${
                                formData.servicePackage === tier.id 
                                ? 'bg-gradient-to-b from-primary-orange/20 to-transparent border-primary-orange text-white shadow-md' 
                                : 'bg-[#050609] border-white/5 text-slate-400 hover:border-white/10'
                              }`}
                            >
                              <div className="flex items-center justify-between w-full">
                                <span className={`text-[11px] font-bold uppercase tracking-wider ${formData.servicePackage === tier.id ? 'text-primary-orange' : 'text-slate-300'}`}>
                                  {isBN ? tier.nameBN : tier.nameEN}
                                </span>
                                {formData.servicePackage === tier.id && (
                                  <span className="w-4 h-4 rounded-full bg-primary-orange flex items-center justify-center shrink-0">
                                    <Check size={9} className="text-white" />
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-500 leading-relaxed font-normal">
                                {isBN ? tier.descBN : tier.descEN}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Form Row 4: Custom Details/Message */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-1">
                          {isBN ? "৪. অতিরিক্ত রিকোয়ারমেন্টস (যদি থাকে)" : "04. Special Integration and Project Intent"}
                        </label>
                        <div className="relative group">
                          <MessageSquare size={14} className="absolute left-3.5 top-4 text-slate-500 group-focus-within:text-primary-orange transition-colors" />
                          <textarea 
                            placeholder={isBN ? "আপনার মূল ফিচার চাহিদা, রেফারেন্স ওয়েবসাইট বা কোনো কাস্টম ইন্টিগ্রেশনের তথ্য সংক্ষেপে লিখুন..." : "Describe page structures, API integrations, specific payment requirements or reference designs..."}
                            rows={4}
                            className="w-full bg-[#050609] border border-white/5 rounded-xl py-3.5 pl-10 pr-4 text-white text-xs outline-none focus:border-primary-orange/40 focus:bg-black/40 transition-all placeholder:text-slate-600 resize-none"
                            value={formData.message}
                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                          />
                        </div>
                      </div>

                      {/* Submit Trigger */}
                      <motion.button 
                         type="submit" 
                         whileHover={{ scale: 1.01 }}
                         whileTap={{ scale: 0.99 }}
                         className="w-full bg-gradient-orange text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-lg shadow-primary-orange/20 hover:shadow-primary-orange/30 transition-shadow outline-none font-mono tracking-wider uppercase cursor-pointer"
                      >
                         {isBN ? "প্রজেক্ট কোটেশন সাবমিট করুন" : "Initialize Quote Routing"} 
                         <ArrowRight size={14} />
                      </motion.button>
                      
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
