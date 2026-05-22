import { motion } from "framer-motion";
import { useTranslation } from "../context/LanguageContext";

const STEPS = [
  {
    id: "01",
    title: "Discovery",
    desc: "We dive deep into your objective, research target markets, and define the technical architecture.",
    color: "bg-primary-orange"
  },
  {
    id: "02",
    title: "Experience Design",
    desc: "Crafting immersive UX/UI that speaks the language of high-performance ecosystems.",
    color: "bg-accent-blue"
  },
  {
    id: "03",
    title: "Engineering",
    desc: "Writing clean, scalable code using modern stacks to bring the vision to life.",
    color: "bg-accent-purple"
  },
  {
    id: "04",
    title: "Launch & Scale",
    desc: "Deployment across global infrastructures with ongoing optimization and growth strategy.",
    color: "bg-white"
  }
];

export const Process = () => {
  const { t } = useTranslation();
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
           <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-slate-500 mb-4">{t("process.heading")}</h2>
           <h3 className="text-4xl md:text-6xl font-display font-bold text-white">
             {t("process.title")}
           </h3>
        </div>

        <div className="relative">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
              {STEPS.map((step, i) => (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group"
                >
                   <div className="flex flex-col items-center lg:items-start">
                      <div className="relative mb-10">
                        <div className={`w-20 h-20 rounded-3xl glass flex items-center justify-center relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(255,140,90,0.2)] transition-all`}>
                           <span className="text-2xl font-display font-bold text-white relative z-10">{step.id}</span>
                           <div className={`absolute inset-0 ${step.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                        </div>
                      </div>

                      <h4 className="text-2xl font-bold text-white mb-4 lg:text-left text-center">{step.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed lg:text-left text-center max-w-[250px]">
                        {step.desc}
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
