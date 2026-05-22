import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  GraduationCap, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Video,
  Award,
  BookOpen,
  Users,
  ShieldAlert,
  Download
} from "lucide-react";
import { Link } from "react-router-dom";

export const LMSDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // Certificate builder states
  const [studentName, setStudentName] = useState<string>("Hasan Sifat");
  const [courseTitle, setCourseTitle] = useState<string>("Full-Stack Digital Engineering Masterclass");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-pink-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-purple-500/[0.03] blur-[160px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold text-pink-400 uppercase tracking-wider">
                <GraduationCap size={14} className="animate-pulse" />
                {isBN ? "🎓 ই-লার্নিং শিক্ষা বিপ্লব প্ল্যাটফর্ম" : "🎓 SCALABLE STRUCTURED EDUCATION"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "অ্যাডভান্সড এলএমএস" : "Structured LMS"} <br />
                <span className="text-gradient-orange">{isBN ? "শিক্ষা পোর্টাল সলিউশন" : "Portal Framework"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "শিক্ষা হোক বাধাহীন ও অত্যন্ত ইন্টারেক্টিভ। আমরা হাই-পারফরম্যান্স লার্নিং প্ল্যাটফর্ম এবং মোবাইল রেসপন্সিভ LMS তৈরি করি যা সিকিউরড ভিডিও ড্রিম (DRM Anti-Download), শিক্ষার্থীদের প্রোগ্রেস ব্যাজ এবং স্বয়ংক্রিয় পিডিএফ সার্টিফিকেট সহ কাজ করে।" 
                  : "Empower mentors and corporate structures. We construct robust Learning Management Systems featuring course schedules, automated certificate outputs, and encrypted multi-tier DRM video hosting."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">No leak</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ভিডিও পাইরেসি প্রটেক্ট" : "Anti-Rip DRM"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-pink-400">PDF</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সার্টিফিকেট মডিউল" : "Auto Certificate"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Offline</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "অ্যাক্সেস স্পিড" : "Cache Lessons"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive UI Course Certificate simulation */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[430px] rounded-[36px] bg-[#0c0d12]/70 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-pink-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-pink-500/10 blur-[60px] rounded-full group-hover:bg-pink-500/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[11px] font-mono tracking-widest text-pink-400 uppercase font-black">{isBN ? "স্বয়ংক্রিয় সার্টিফিকেট জেনারেটর" : "LIVE CERTIFICATE GENERATOR"}</span>
                  <Award size={16} className="text-pink-400 animate-bounce" />
                </div>

                {/* Real-time Custom Certificate Block */}
                <div className="bg-[#121319] border border-white/10 rounded-2xl p-6 relative flex flex-col items-center justify-center text-center space-y-3 shadow-inner">
                  <div className="border border-pink-500/20 p-1 rounded-full bg-pink-500/5">
                    <GraduationCap size={24} className="text-pink-400" />
                  </div>
                  <div className="text-[10px] font-mono tracking-widest uppercase text-slate-500 select-none">Certificate of Achievement</div>
                  
                  {/* Dynamic user input bindings */}
                  <div className="text-sm font-black font-display text-white border-b border-white/10 pb-1 px-4 tracking-tight">
                    {studentName || "Enter Student Name"}
                  </div>
                  
                  <p className="text-[9px] text-slate-400 max-w-[240px] leading-relaxed mx-auto font-sans">
                    {isBN 
                      ? `সাফল্যের সাথে কুইজ ও লেকচার সম্পন্নপূর্বক “${courseTitle}” সার্টিফিকেট অর্জন করেছেন।`
                      : `for successfully fulfilling all core components, assignments, and mock queries in the: "${courseTitle}"`}
                  </p>

                  <div className="flex justify-between items-center w-full pt-4 text-[7px] font-mono text-slate-500">
                    <span>ID: AS-LMS-2026</span>
                    <span className="text-pink-400 font-bold">Secured Lock (AES)</span>
                  </div>
                </div>

                {/* Simulated Input Field to update Certificate dynamically */}
                <div className="space-y-2 mt-2">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wide">{isBN ? "শিক্ষার্থীর নাম ড্রাফট করুন:" : "Customize Real-time Name:"}</label>
                  <input 
                    type="text" 
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full bg-[#181920] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-pink-500 transition-colors placeholder-slate-600"
                    placeholder="Enter preview name..."
                  />
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                <span>Scalable Dynamic SVG PDF layout</span>
                <span>Interactive Live Customizer</span>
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
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400 mb-6">
                <Video size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "সিকিউরড পাইরেসি-প্রুফ ভিডিও" : "DRM Anti-Rip Secure Media"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "ভিডিও পাইরেসি আটকাতে এডিএন (ADN) ও ডাইনামিক ওয়াটারমার্ক আর্কিটেকচার, যা স্ক্রিন রেকর্ড ও ভিডিও ডাউনলোড হতে রক্ষা করবে।"
                  : "Protect paid educational courses with state-of-the-art tokenized stream configurations and active login-name overlay watermarks."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // DIGITAL DEFENCE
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
                <BookOpen size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "পরিকল্পিত লেসন ও মডিউল" : "Interactive Curriculum Layout"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "সাজানো কুইজ, অফলাইন রিসোর্স পিডিএফ ফাইল এবং প্রতি বিষয়ের পর অটোমেটিক প্রোগ্রেস বার আপডেট যা ক্লাস নেওয়া সহজ করবে।"
                  : "Seamlessly segment lectures, quizzes, and project downloads inside a beautifully engineered user interface workspace."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // LEARNING COGNITION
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
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6">
                <Award size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "স্বয়ংক্রিয় প্রফেশনাল সার্টিফিকেট" : "On-Demand Certification PDF"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "কোর্সের শেষ কুইজ সফলভাবে পাড় হওয়ার সাথে সাথে নাম সংবলিত রেডি-টু-প্রিন্ট পিডিএফ অটোমেটিক মেইলে এবং ড্যাশবোর্ডে চলে যায়।"
                  : "Dynamic SVG-to-PDF output engine enabling students to safely print highly attractive accredited course degree achievements."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // VALUED REWARD
            </span>
          </motion.div>
        </div>

        {/* DETAILS SPECIFICATION BARS */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "প্ল্যাটফর্ম মডিউল কাঠামো" : "ENGINEERING SPECIFICATION ARCH"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "একটি কমপ্লিট ই-লার্নিং পোর্টাল" : "Sustained Dynamic Class Management"}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px]">
              <span className="font-mono text-xs font-bold text-pink-400 select-none">MEMBER 01</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "ইনস্টিটিউট বা শিক্ষক প্যানেল" : "Teacher Content Studio"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "শিক্ষকের নিজস্ব ক্লাস শিডিউল তৈরি, নতুন কোশ্চেন ব্যাঙ্ক সেট করা এবং ব্যাচ প্রোগ্রেস রিপোর্টিং কলাম।" : "Manage tuition profiles, upload courses, handle multiple enrollments and schedule calendar webinars easily."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px]">
              <span className="font-mono text-xs font-bold text-pink-400 select-none">MEMBER 02</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "স্টুডেন্ট প্রোগ্রেস ড্যাশবোর্ড" : "Creative Gamified Desk"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "শিক্ষার্থীর অধ্যায়ভিত্তিক প্রোগ্রেস রিং, দৈনিক পড়ার রেকর্ড এবং পয়েন্ট ও ব্যাজেস লিডারবোর্ড।" : "Gamified user elements tracking daily streaks, accumulated lesson points and profile status badges."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px]">
              <span className="font-mono text-xs font-bold text-pink-400 select-none">MEMBER 03</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "নিরাপদ পেমেন্ট ও কুপন" : "Card & Automated Subscription"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "ইন্টারন্যাশনাল মাস্টারকার্ড, ভিসা কার্ড ও কাস্টম ডিসকাউন্ট কুপন কোড প্রয়োগ করে সহজে ই-লার্নিং সেলিং চ্যানেল।" : "Direct gateways enabling dynamic card checkouts supporting promo coupons and recurring sub-structures."}</p>
            </div>
          </div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-pink-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার অ্যাকাডেমিকে বিশ্বমানের করতে চান?" : "Turn Your Knowledge into an Academy"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              {isBN 
                ? "আমাদের এডভান্সড এলএমএস প্ল্যাটফর্মের সাহায্যে আপনার অনলাইন কোর্স ও ব্যাচ বিক্রি কয়েক হাজার শিক্ষার্থীর কাছে স্কেল করুন।" 
                : "Submit requirements regarding your online courses, students volume, or batch layouts. Our tech architects will handle the details."}
            </p>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "একটি শিক্ষা পোর্টাল প্রস্তাব সেশন বুক করুন" : "Schedule LMS Architecture Call"}
              <Sparkles size={16} />
            </button>
          </div>
        </div>

        {/* Modal form layout */}
        <AnimatePresence>
          {showInquiryForm && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/85 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative w-full max-w-md bg-[#0d0e12] border border-white/10 rounded-[28px] p-8 shadow-2xl overflow-hidden"
              >
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "এলএমএস পোর্টাল আলোচনা" : "LMS Project Inquiry"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার কন্টাক্ট ইনফরমেশন এবং শিক্ষা পোর্টালের উদ্দেশ্য সংক্ষেপে এখানে লিখুন।" 
                    : "Fill out the details below. Our technical director will respond with complete roadmap templates."}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "অনুরোধ বুক করা হয়েছে!" : "Request Succeeded!"}</h4>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "নাম:" : "Representative Name:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: ফয়সাল হাসান সিফাত" : "e.g., Foisal Hasan Sifat"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors"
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
                        placeholder="+880"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আইডিয়া বা প্রয়োজনীয় মডিউল:" : "LMS Idea & Volume:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমাদের কুইজ এবং স্পেশাল ভিডিও ড্রিম ওয়াটারমার্ক ইন্টিগ্রেশন দরকার..." : "e.g., Secure video streaming academy with online credit card support..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-500 transition-colors resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button" 
                        onClick={() => setShowInquiryForm(false)}
                        className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-400 hover:text-white"
                      >
                        {isBN ? "বাতিল" : "Cancel"}
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 py-3 px-4 rounded-xl bg-pink-500 hover:bg-pink-600 text-xs font-bold text-black hover:text-white transition-all shadow-lg"
                      >
                        {isBN ? "অনুরোধ সাবমিট করুন" : "Submit Request"}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
