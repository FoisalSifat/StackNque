import { motion } from "framer-motion";
import { useTranslation } from "../context/LanguageContext";

export const About = () => {
  const { t } = useTranslation();
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
           <div className="space-y-12">
              <div>
                 <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-accent-blue mb-6">{t("about.heading")}</h2>
                 <h3 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
                    {t("about.title")}
                 </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-4">
                    <h4 className="text-white font-bold text-lg">Who We Are</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                       A specialized studio of engineers and designers obsessed with performance, clarity, and the future of digital products.
                    </p>
                 </div>
                 <div className="space-y-4">
                    <h4 className="text-white font-bold text-lg">Our Mission</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                       To eliminate technical debt for ambitious businesses by building architecture that evolves as fast as they do.
                    </p>
                 </div>
              </div>
           </div>

           <div className="relative">
              <div className="glass rounded-[48px] p-12 space-y-12 bg-white/[0.02]">
                 <div className="space-y-4">
                    <span className="text-xs font-bold text-primary-orange uppercase tracking-widest italic">The Philosophy</span>
                    <p className="text-xl text-slate-300 font-medium leading-relaxed italic">
                       "Complexity is for the engineering layer. Simplicity is for the human layer. We exist to hold the bridge between them."
                    </p>
                 </div>
                 
                 <div className="space-y-6">
                    <h4 className="text-white font-bold text-lg">Future Vision</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                       By 2030, we aim to be the silent engine behind 1,000 global digital ecosystems, setting the standard for how software interacts with society.
                    </p>
                    <div className="flex items-center gap-4 pt-6">
                       <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-500">Founded In Bangladesh, Built For The World</span>
                    </div>
                 </div>
              </div>

              {/* Decorative blobs */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-blue/5 blur-[80px] rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary-orange/5 blur-[100px] rounded-full" />
           </div>
        </div>
      </div>
    </section>
  );
};
