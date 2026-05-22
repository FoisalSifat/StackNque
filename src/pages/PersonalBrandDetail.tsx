import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Zap,
  Briefcase,
  Share2,
  Mail,
  Calendar,
  Instagram,
  ThumbsUp,
  Layout
} from "lucide-react";
import { Link } from "react-router-dom";

export const PersonalBrandDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // State configurations values
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "bio", "portfolio", "socials", "newsletter"
  ]);
  const [includeCalendly, setIncludeCalendly] = useState<boolean>(true);
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const featuresList = [
    { id: "bio", labelEN: "Elegant Typography Story/Biography Module", labelBN: "নান্দনিক টাইপোগ্রাফিক জীবনবৃত্তান্ত ও পরিচিতি", timeDays: 2 },
    { id: "portfolio", labelEN: "Curated Selected Works & Experience Timeline", labelBN: "নির্বাচিত কাজের তালিকা ও এক্সপেরিয়েন্স টাইমলাইন", timeDays: 3 },
    { id: "socials", labelEN: "Dynamic Social Media & Public Outlets Feed", labelBN: "সোশ্যাল মিডিয়া ও কন্টেন্ট সোর্সগুলোর ডাইনামিক ফিড", timeDays: 1 },
    { id: "newsletter", labelEN: "Newsletter Signup Form to Build Audience List", labelBN: "মেম্বার এবং নিউজলেটার সাবস্ক্রিপশন ইনটেক ফর্ম", timeDays: 2 },
    { id: "blog", labelEN: "Thoughtful Editorial Blog/Articles Platform", labelBN: "ব্যক্তিগত মতামত ও চিন্তাশীল ব্লগ/আর্টিকেল মডিউল", timeDays: 3 },
  ];

  const toggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  const computedTime = 4 + (includeCalendly ? 1 : 0) + selectedFeatures.reduce((acc, curr) => {
    const item = featuresList.find(f => f.id === curr);
    return acc + (item ? item.timeDays : 0);
  }, 0);

  const totalPoints = 80 + (includeCalendly ? 15 : 0) + selectedFeatures.length * 15;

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
      
      {/* Background Ambience Animations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-amber-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-pink-500/[0.03] blur-[160px] rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-[500px] h-[500px] bg-red-500/[0.02] blur-[150px] rounded-full" />
      </div>

      {/* Navigation breadcrumb */}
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

      {/* Main Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-32">
        
        {/* HERO CONFIG HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Award size={14} className="animate-pulse" />
                {isBN ? "🎙️ অথরিটি বিল্ডিং এবং ইনফ্লুয়েন্স" : "🎙️ AUTHORITY AND AUDIENCE HUB"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "পার্সোনাল ব্র্যান্ড ওয়েবসাইট" : "Personal Brand Space"} <br />
                <span className="text-gradient-orange">{isBN ? "ডেভেলপমেন্ট সলিউশন" : "Development"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "সোশ্যাল মিডিয়ার অ্যালগরিদম কখন পরিবর্তন হবে কেউ জানে না। কিন্তু আপনার নিজস্ব ব্র্যান্ড ওয়েবসাইট হলো আপনার চিরস্থায়ী ডিজিটাল ঠিকানা। আমরা এমন সাইট আর্কিটেক্ট করি যা আপনার ব্যক্তি-ব্র্যান্ডকে অথরিটি হিসেবে প্রতিষ্ঠিত করে এবং গ্রাহকদের মন জয় করে।" 
                  : "Social algorithms are volatile, but your personal brand website is your permanent digital home. We craft polished layouts that establish and cement your authority."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Authority</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ব্যক্তি পরিচিতি" : "Brand Identity"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-pink-400">Audience</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "নিউজলেটার লিস্ট" : "Newsletters list"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">1-on-1</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সহজ বুকিং কনসাল্ট" : "Direct Consultant"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Graphical Mockup Visual Brand Card representation */}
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
                  <Award size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Authority Arena Live
                </span>
              </div>

              {/* Bio Grid interactive display */}
              <div className="space-y-4 my-6 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4 space-y-3">
                  <div className="text-[11px] font-mono tracking-wider text-amber-500 uppercase">{isBN ? "ব্র্যান্ডিং মেথডোলজি" : "Personal Space Essence"}</div>
                  <div className="text-md font-bold text-white leading-snug">
                    {isBN ? "“চমৎকার টাইপোগ্রাফি ও ইন্টারেক্টিভ কন্টেন্ট মানেই তাৎক্ষণিক ট্রাস্ট।”" : "“Pristine layout pairings effortlessly separate experts from general creators.”"}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Instagram size={12} className="text-amber-400" />
                    <span>Selected Works Timeline</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">
                    <Share2 size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-white">{isBN ? "মাল্টি-চ্যানেল কানেক্টিভিটি" : "Omni Channel Grid"}</div>
                    <div className="text-slate-400 text-[10px] leading-tight">{isBN ? "একটি একক লিংকে ফেসবুক, ইউটিউব ও কন্টেন্ট সোর্স ইন্টিগ্রেশন" : "Sync Instagram or selected medium platforms easily"}</div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <Briefcase size={12} className="text-slate-400" />
                  <span>Work timeline layout</span>
                </div>
                <span>Premium Layout Brand</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BRUTALIST BULLETS REASONING */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-6">
                <Layout size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "চমৎকার ডিজাইন ও টাইপোগ্রাফি" : "Pristine Type Pairings"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আমরা ইন্টের মতো মার্জিত টাইপোগ্রাফি এবং প্রচুর নেগেটিভ স্পেস ব্যবহার করে আপনার প্রোফাইল সাজাই যা ব্যক্তিত্ব ফুটিয়ে তোলে।"
                  : "Utilize beautiful display fonts combined with spacious margins. Make your expertise feels authentic and highly focused."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // TRUST FIRST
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
                <Mail size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "নিউজলেটার ও অডিয়েন্স লিড" : "Audience Growth Engine"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "সোশ্যাল অ্যালগরিদমের ভয় এড়িয়ে সরাসরি ইমেইল বা নিউজলেটারে সাবস্ক্রাইব করে বিশ্বস্ত গ্রাহক তালিকা তৈরির ব্যবস্থা।"
                  : "Capture user interests through simple newsletter triggers. Store leads cleanly to maintain direct outreach capability."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // DIRECT EMAIL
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
                <Calendar size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ক্যালেন্ডলি বা বুকিং সিস্টেম" : "Automated Consultation"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "গ্রাহক বা স্পন্সররা যাতে সরাসরি আপনার সাথে মিটিংসের সময় নির্বাচন করে ১-অন-১ সেশন বুক করতে পারে ঝামেলাহীন মডিউল।"
                  : "Connect Calendly or personalized scheduling tools, enabling sponsors and clients to book custom slots on your screen."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // AUTOMATED FLOW
            </span>
          </motion.div>
        </div>

        {/* COMPONENT ANATOMY LAYOUT */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "পার্সোনাল ব্র্যান্ড উপাদানসমূহ" : "PERSONAL SPACE ANATOMY GRID"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "আপনার সাইটে যা যা থাকছে" : "Designed for Thought Leaders"}</h3>
            <p className="text-sm text-slate-400 mt-3">{isBN ? "আপনার ব্যক্তিত্ব ও দক্ষতা তুলে ধরতে আমরা নিম্নলিখিত ফিচারগুলো সাজাই" : "Every segment, biography card, and video embed is crafted to grow influence"}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MODULE 01</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "টাইপোগ্রাফিক জীবন পরিচিতি" : "Elegant Story Biography"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "মার্জিত ফন্টস এবং লেআউট দিয়ে আপনার কাজ, লক্ষ্য এবং চিন্তা তুলে ধরার স্টাইলিশ সেকশন।" : "Clear spacing and fine typography layout presenting your corporate journey."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MODULE 02</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "নির্বাচিত প্রজেক্টস শো" : "Selected Works Timeline"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার জীবনের সেরা কাজগুলো, সাফল্য এবং এওয়ার্ড সম্বলিত আকর্ষণীয় ভিজ্যুয়াল টাইমলাইন।" : "Pristine grid displaying client success metrics, case studies, and corporate contributions."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MODULE 03</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "নিউজলেটার সাইনআপ" : "Direct Newsletter Intakes"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার চিন্তাভাবনা শেয়ার করার সহজ ফর্ম এবং ইউজার তালিকা জমানোর ডাটাবেস।" : "Convert casual website visitors into permanent email list subscribers easily."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MODULE 04</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "১-অন-১ কনসালটেশন" : "Calendly Consult Integration"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "ক্যালেন্ডলি বা কাস্টম শিডিউলার যার সাহায্যে সরাসরি পেড বা ফ্রি কনসালটেশন মিটিং।" : "Directly incorporate schedule API blocks, letting sponsors book hours easily."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MODULE 05</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "চিন্তাশীল সম্পাদকীয় ব্লগ" : "Thoughtful Editorial Blog"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "আপনার অভিজ্ঞতা ব্লগ আকারে পেশ করার জন্য সহজ এবং মার্জিত টেক্সট রিডার প্যানেল।" : "Publish regular thought-leadership articles behind structured reader screens."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px] hover:border-amber-500/30 transition-all duration-300">
              <span className="font-mono text-xs font-bold text-amber-400 select-none">MODULE 06</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "সোশ্যাল মিডিয়া মিউজিয়াম" : "Live Integrated Social Feed"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "লিংকডইন বা টুইটার আর্টিকেলের ও ভিডিও গ্রিডের কাস্টম ইন্টিগ্রেশন লেআউট।" : "Consolidates all your outgoing channels - LinkedIn, YouTube, and X handles in touch."}</p>
            </div>
          </div>
        </div>

        {/* PRICING CUSTOMIZER CALCULATOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-28 bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-amber-501/5 blur-3xl pointer-events-none" />
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider bg-amber-500/5 px-3 py-1 rounded-md border border-amber-500/10">
              <Zap size={12} />
              Brand Customizer
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "প্রোফাইল মডিউল বাছাই করুন" : "Configure Custom Outlets"}
            </h3>
            
            <p className="text-sm text-slate-400">
              {isBN 
                ? "আপনার ব্যক্তিগত ব্রান্ডিংয়ের লক্ষ্য অনুযায়ী কাস্টম মডিউলগুলো সিলেক্ট বা ডিসিলেক্ট করে ডেলিভারি মিটার টুইক করুন:" 
                : "Select brand elements below to observe how estimated design point metrics adjust."}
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
                onClick={() => setIncludeCalendly(!includeCalendly)}
                className={`w-full text-left flex items-center justify-between p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                  includeCalendly 
                    ? "bg-primary-orange/5 border-primary-orange/30 text-white" 
                    : "bg-white/5 border-white/5 text-slate-400 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all duration-300 ${
                    includeCalendly ? "bg-primary-orange border-primary-orange text-black" : "border-slate-600"
                  }`}>
                    {includeCalendly && <Check size={14} className="stroke-[3]" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-semibold">{isBN ? "লাইভ ১-অন-১ অ্যাপয়েন্টমেন্ট বুকিং (Calendly)?" : "Include Live 1-on-1 Calendly Booking API?"}</span>
                    <span className="text-[10px] text-slate-500">{isBN ? "গ্রাহক বা কল ট্র্যাকিং বুকিং সহজ করতে জ্যাপিয়ার ও ক্যালেন্ডলি ইন্টিগ্রেশন" : "Embed Calendly scheduler widget directly inside personal story pages"}</span>
                  </div>
                </div>
                <span className="text-xs opacity-60 font-mono">+1d</span>
              </button>
            </div>
          </div>

          {/* Blueprint estimates panel column right */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between bg-black/40 border border-white/5 p-8 rounded-2xl relative">
            <div className="space-y-6">
              <h4 className="text-md font-bold uppercase tracking-wider text-slate-300 border-b border-white/5 pb-4">
                {isBN ? "আর্কিটেকচার মিটার" : "Brand Profile Blueprint"}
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
                    <span className="text-xs text-slate-400">{isBN ? "সম্ভাব্য ডেলিভারি স্পিড:" : "Est. Delivery Speed:"}</span>
                  </div>
                  <span className="text-lg font-black font-mono text-white">~ {computedTime} {isBN ? "দিন" : "Days"}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  {isBN ? "ডিজাইন বুস্ট হাইলাইটস:" : "Visual Highlights:"}
                </span>
                <div className="text-xs space-y-2 text-slate-400 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-amber-400 shrink-0" />
                    <span>Extreme responsive optimized text alignment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-amber-400 shrink-0" />
                    <span>CSS light-weight custom SVG timelines</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => setShowInquiryForm(true)}
                className="w-full py-4 px-6 rounded-xl bg-amber-500 hover:bg-amber-600 font-bold text-sm text-black hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isBN ? "ব্যক্তিগত ব্র্যান্ড লেআউট বুক করুন" : "Consult with Brand Experts"}
                <Sparkles size={16} className="animate-spin-slow text-black group-hover:text-white" />
              </button>
              <span className="text-[10px] text-center block text-slate-500 mt-2">
                {isBN ? "আমাদের সিনিয়র ব্র্যান্ডিং ডিজাইনার ২৪ ঘণ্টার মধ্যে যোগাযোগ করবেন" : "We'll design dynamic layout mockups within 24 hours"}
              </span>
            </div>
          </div>
        </div>

        {/* Form popup dialog modal */}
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
                  {isBN ? "ব্র্যান্ড স্পেস আলোচনা" : "Personal Brand Call Application"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার দক্ষতা ও ব্র্যান্ডিংয়ের প্রধান গোল নিয়ে তথ্য প্রদান করুন। আমাদের টিম কাস্টম লেআউট ডেমো নিয়ে আলোচনা করবে।" 
                    : "Share your target goals and selected channels below. Our core developers will align shortly."}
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
                        {isBN ? "ধন্যবাদ! আমাদের টিম আপনার ডেমো নিয়ে ৪ ঘণ্টার মধ্যে মেসেজ করবে।" : "Thank you. We have recorded your parameters. Our brand lead will align shortly."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার নাম:" : "Your Name / Title:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: ডাঃ ফারহান আহমেদ" : "e.g., Dr. Farhan Ahmed"}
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
                        placeholder={isBN ? "যেমন: +880 17..." : "e.g., +880 17..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার সোশ্যাল চ্যানেলস এবং কাস্টম লক্ষ্যসমূহ:" : "Your Target Audience & Channels:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমি প্রধানত ইউটিউবে কন্টেন্ট বানাই, আমার ইমেইল মেম্বারশিপ ইন্টিগ্রেশন দরকার..." : "e.g., I publish software videos on YouTube. Need integrated newsletter and calendars..."}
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
                        {isBN ? "প্রস্তাব সাবমিট" : "Submit Consultation Request"}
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
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#444] block">💡 AUTHENTIC IMPACT</span>
          <p className="text-md sm:text-lg text-gradient-orange font-bold font-display italic">
            {isBN 
              ? "“একটি মার্জিত ও ইন্টারেক্টিভ পার্সোনাল ব্র্যান্ডিং ওয়েবসাইট আপনার দক্ষতা ও পরিচিতিকে শতগুণ সফল ট্রাস্টে কনভার্ট করে।”" 
              : "“A polished personal brand container amplifies your professional voice, transforming passive readers into active partners.”"}
          </p>
        </div>

      </div>
    </div>
  );
};
