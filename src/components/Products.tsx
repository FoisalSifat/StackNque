import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Zap, Shield, Rocket, Shirt, Palette, Sparkles, X, Globe, CheckCircle2 } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";

interface KeyFeature {
  title: string;
  detail: string;
}

interface ProductDetails {
  category: string;
  summary: string;
  keyFeatures: KeyFeature[];
  techStack: string[];
}

interface Product {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  accent: string;
  image: string;
  icon: React.ComponentType<{ size: number; style?: React.CSSProperties; className?: string }>;
  color: string;
  websiteUrl?: string;
  details: {
    EN: ProductDetails;
    BN: ProductDetails;
  };
}

const PRODUCTS: Product[] = [
  {
    id: "autosprint",
    name: "Auto Sprint",
    category: "Automotive Ecosystem",
    tagline: "A Full-Fledged Digital Garage.",
    description: "Everything a modern garage needs – service management, client portals, and premium accessory retail through Carlayy.",
    features: ["Workshop ERP", "Carlayy Retail Sync", "Real-time Diagnostics"],
    accent: "from-primary-orange/30 lg:from-primary-orange/20",
    image: "/src/assets/images/auto_sprint_hub_1779445743346.png",
    icon: Zap,
    color: "#FF6231",
    details: {
      EN: {
        category: "Automotive Repair Operations & Agency Booking",
        summary: "Auto Sprint powers advanced mechanical and automobile garage booking systems. Combining intense workshop operations with an integrated customer service tracker, vehicle diagnostics loggers, and automatic sub-brand accessory integration.",
        keyFeatures: [
          { title: "Workshop ERP System", detail: "Empowers supervisors to delegate repair tickets, monitor mechanics' job sheets, and update timelines instantly." },
          { title: "Diagnostic Visualizer", detail: "Provides vehicle owners with transparent real-time sensor updates and diagnostics parameters in their secure portal." },
          { title: "Accessory Syncing", detail: "Seamless integration with Carlayy to browse and purchase high-end aesthetic vehicle styling modifications during repair checkout." }
        ],
        techStack: ["React.js", "Express.js", "Supabase", "Tailwind CSS", "Framer Motion"]
      },
      BN: {
        category: "অটোমোটিভ রিপেয়ার অপারেশনস ও বুকিং ইকোসিস্টেম",
        summary: "অটো স্প্রিন্ট হলো আধুনিক গ্যারেজ বুকিং এবং ওয়ার্কশপ ট্র্যাকিং সিস্টেম। এটি গ্যারেজ মেকানিকস এবং গাড়ির মালিকদের মাঝে একটি চমৎকার সংযোগকারী ডিজিটাল হাব হিসেবে কাজ করে এবং কর্মদক্ষতা বাড়ায়।",
        keyFeatures: [
          { title: "ওয়ার্কশপ ইআরপি", detail: "ওয়ার্কশপ সুপারভাইজারদের কাজের টিকিট বরাদ্দ দিতে, মেকানিকদের জব শীট ট্র্যাক করতে ও পেমেন্ট সিস্টেম বজায় রাখতে দারুণ কার্যকরী।" },
          { title: "ডায়াগনস্টিক ভিজ্যুয়ালাইজার", detail: "গাড়ির সেন্সর আপডেট ও ইন্টারেক্টিভ মেকানিক্যাল ডায়াগনস্টিক রিপোর্ট সরাসরি কাস্টমার পোর্টালে প্রকাশের ব্যবস্থা।" },
          { title: "অ্যাক্সেসরিজ সিঙ্কিং", detail: "কার্লে (Carlayy) ব্র্যান্ডের প্রিমিয়াম আনুষঙ্গিক জিনিসপত্র সরাসরি রিপেয়ার বুকিং বা পেমেন্ট চেকআউটের সময় যুক্ত করার সুবিধা।" }
        ],
        techStack: ["React.js", "Express.js", "Supabase", "Tailwind CSS", "Framer Motion"]
      }
    }
  },
  {
    id: "tongghor",
    name: "Tong Ghor",
    category: "Culture & Travel",
    tagline: "Exploring Bangladesh through local culture.",
    description: "An immersive travel platform connecting global explorers with the heartbeat of Bengal.",
    features: ["Interactive Maps", "Community Docs", "Visual Stories"],
    accent: "from-accent-purple/30 lg:from-accent-purple/20",
    image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=1200",
    icon: Shield,
    color: "#7C5CFF",
    details: {
      EN: {
        category: "Cultural Discovery & Navigational Guidance",
        summary: "Tong Ghor is a specialized traveling dashboard celebrating the rich history, local tea culture, and untamed natural beauties of Bangladesh. Designed with high-fidelity graphics, responsive coordinates, and localized interactive route guidelines.",
        keyFeatures: [
          { title: "Interactive Route Mapping", detail: "Detailed coordinate paths showing historic tea stalls, scenic landscapes, and local safety checkpoints in real-time." },
          { title: "Community Chronicles", detail: "Crowdsourced historical logs, authentic culinary secrets, and native folk history contributed by verified local travelers." },
          { title: "Rich Media Galleries", detail: "Immersive high-definition photography capturing the atmospheric, scenic beauty of traditional Bengal settings." }
        ],
        techStack: ["React.js", "Mapbox GL", "Node.js", "Tailwind CSS", "PostgreSQL"]
      },
      BN: {
        category: "সাংস্কৃতিক আবিষ্কার ও নেভিগেশনাল গাইড",
        summary: "টং ঘর হলো বাংলাদেশের সমৃদ্ধ ঐতিহ্য, চা-সংস্কৃতি এবং মনোরম পর্যটন গন্তব্যসমূহ বিশ্ববাসীর দরবারে চমৎকার উপায়ে তুলে ধরার ও গাইড করার একটি ইন্টারেক্টিভ হাব।",
        keyFeatures: [
          { title: "ইন্টারেক্টিভ রুট ম্যাপিং", detail: "ঐতিহাসিক দর্শনীয় স্থান, চায়ের টং এবং ট্রাভেল রুটসমূহ রিয়েল-টাইমে ম্যাপে সহজে নেভিগেট করার চমৎকার সুবিধা।" },
          { title: "কমিউনিটি ক্রনিকলস", detail: "স্থানীয় লোকসংস্কৃতি, খাবার ও লোকগাথা নিয়ে সারা বাংলার ট্রাভেলারদের আসল ও রিয়েলিস্টিক অভিজ্ঞতার উন্মুক্ত লাইব্রেরি।" },
          { title: "উচ্চ মানের গ্যালারি", detail: "বাংলাদেশের অপরূপ গ্রামীণ ও প্রাকৃতিক সৌন্দর্যকে ফ্রেমবন্দি করে প্রদর্শন করার দৃষ্টিনন্দন গ্যালারি পোর্টফোলিও।" }
        ],
        techStack: ["React.js", "Mapbox GL", "Node.js", "Tailwind CSS", "PostgreSQL"]
      }
    }
  },
  {
    id: "combainedfashions",
    name: "Combined Fashions",
    category: "Industrial & Textile",
    tagline: "Digitizing standard garment legacy to global stage.",
    description: "A high-converting B2B showcase engineered for Bangladesh's leading premium textile manufacturer to attract international brand owners.",
    features: ["Strategic Audit", "Legacy Counters", "Compliance Vault"],
    accent: "from-yellow-600/30 lg:from-yellow-600/20",
    image: "/combined_fashions.png",
    icon: Shirt,
    color: "#D4AF37",
    websiteUrl: "https://www.combinedfashions.com",
    details: {
      EN: {
        category: "Industrial & Textile Manufacturing, Corporate Portfolio",
        summary: "Combined Fashions is a premier textile and apparel manufacturing exporter based in Dhaka since 2003, delivering global-scale services. Operating two massive compliant facilities in Mirpur and Turag, producing over 1 million apparel products monthly, they serve 50+ global fashion brands across Europe, North America, and Asia. Stack N designed and engineered their B2B corporate digital platform to translate raw industrial capacity, strict international compliance, and legacy credentials into a high-converting corporate asset.",
        keyFeatures: [
          { title: "B2B Sourcing Intent", detail: "Designed around the psychology of global fashion sourcing managers and merchants seeking secure, compliant, high-capacity partners." },
          { title: "The Legacy Counter", detail: "High-impact counter displaying 20+ years of legacy, 50+ major global brands, 2 state-of-the-art facilities, and 1M+ pieces monthly capacity." },
          { title: "The Craftsmanship Showcase", detail: "Interactive, granular displays of specialized technology: Embroidery, Screen Printing, Elastic production, and Heat Transfer." },
          { title: "The Compliance Vault", detail: "Clean, prioritized arrangement of certicates (OEKO-TEX®, ISO 9001:2015, BSCI, SEDEX, WRAP) establishing bulletproof trust." }
        ],
        techStack: ["React.js", "Framer Motion", "Tailwind CSS", "Enterprise SEO", "Figma Design"]
      },
      BN: {
        category: "ইন্ডাস্ট্রিয়াল ও টেক্সটাইল ম্যানুফ্যাকচারিং, কর্পোরেট পোর্টফোলিও",
        summary: "Combined Fashions হলো ২০০৩ সাল থেকে ঢাকায় সুনামের সাথে পরিচালিত বাংলাদেশের একটি শীর্ষস্থানীয় প্রিমিয়াম টেক্সটাইল ও অ্যাপারেল ম্যানুফ্যাকচারিং এক্সপোর্ট পার্টনার। মিরপুর ও তুরাগের ২টি সুবিশাল সর্বাধুনিক ও শতভাগ কমপ্লায়েন্ট কারখানার মাধ্যমে তারা প্রতি মাসে ১ মিলিয়নেরও বেশি গার্মেন্টস প্রোডাক্ট বিশ্ববাজারে সরবরাহ করে। তারা ইউরোপ, উত্তর আমেরিকা ও এশিয়ার ৫০টিরও বেশি গ্লোবাল ফ্যাশন ব্র্যান্ডের সাথে কাজ করছে। Stack N তাদের বিশাল উৎপাদন ক্ষমতা এবং কমপ্লায়েন্স স্ট্যান্ডার্ডকে একটি হাই-কনভার্টিং করপোরেট ডিজিটাল এক্সপেরিয়েন্সে রূপান্তর করেছে।",
        keyFeatures: [
          { title: "দি লেগেসি কাউন্টার", detail: "২০+ বছরের অভিজ্ঞতা, ৫০+ বৈশ্বিক ব্র্যান্ড, ২টি সুবিশাল আধুনিক ফ্যাক্টরি, এবং প্রতি মাসে ১০ লক্ষাধিক পোশাক তৈরির ক্ষমতা।" },
          { title: "গ্লোবাল ট্রাস্ট ইঞ্জিনিয়ারিং", detail: "OEKO-TEX®, ISO 9001:2015, BSCI, SEDEX এবং WRAP-এর মতো আন্তর্জাতিক কমপ্লায়েন্স সার্টিফিকেটের দৃষ্টিনন্দন ভিজ্যুয়াল হাইলাইট।" },
          { title: "ক্রাফটসম্যানশিপ শোকেস", detail: "নিখুঁত অটোমেটেড এম্ব্রয়ডারি, উন্নত স্ক্রিন প্রিন্টিং, ইলাস্টিক ম্যানুফ্যাকচারিং ও হিট ট্রান্সফার প্রযুক্তির নিখুঁত ডিজিটাল ক্যাটালগ।" },
          { title: "টাইমলাইন গ্রিড ও যোগাযোগ হাব", detail: "২০০৩ সালের ভিত্তিপ্রস্তর থেকে শুরু করে আন্তর্জাতিক বিজনেস অ্যাওয়ার্ড (THE BIZZ) অর্জনের ঐতিহাসিক পথচলা এবং সরাসরি ওয়ান-ক্লিক কোটেশন টার্মিনাল।" }
        ],
        techStack: ["React.js", "Framer Motion", "Tailwind CSS", "Enterprise SEO", "Figma Design"]
      }
    }
  },
  {
    id: "artin",
    name: "Art In",
    category: "Creative Studio",
    tagline: "Generative art & spatial design.",
    description: "Curated experiences that bring futuristic algorithmic concepts and visual arts alive physically and digitally.",
    features: ["Generative Assets", "Spatial Mapping", "3D Installations"],
    accent: "from-pink-500/30 lg:from-pink-500/20",
    image: "/art_in.png",
    icon: Palette,
    color: "#ec4899",
    details: {
      EN: {
        category: "Generative Systems & Physical Installations",
        summary: "Art In merges algorithmic mathematics with physical spatial installations. It provides abstract generative canvas interfaces, modular graphics asset pipelines, and detailed digital projection plans.",
        keyFeatures: [
          { title: "Generative Canvas Rendering", detail: "Runs lightweight HTML5 mathematical formulas rendering high-resolution generative motion graphics directly in user browsers." },
          { title: "Projection Mapping Guides", detail: "Interactive coordinates guides mapping three-dimensional digital projections custom-built to match gallery walls." },
          { title: "Curated Art Portfolio", detail: "Minimalist layout showcasing physical and virtual art assets, metadata properties, and immersive concepts." }
        ],
        techStack: ["React.js", "Three.js", "GSAP Animations", "Tailwind CSS", "HTML5 Canvas"]
      },
      BN: {
        category: "জেনারেটিভ সিস্টেম ও ফিজিক্যাল স্পেশিয়াল ইন্সটলেশনস",
        summary: "আর্ট ইন অ্যালগরিদমিক গণিত ও আর্ট ডিজাইনকে ফিজিক্যাল স্পেশিয়াল প্রজেক্টের সাথে চমৎকারভাবে একীভূত করে তৈরি একটি অত্যন্ত আধুনিক ভিজ্যুয়াল স্টুডিও প্ল্যাটফর্ম।",
        keyFeatures: [
          { title: "জেনারেটিভ ক্যানভাস রেন্ডারিং", detail: "ব্রাউজারে রিয়েল-টাইমে হাই রেজোলিউশন ভেক্টর আর্ট ও ইন্টারেক্টিভ জটিল গানিতিক মোশন ডিজাইনের রেন্ডার সিস্টেম।" },
          { title: "প্রজেকশন ম্যাপিং গাইড", detail: "বাস্তব প্রদর্শনীর দেওয়াল বা গ্যালারির আয়তন অনুযায়ী ডিজিটাল ত্রিমাত্রিক ম্যাপিং অ্যাডজাস্টমেন্ট ও লেআউট গাইড।" },
          { title: "বিশেষ আর্ট পোর্টফোলিও", detail: "ফিজিটাল ও ডিজিটাল জেনারেটিভ চিত্রকর্মের চমৎকার বিবরণ সহ ইন্টারেক্টিভ গ্যালারি ভিউ যা শিল্পপ্রেমীদের জন্য তৈরি।" }
        ],
        techStack: ["React.js", "Three.js", "GSAP Animations", "Tailwind CSS", "HTML5 Canvas"]
      }
    }
  },
  {
    id: "carlayy",
    name: "Carlayy",
    category: "Garage sub-brand",
    tagline: "Performance accessories reimagined.",
    description: "Our premium sub-brand delivering custom carbon composites, custom lightning, and exquisite aesthetic styling upgrades.",
    features: ["Carbon Tech", "Dynamic Glow", "Elite Detailing"],
    accent: "from-cyan-500/30 lg:from-cyan-500/20",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&q=80&w=1200",
    icon: Sparkles,
    color: "#00f0ff",
    details: {
      EN: {
        category: "Aesthetic Upgrades & Premium Automotive Retails",
        summary: "Carlayy is the elite customization division of Auto Sprint. Offering precision computed fluid carbon fiber sheets, custom engine ambient glow modules, and bespoke body aerodynamical upgrades engineered to excellence.",
        keyFeatures: [
          { title: "High-Grade Carbon Composites", detail: "Precision computed ultra-light composites optimized for structural durability and authentic supercar styles." },
          { title: "Custom Ambient Cockpit Lighting", detail: "Configure and preview dynamic cabinet and visual colors directly from the app layout, maintaining unique night vibes." },
          { title: "Premium Visual Finder", detail: "Advanced filter mechanics directing owners to correct sizing and attachments, fitting specific car models seamlessly." }
        ],
        techStack: ["React.js", "Framer Motion", "Tailwind CSS", "Supabase DB", "Three.js"]
      },
      BN: {
        category: "অ্যাসথেটিক আপগ্রেডস ও প্রিমিয়াম কার কাস্টমাইজেশন রিটেইল",
        summary: "কার্লে (Carlayy) হলো অটো স্প্রিন্টের প্রিমিয়াম কাস্টমাইজেশন বিভাগ। এটি গাড়িতে কাস্টম কার্বন ফাইবার পার্টস এবং আধুনিক অ্যাম্বিয়েন্ট ককপিট লাইটিং কিটস যুক্ত করতে কাজ করে।",
        keyFeatures: [
          { title: "উচ্চ গ্রেড কার্বন কম্পোজিট", detail: "কাস্টম তৈরি আল্ট্রা-লাইট কার্বন ফাইবার যা গাড়ির স্থায়িত্ব, এয়ারোডাইনামিকস ও স্পোর্টি ভাব অনেক বাড়িয়ে দেয়।" },
          { title: "ডায়নামিক ককপিট লাইটিং", detail: "গাড়ির ভেতরের অ্যাম্বিয়েন্ট লাইটিং কন্ট্রোল ও পছন্দের কালার শেড সেট করার চমৎকার ইন্টারেক্টিভ প্রিভিউ।" },
          { title: "অ্যাক্সেসরিজ ইন্সপেক্টর", detail: "স্মার্ট সার্চ ফিল্টার যা আপনার গাড়ির মেক, ইয়ার এবং মডেল স্কিন মেলাতে সঠিক পারফরম্যান্স প্রোডাক্ট খুঁজে দেয়।" }
        ],
        techStack: ["React.js", "Framer Motion", "Tailwind CSS", "Supabase DB", "Three.js"]
      }
    }
  }
];

export const Products = () => {
  const { t, lang } = useTranslation();
  const [activeId, setActiveId] = useState("autosprint");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="products" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#00d4ff] mb-4">
              {lang === "BN" ? "ইনটারনাল স্টুডিও প্ল্যাটফর্ম" : "Engineered Internal Studio Platforms"}
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              {lang === "BN" ? "ট্যালেন্টেড প্রোডাক্ট ও ইনোভেশন।" : "Future-Ready Digital Assets."}
            </h3>
          </div>
          <p className="text-slate-400 max-w-sm mb-2 text-sm leading-relaxed">
            {lang === "BN" 
              ? "আমরা কেবল ডেভেলপ করি না, আধুনিক ডিজাইনের সীমানা পরীক্ষা করতে নিজস্ব ফ্রেমওয়ার্ক ও প্রোডাক্ট ইকোসিস্টেম তৈরি করি।" 
              : "Designing modular ecosystems and high-fidelity frameworks that redefine how modern businesses interact with users."}
          </p>
        </div>

        {/* Dynamic Interactive Accordion - Reduced container height for sleeker look */}
        <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[450px] w-full">
          {PRODUCTS.map((product) => {
            const isActive = activeId === product.id;
            const IconComponent = product.icon;

            return (
              <motion.div
                key={product.id}
                layout
                onClick={() => {
                  if (product.id === "combainedfashions") {
                    window.open("https://www.combinedfashions.com/", "_blank", "noopener,noreferrer");
                  } else {
                    setActiveId(product.id);
                  }
                }}
                onMouseEnter={() => setActiveId(product.id)}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className={`group relative overflow-hidden rounded-[28px] border border-white/5 cursor-pointer flex flex-col justify-between transition-all duration-500 ${
                  isActive 
                    ? "lg:flex-[3] bg-[#0c0c0c] h-[380px] lg:h-full p-6 lg:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.4)]" 
                    : "lg:flex-[0.8] bg-white/[0.02] h-[75px] lg:h-full p-3 lg:p-4 hover:bg-white/[0.04] hover:border-white/10"
                }`}
              >
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full object-cover object-top transition-all duration-1000 ${
                      isActive ? "scale-100 opacity-60" : "scale-105 opacity-[0.05] filter blur-[1px]"
                    }`}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent transition-opacity duration-700 ${isActive ? "opacity-100" : "opacity-40"}`} />
                </div>

                {/* ACTIVE STATE CONTENT */}
                {isActive ? (
                  <div className="relative z-10 h-full flex flex-col justify-end w-full">
                    {/* Minimal Info - No buttons/tags for cleaner look */}
                    <div className="max-w-md pb-2">
                      <motion.h4 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl md:text-3xl font-display font-bold text-white mb-2"
                      >
                        {product.name}
                      </motion.h4>
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="text-slate-200 text-sm leading-relaxed"
                      >
                        {product.description}
                      </motion.p>
                    </div>
                  </div>
                ) : (
                  /* INACTIVE/COLLAPSED STATE CONTENT */
                  <div className="relative z-10 h-full flex lg:flex-col justify-between items-center w-full">
                    {/* Label/Category or name for small screens */}
                    <div className="lg:hidden flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                        <IconComponent size={14} style={{ color: product.color }} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white leading-none mb-1">{product.name}</span>
                        <span className="text-[9px] uppercase tracking-wider text-slate-500 leading-none">{product.category}</span>
                      </div>
                    </div>

                    {/* Vertical rotated text for large desktop screens */}
                    <div className="hidden lg:flex flex-col items-center justify-center flex-1 w-full pt-4">
                      <p 
                        className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-white transition-colors select-none"
                        style={{ 
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                        }}
                      >
                        {product.name}
                      </p>
                    </div>

                    {/* Small visual accent icon at bottom */}
                    <div className="flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/[0.02] lg:bg-white/5 border border-white/10 flex items-center justify-center shadow-md transform group-hover:scale-105 group-hover:border-white/15 transition-all duration-300">
                        <IconComponent size={16} style={{ color: product.color }} />
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Make Yours CTA button below the lists */}
        <div className="mt-12 flex justify-center">
          <Link to="/quote">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl bg-gradient-orange text-white text-xs font-bold font-mono tracking-wider uppercase shadow-lg shadow-primary-orange/20 hover:shadow-[#00d4ff]/20 transition-all z-10 flex items-center gap-2 outline-none border border-white/5 cursor-pointer"
            >
              <span>{lang === "BN" ? "নিজের মতো তৈরি করুন" : "Make Yours"}</span>
              <ArrowUpRight size={14} className="text-white/80" />
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Cinematic Showcase Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            {/* Backdrop close capture */}
            <div className="absolute inset-0" onClick={() => setSelectedProduct(null)} />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative max-w-2xl w-full bg-[#0a0a0a] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl z-10 flex flex-col max-h-[85vh]"
            >
              {/* Product Hero Image */}
              <div className="h-56 relative w-full overflow-hidden shrink-0">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover opacity-40 select-none pointer-events-none"
                />
                {/* Visual Accent glow border top */}
                <div 
                  className="absolute bottom-0 left-0 right-0 h-1" 
                  style={{ backgroundColor: selectedProduct.color }}
                />
                {/* Fade Mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />

                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/40 border border-white/10 text-white rounded-full flex items-center justify-center backdrop-blur-md z-30 transition-all outline-none"
                >
                  <X size={18} />
                </motion.button>

                {/* Category & Name labels bottom left */}
                <div className="absolute bottom-4 left-6 z-20">
                  <span 
                    className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border mb-2 inline-block bg-black/40 backdrop-blur-md"
                    style={{ 
                      color: selectedProduct.color, 
                      borderColor: `${selectedProduct.color}30`
                    }}
                  >
                    {selectedProduct.details[lang].category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>

              {/* Scrollable Modal Content */}
              <div className="p-6 md:p-8 space-y-6 overflow-y-auto scrollbar-thin scrollbar-white/5">
                
                {/* Summary Section */}
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold">
                    {lang === "BN" ? "প্রজেক্টের বিবরণ" : "Project Summary"}
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {selectedProduct.details[lang].summary}
                  </p>
                </div>

                {/* Live Website Link */}
                {selectedProduct.websiteUrl && (
                  <div className="pt-2">
                    <a 
                      href={selectedProduct.websiteUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#00d4ff]/30 text-xs font-bold text-[#00d4ff] transition-all hover:bg-[#00d4ff]/5 group"
                    >
                      <Globe size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                      <span>{lang === "BN" ? "ওয়েবসাইট ভিজিট করুন" : "Visit Official Website"}</span>
                      <span className="text-[10px] text-slate-500 group-hover:text-white transition-colors">({selectedProduct.websiteUrl.replace("https://", "")})</span>
                    </a>
                  </div>
                )}

                {/* Key Features Section */}
                <div className="space-y-4 border-t border-white/5 pt-5">
                  <h4 className="text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold">
                    {lang === "BN" ? "মূল বৈশিষ্ট্যসমূহ" : "Key Highlights"}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProduct.details[lang].keyFeatures.map((kf, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1 hover:bg-white/[0.04] transition-all duration-300">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={14} style={{ color: selectedProduct.color }} />
                          <span className="text-xs font-bold text-white uppercase tracking-wider">{kf.title}</span>
                        </div>
                        <p className="text-slate-400 text-xs leading-relaxed pl-5">
                          {kf.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Badge Row */}
                <div className="space-y-2 border-t border-white/5 pt-5">
                  <h4 className="text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold pb-1">
                    {lang === "BN" ? "ব্যবহৃত প্রযুক্তি" : "Technology Stack"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.details[lang].techStack.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-[9px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Bottom footer button bar */}
              <div className="p-4 bg-black/40 border-t border-white/5 shrink-0 flex items-center justify-end">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
                >
                  {lang === "BN" ? "বন্ধ করুন" : "Close Case Study"}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
