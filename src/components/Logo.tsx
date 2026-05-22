import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <Link to="/">
      <motion.div 
        className={`flex items-center gap-2 group ${className}`}
        whileHover={{ scale: 1.02 }}
      >
        <div className="relative h-10 flex items-center">
          <img 
            src="/stacknque.png" 
            alt="Stack N Que Logo" 
            className="h-full w-auto object-contain"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary-orange/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </motion.div>
    </Link>
  );
};
