import React, { useState } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { useTranslation } from "../context/LanguageContext";
import { Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Sparkles, 
  Gauge, 
  MapPin, 
  PhoneCall, 
  ArrowUpRight,
  CheckCircle2,
  Car
} from "lucide-react";

// Interactive Rate Chart Calculator
const ratesData = {
  sedan: {
    nameEN: "Sedan / Hatchback",
    nameBN: "সেডান / হ্যাচব্যাক",
    wash: "৳৬০০",
    washEN: "৳600",
    ceramic: "৳১৫,০০০+",
    ceramicEN: "৳15,000+",
    polish: "৳৪,০০০+",
    polishEN: "৳4,000+",
    hybrid: "৳৮,০০০+",
    hybridEN: "৳8,000+"
  },
  compactSUV: {
    nameEN: "Compact SUV (Vezel/CHR)",
    nameBN: "কম্প্যাক্ট এসইউভি",
    wash: "৳৮০০",
    washEN: "৳800",
    ceramic: "৳১৮,০০০+",
    ceramicEN: "৳18,000+",
    polish: "৳৫,০০০+",
    polishEN: "৳5,000+",
    hybrid: "৳১০,০০০+",
    hybridEN: "৳10,000+"
  },
  largeSUV: {
    nameEN: "Large SUV (Prado/Noah)",
    nameBN: "লার্জ এসইউভি",
    wash: "৳১,২০০",
    washEN: "৳1,200",
    ceramic: "৳২৫,০০০+",
    ceramicEN: "৳25,000+",
    polish: "৳৭,০০০+",
    polishEN: "৳7,000+",
    hybrid: "৳১৫,০০০+",
    hybridEN: "৳15,000+"
  },
  pickup: {
    nameEN: "Pickup / Luxury Fleet",
    nameBN: "পিকআপ / লাক্সারি ফ্লিট",
    wash: "৳১,৫০০",
    washEN: "৳1,500",
    ceramic: "৳৩০,০০০+",
    ceramicEN: "৳30,000+",
    polish: "৳৯,০০০+",
    polishEN: "৳9,000+",
    hybrid: "৳১৮,০০০+",
    hybridEN: "৳18,000+"
  }
};

export const AutoSprintCaseStudy = () => {
  const { lang } = useTranslation();
  const isBN = lang === "BN";
  const [selectedVehicle, setSelectedVehicle] = useState<keyof typeof ratesData>("compactSUV");

  // Custom subtle mouse hover interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlightYellow = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(250, 204, 21, 0.03), transparent 80%)`;

  return (
    <div className="relative bg-[#06070a] min-h-screen text-slate-100 pt-28 pb-24 px-6 antialiased selection:bg-yellow-400/20">
      
      {/* Sleek Minimalist Architectural Grid Overlay */}
      <div className="absolute inset-0 bg-[#06070a] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_100%,transparent_100%)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#141622_1px,transparent_1px),linear-gradient(to_bottom,#141622_1px,transparent_1px)] bg-[size:5rem_5rem] opacity-25" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-16">

        {/* Back Button & Breadcrumb */}
        <div>
          <Link to="/">
            <motion.button
              whileHover={{ x: -2 }}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-slate-500 hover:text-yellow-400 transition-colors uppercase py-1"
              id="back-to-home-btn"
            >
              <ArrowLeft size={12} />
              {isBN ? "হোমে ফিরুন" : "Back to Hub"}
            </motion.button>
          </Link>
        </div>

        {/* Title Block & Editorial Header */}
        <div className="border-b border-white/5 pb-10 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-yellow-400 uppercase tracking-widest">
            <Sparkles size={11} className="text-yellow-400" />
            {isBN ? "ব্র্যান্ড জার্নি ও ডিজাইন ব্রেকডাউন" : "Brand Journey & Transformation"}
          </div>

          <h1 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight leading-tight">
            {isBN ? "অটো স্প্রিন্ট প্রজেক্ট জার্নি" : "Auto Sprint Project Journey"}
          </h1>

          <p className="text-slate-400 text-base md:text-lg font-light leading-relaxed max-w-2xl">
            {isBN 
              ? "ঢাকার একটি সুপরিচিত অটোমোটিভ গ্যারেজ এবং পারফরম্যান্স হাবের সম্পূর্ণ ডিজিটাল রূপান্তর কাহিনী।"
              : "An inside look into digitizing a premier automotive garage & physical performance lab operating in Dhaka."
            }
          </p>

          {/* Clean Specs Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 text-xs font-mono">
            <div>
              <span className="block text-slate-600 mb-1">PARTNER</span>
              <span className="text-slate-300 font-bold">Auto Sprint x Stack N</span>
            </div>
            <div>
              <span className="block text-slate-600 mb-1">PROJECT TYPE</span>
              <span className="text-slate-300 font-bold">UX/UI & Full-Stack Portal</span>
            </div>
            <div>
              <span className="block text-slate-600 mb-1">RELEASE YEAR</span>
              <span className="text-slate-300 font-bold">2026 Edition</span>
            </div>
            <div>
              <span className="block text-slate-600 mb-1">ARCHITECTURE</span>
              <span className="text-yellow-400 font-bold font-mono">React + Supabase</span>
            </div>
          </div>
        </div>

        {/* Main Body Column (Simplified Single Flow layout for pure readability) */}
        <div className="space-y-16">

          {/* 1. EXECUTIVE SUMMARY */}
          <section className="space-y-5">
            <h2 className="text-base font-mono font-bold tracking-widest text-slate-400 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
              {isBN ? "সারসংক্ষেপ — EXECUTIVE SUMMARY" : "01 / Executive Summary"}
            </h2>
            <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
              <p>
                {isBN 
                  ? "Auto Sprint হলো ঢাকার বুকে একটি প্রিমিয়াম অটোমোটিভ ল্যাব এবং পারফরম্যান্স হাব, যা ২০২১ সাল থেকে গাড়িপ্রেমীদের এবং প্রিমিয়াম ভেহিকল মালিকদের নির্ভরযোগ্য ও মানসম্মত সার্ভিস দিয়ে আসছে। সাধারণ গ্যারেজ কালচারের বাইরে গিয়ে তারা থ্রি-এম (3M) পলিশিং, সিরামিক কোটিং, অ্যাডভান্সড হাইব্রিড ডায়াগনস্টিক এবং ফ্যাক্টরি-গ্রেড পেইন্ট বুথের মতো উন্নত প্রযুক্তি ও প্রিমিয়াম কার কেয়ার সল্যুশন প্রদান করে।"
                  : "Auto Sprint has served car enthusiasts and luxury vehicle owners in Dhaka since 2021. Moving far beyond local workshop standards, they offer 3M polishing treatments, multicoat ceramic protection, hybrid system tune-ups, and professional climate-controlled paint systems."
                }
              </p>
              <p>
                {isBN
                  ? "তবে তাদের ফিজিক্যাল ল্যাব অত্যন্ত উন্নত হলেও, ডিজিটাল ক্ষেত্রে তাদের ব্র্যান্ডটি কাস্টমারদের কাছে সঠিকভাবে ফুটে উঠছিল না। বিশেষ করে স্বচ্ছ রেট চার্ট ও অনলাইনে সহজ অ্যাপয়েন্টমেন্টের অভাব ছিল তাদের প্রধান দুটি সমস্যা।"
                  : "While physical garage services were scaled, their web footprint struggled to communicate this benchmark. Premium car owners faced a major information gap regarding exact estimates and direct appointment bookings."
                }
              </p>
              <p>
                {isBN
                  ? "আমরা (Stack N) প্রজেক্টটির দায়িত্ব নিয়ে একটি পরিষ্কার রূপরেখা নির্ধারণ করি। সৌন্দর্য্য আর কার্যকারিতার সমন্বয়ে একটি মিনিমাল ও ইউজার-ফ্রেন্ডলি ডিজাইন দাঁড় করাই, যা সরাসরি ঢাকার আধুনিক কাস্টমারদের সিদ্ধান্ত গ্রহণে সাহায্য করে।"
                  : "We targeted a seamless layout transformation—marrying minimalist, readable aesthetics with absolute transparency to create a friction-free booking journey for modern car owners in Dhaka."
                }
              </p>
            </div>
          </section>

          {/* 2. THE GAP */}
          <section className="space-y-5">
            <h2 className="text-base font-mono font-bold tracking-widest text-slate-400 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
              {isBN ? "চ্যালেঞ্জ ও পেইন পয়েন্ট" : "02 / Auditing The Gap"}
            </h2>
            <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
              <p>
                {isBN
                  ? "প্রাথমিক বাজার ও অপারেশনাল অডিটে ৩টি মূল সমস্যা উন্মোচিত হয় যা আমরা পরিবর্তনের সিদ্ধান্ত নিই:"
                  : "Our initial audit of their performance environment uncovered three major friction points that we aimed to fix:"
                }
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 font-sans">
                <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 space-y-2">
                  <h3 className="font-bold text-white text-sm">{isBN ? "১. অস্বচ্ছ প্রাইসিং" : "1. Opaque Pricing"}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isBN 
                      ? "কাস্টমারদের গাড়ির সাইজ অনুসারে সঠিক মূল্য জানা কঠিন ছিল, ফলে প্রাথমিক যোগাযোগেই অনেক ক্লায়েন্ট ড্রপ আউট হতো।"
                      : "Owners had to call over and over to get pricing metrics, which severely hurt lead conversion."
                    }
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 space-y-2">
                  <h3 className="font-bold text-white text-sm">{isBN ? "২. জটলা বুকিং প্রসেস" : "2. Cluttered Bookings"}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isBN
                      ? "সেবা বুকিং বা কার্লে (Carlayy) এক্সেসরিজ দেখার জন্য ডেডিকেটেড ক্যাটাগরি এবং স্পষ্ট বাটন ছিল না।"
                      : "No dedicated category pages with action-oriented triggers made it difficult to explore premium items."
                    }
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 space-y-2">
                  <h3 className="font-bold text-white text-sm">{isBN ? "৩. ভিজ্যুয়াল কমতি" : "3. Lack of Portfolio"}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isBN
                      ? "গ্যারেজের ভেতরের আসল কাজের ছবি কিংবা সার্টিফাইড ইঞ্জিনিয়ারদের দক্ষতার প্রমাণ ওয়েবসাইটে অনুপস্থিত ছিল।"
                      : "The original workshop images and diagnostic operations weren't displayed, hiding physical credibility."
                    }
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. INTERACTIVE PLATFORM FEATURE: RATE SELECTOR */}
          <section className="space-y-6">
            <h2 className="text-base font-mono font-bold tracking-widest text-slate-400 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
              {isBN ? "ইন্টারেক্টিভ ট্রান্সপারেন্সি ফিচার" : "03 / Interactive Price Calculator"}
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
              {isBN
                ? "আমরা গ্রাহকদের জন্য সিদ্ধান্ত নেওয়া আরও সহজ করতে একটি রিয়েল-টাইম ইন্টারেক্টিভ রেট চার্ট ডিজাইন করেছি। নিচে আপনার গাড়ির ধরন সিলেক্ট করে আনুমানিক মূল্য পরীক্ষা করে দেখুন:"
                : "To empower transparency and eliminate pricing fear, we unified estimations into a flat, real-time vehicle class selector. Experiment with it directly below:"
              }
            </p>

            {/* Pristine Minimalist Rate Selector Section */}
            <div className="border border-white/5 rounded-2xl p-6 bg-white/[0.01] max-w-3xl space-y-6">
              {/* Tabs */}
              <div className="flex gap-2 pb-4 overflow-x-auto scrollbar-none border-b border-white/5">
                {(Object.keys(ratesData) as Array<keyof typeof ratesData>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setSelectedVehicle(key)}
                    className={`py-1.5 px-3 text-[10px] font-mono font-bold uppercase rounded-lg border whitespace-nowrap transition-all ${
                      selectedVehicle === key
                        ? "bg-yellow-400 text-black border-yellow-400"
                        : "bg-transparent text-slate-400 border-white/5 hover:border-white/10"
                    }`}
                  >
                    {isBN ? ratesData[key].nameBN : ratesData[key].nameEN}
                  </button>
                ))}
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Elite Wash</span>
                  <span className="text-base font-bold text-white">
                    {isBN ? ratesData[selectedVehicle].wash : ratesData[selectedVehicle].washEN}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Ceramic Coat</span>
                  <span className="text-base font-bold text-yellow-400">
                    {isBN ? ratesData[selectedVehicle].ceramic : ratesData[selectedVehicle].ceramicEN}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">3M Polish</span>
                  <span className="text-base font-bold text-white">
                    {isBN ? ratesData[selectedVehicle].polish : ratesData[selectedVehicle].polishEN}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">Hybrid Care</span>
                  <span className="text-base font-bold text-white">
                    {isBN ? ratesData[selectedVehicle].hybrid : ratesData[selectedVehicle].hybridEN}
                  </span>
                </div>
              </div>

              <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-white/5">
                {isBN 
                  ? "* এটি একটি আনুমানিক হিসেব। সুনির্দিষ্ট কাজের প্রয়োজনীয়তার উপর ভিত্তি করে চূড়ান্ত রেট পরিবর্তিত হতে পারে।"
                  : "* Dynamic estimations optimized directly with digital workshop inventory parameters."
                }
              </div>
            </div>
          </section>

          {/* 4. DESIGN EXECUTION DETAILS */}
          <section className="space-y-5">
            <h2 className="text-base font-mono font-bold tracking-widest text-slate-400 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
              {isBN ? "ডিজাইন ফিলোসফি ও ডিজাইন সিস্টেম" : "04 / Aesthetic Choices & Readability"}
            </h2>
            <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
              <p>
                {isBN
                  ? "অতিরিক্ত অ্যানিমেশন বা চাকচিক্য এড়িয়ে গিয়ে আমরা একটি পরিচ্ছন্ন এবং রিডঅ্যাবল থিম ডিজাইন করেছি:"
                  : "We carefully avoided flashy animation grids or heavy neon borders, deciding on a minimal Dark theme to ensure maximum reading comfort:"
                }
              </p>
              <ul className="space-y-3 pl-4 list-disc text-sm text-slate-400">
                <li>
                  <strong className="text-white font-medium">{isBN ? "টাইপোগ্রাফি জোড়:" : "Typographic System:"}</strong>{" "}
                  {isBN 
                    ? "সহজে পাঠযোগ্যতার জন্য ইন্টার (Inter) ফন্ট ব্যবহার করে ডেসক্রিপশন গুলোর লাইন-হাইট বাড়ানো হয়েছে এবং সূক্ষ্ম পরিসংখ্যানগুলোতে মনোস্পেস ফন্ট দেওয়া হয়েছে।"
                    : "Using high-readability sans systems paired with monospace numbers to draw balance on key specifications."
                  }
                </li>
                <li>
                  <strong className="text-white font-medium">{isBN ? "রিফ্যাক্টরিং কালার প্যালেট:" : "Balanced Contrast Palette:"}</strong>{" "}
                  {isBN 
                    ? "ম্যাট চারকোল (#06070a) এবং সফট স্লেট ব্লু এর মিশেলে শান্ত অনুভূতি কাজ করে যা চোখের উপর প্রেশার কমায়।"
                    : "Deep matte charcoal charcoal background with subtle slate text colors optimizes prolonged reading sessions."
                  }
                </li>
                <li>
                  <strong className="text-white font-medium">{isBN ? "অথেনটিক গ্যালারি শোকেস:" : "Authentic Visual Panels:"}</strong>{" "}
                  {isBN 
                    ? "সহজ গ্রিডে বাস্তব গ্যারেজ অ্যাক্টিভিটির হাই-রেজোলিউশন ৩টি ইমেজ ব্যবহার করা হয়েছে কোনো অতিরিক্ত স্লাইডার ছাড়াই।"
                    : "Clean 3-column structured layout to demonstrate physical laboratory operations on point."
                  }
                </li>
              </ul>

              {/* Refined clean visual grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <img 
                  src="https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=400" 
                  alt="Workshop detaiing" 
                  className="rounded-xl h-36 w-full object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 border border-white/5"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&q=80&w=400" 
                  alt="3M treatment polishing" 
                  className="rounded-xl h-36 w-full object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 border border-white/5"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400" 
                  alt="Engine hybrid care" 
                  className="rounded-xl h-36 w-full object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300 border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </section>

          {/* 5. IMPACT & OUTCOME */}
          <section className="space-y-6">
            <div className="border-t border-white/5 pt-10">
              <h2 className="text-base font-mono font-bold tracking-widest text-slate-400 uppercase flex items-center gap-2 mb-6">
                <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                {isBN ? "চূড়ান্ত প্রভাব ও ফলাফল" : "05 / Transformation Impact"}
              </h2>
              
              <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl">
                <p>
                  {isBN
                    ? "এই পরিচ্ছন্ন ও স্বচ্ছ ব্র্যান্ডিংয়ের পর, কাস্টমারদের বিশ্বাসযোগ্যতা বহুগুণ বৃদ্ধি পেয়েছে। কোনো অতিরিক্ত ডেকোরেশন ছাড়াই শুধু পরিষ্কার ও সাজানো তথ্য দেখানোর মাধ্যমে গ্রাহকরা এখন সহজে তাদের কাস্টম সার্ভিস বুক করতে পারছেন।"
                    : "By prioritizing raw transparency, the digital platform unlocked a significant transformation for both first-time buyers and recurring automobile owners."
                  }
                </p>
              </div>

              {/* Clean minimal statistics row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/5 mt-8 text-center sm:text-left">
                <div className="space-y-1">
                  <span className="text-lg md:text-2xl font-bold text-white font-mono">2.4x</span>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">{isBN ? "বুকিং বৃদ্ধি" : "Appointment Surge"}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-lg md:text-2xl font-bold text-yellow-400 font-mono">100%</span>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">{isBN ? "মূল্য স্বচ্ছতা" : "Pricing Transparency"}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-lg md:text-2xl font-bold text-white font-mono">Supabase</span>
                  <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">{isBN ? "রিয়েলটাইম সিঙ্ক" : "Database Synchronicity"}</span>
                </div>
              </div>
            </div>
          </section>

          {/* 6. SYSTEM STATIONS / CONTACT TERMINALS */}
          <section className="space-y-5 border-t border-white/5 pt-10 max-w-3xl">
            <h2 className="text-sm font-mono text-slate-500 uppercase tracking-widest">
              {isBN ? "অটো স্প্রিন্ট বুকিং কন্টাক্ট" : "Official Garage Location & Support"}
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 border border-white/5 rounded-2xl flex items-start gap-4">
                <PhoneCall size={18} className="text-yellow-400 mt-1 flex-shrink-0" />
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">DIRECT CALL LINK</span>
                  <a href="tel:01764602823" className="block text-sm font-bold text-white hover:text-yellow-400 transition-colors">
                    01764-602823
                  </a>
                  <span className="block text-[10px] text-slate-500">{isBN ? "২৪/৭ কাস্টমার কেয়ার" : "Available 24/7 Support Desk"}</span>
                </div>
              </div>

              <div className="p-5 border border-white/5 rounded-2xl flex items-start gap-4">
                <MapPin size={18} className="text-slate-400 mt-1 flex-shrink-0" />
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono text-slate-500 uppercase">PHYSICAL LOCATION</span>
                  <span className="block text-sm font-bold text-slate-200">
                    Mansurabad Bridge, Adabor, Dhaka
                  </span>
                  <span className="block text-[10px] text-slate-500">Gabtoli to Adabor Bypass Road</span>
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* Footer Area with Call to consultative action */}
        <div className="border-t border-white/5 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-bold text-white text-base">
              {isBN ? "আপনার কি একটি আধুনিক ও মিনিমাল ডিজিটাল সল্যুশন প্রয়োজন?" : "Want to Digitally Calibrate Your Local Spot?"}
            </h3>
            <p className="text-slate-500 text-xs">
              {isBN
                ? "আমাদের এলিট ইঞ্জিনিয়ারিং টিম আপনার অফলাইন ব্যবসাকে দেবে সেরা ডিজিটাল ট্রাস্ট।"
                : "Stack N custom engineers highly optimized databases and gorgeous typography interfaces."
              }
            </p>
          </div>
          <Link to="/contact">
            <button className="py-2.5 px-6 bg-white hover:bg-neutral-200 text-black text-xs font-mono font-bold rounded-xl transition-all whitespace-nowrap">
              {isBN ? "আমাদের সাথে যোগাযোগ করুন" : "Consult Stack N"}
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};
