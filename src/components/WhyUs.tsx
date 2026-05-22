import { motion } from "framer-motion";
import { Cpu, Users, Layers, Layout, HeartHandshake } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";

const REASONS = [
  {
    title: "Engineering First",
    desc: "We prioritize clean architecture and performance-optimized code above all.",
    icon: <Cpu className="text-primary-orange" />
  },
  {
    title: "Human Focused UX",
    desc: "Designing systems that people actually enjoy using, every single day.",
    icon: <Users className="text-accent-blue" />
  },
  {
    title: "Scalable Architecture",
    desc: "Built to handle 10x growth without breaking a sweat or needing a rewrite.",
    icon: <Layers className="text-accent-purple" />
  },
  {
    title: "Premium Interfaces",
    desc: "Cinematic, high-end aesthetics that elevate your brand to the next level.",
    icon: <Layout className="text-white" />
  },
  {
    title: "Long-Term Support",
    desc: "We don't just ship and leave. We scale and optimize with you long-term.",
    icon: <HeartHandshake className="text-primary-orange" />
  }
];

export const WhyUs = () => {
  const { t } = useTranslation();
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-slate-500 mb-6">{t("why.heading")}</h2>
              <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
                 {t("why.title")}
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
                 We don't just build websites; we engineer digital legacies. Our philosophy bridges the gap between raw technical power and emotive design.
              </p>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {REASONS.map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass p-8 rounded-[32px] border-white/5 space-y-6 group hover:bg-primary-orange/5 transition-all ${i === 4 ? 'sm:col-span-2' : ''}`}
                >
                   <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6">
                      {r.icon}
                   </div>
                   <div>
                      <h4 className="text-xl font-bold text-white mb-2">{r.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-400 transition-colors">
                         {r.desc}
                      </p>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};
