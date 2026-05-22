import { motion } from "framer-motion";

export const WaveBackground = () => {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Cinematic noise overlay */}
      <div className="absolute inset-0 noise z-20" />
      
      {/* Light Beams/Shafts */}
      <motion.div 
        animate={{ 
          opacity: [0.15, 0.25, 0.15],
          x: [-15, 15, -15]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -right-[10%] w-[100%] h-[120%] bg-linear-to-bl from-primary-orange/5 via-transparent to-transparent skew-x-[-20deg] blur-[150px] z-0"
      />

      <motion.div 
        animate={{ 
          opacity: [0.05, 0.1, 0.05],
          x: [15, -15, 15]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[30%] -left-[10%] w-[100%] h-[120%] bg-linear-to-br from-white/3 via-transparent to-transparent skew-x-[15deg] blur-[150px] z-0"
      />
      
      {/* Off-black top-left background light */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white/[0.01] blur-[120px]" />
    </div>
  );
};
