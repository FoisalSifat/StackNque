import { motion } from "framer-motion";
import { Users } from "lucide-react";

interface Member {
  name: string;
  role: string;
  image: string;
}

const MEMBERS: Member[] = [
  { name: "Alex Chen", role: "Logic Architect", image: "https://i.pravatar.cc/150?u=alex" },
  { name: "Sarah J.", role: "Visual Lead", image: "https://i.pravatar.cc/150?u=sarah" },
  { name: "Mike Ross", role: "System Engineer", image: "https://i.pravatar.cc/150?u=mike" },
  { name: "Elena K.", role: "Product Ops", image: "https://i.pravatar.cc/150?u=elena" },
  { name: "David Wu", role: "DevOps", image: "https://i.pravatar.cc/150?u=david" },
  { name: "Sofia L.", role: "Full Stack", image: "https://i.pravatar.cc/150?u=sofia" },
];

export const CommunitySection = () => {
  return (
    <section className="relative py-40 overflow-hidden bg-[#050505]">
      {/* CSS Animations */}
      <style>{`
        @keyframes orbit-clockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-counter-clockwise {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes stay-upright {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes stay-upright-reverse {
          from { transform: rotate(-360deg); }
          to { transform: rotate(0deg); }
        }

        .orbit-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .orbit-ring {
          position: absolute;
          border: 1px solid rgba(0, 212, 255, 0.1);
          border-radius: 50%;
        }

        .orbit-inner {
          width: 400px;
          height: 400px;
          animation: orbit-clockwise 30s linear infinite;
        }

        .orbit-outer {
          width: 700px;
          height: 700px;
          animation: orbit-counter-clockwise 50s linear infinite;
        }

        .member-pill {
          position: absolute;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 212, 255, 0.2);
          border-radius: 100px;
          padding: 6px 16px 6px 6px;
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 160px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .member-pill:hover {
          border-color: #00d4ff;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.3);
          background: rgba(0, 212, 255, 0.05);
          scale: 1.05;
        }

        /* Positioning on circles (Inner: 3 members, Outer: 3 members) */
        .inner-1 { top: 0%; left: 50%; translate: -50% -50%; }
        .inner-2 { top: 75%; left: 7%; translate: -50% -50%; }
        .inner-3 { top: 75%; left: 93%; translate: -50% -50%; }

        .outer-1 { top: 0%; left: 50%; translate: -50% -50%; }
        .outer-2 { top: 65%; left: 5%; translate: -50% -50%; }
        .outer-3 { top: 65%; left: 95%; translate: -50% -50%; }

        .upright-orbit {
          animation: stay-upright 30s linear infinite;
        }
        .upright-orbit-rev {
          animation: stay-upright-reverse 50s linear infinite;
        }

        @media (max-width: 768px) {
          .orbit-inner { width: 300px; height: 300px; }
          .orbit-outer { width: 500px; height: 500px; }
          .member-pill { min-width: 120px; padding: 4px 10px 4px 4px; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 relative flex flex-col items-center justify-center">
        
        {/* Orbit Visualization */}
        <div className="orbit-container h-[800px] w-full">
          
          {/* Inner Ring */}
          <div className="orbit-ring orbit-inner">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`member-pill inner-${i+1}`}>
                <div className="upright-orbit flex items-center gap-3">
                  <img src={MEMBERS[i].image} alt="" className="w-8 h-8 rounded-full border border-white/10" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-white whitespace-nowrap">{MEMBERS[i].name}</span>
                    <span className="text-[9px] text-[#00d4ff] font-medium whitespace-nowrap">{MEMBERS[i].role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Outer Ring */}
          <div className="orbit-ring orbit-outer">
            {[3, 4, 5].map((i) => (
              <div key={i} className={`member-pill outer-${i-2}`}>
                <div className="upright-orbit-rev flex items-center gap-3">
                  <img src={MEMBERS[i].image} alt="" className="w-8 h-8 rounded-full border border-white/10" />
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-white whitespace-nowrap">{MEMBERS[i].name}</span>
                    <span className="text-[9px] text-[#00d4ff] font-medium whitespace-nowrap">{MEMBERS[i].role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="z-10 text-center flex flex-col items-center gap-6"
          >
            <div className="w-20 h-20 rounded-3xl glass flex items-center justify-center mb-4">
              <Users size={32} className="text-[#00d4ff]" />
            </div>
            <h3 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
              Join Our <br /> <span className="text-transparent bg-clip-text bg-linear-to-r from-[#00d4ff] to-[#0080ff]">Community</span>
            </h3>
            <p className="text-slate-400 max-w-sm mx-auto text-sm leading-relaxed">
              Connect with thousands of engineers and designers building the next generation of digital infrastructure.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05, shadow: "0 0 20px rgba(0, 212, 255, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 bg-[#00d4ff] text-[#050505] font-bold px-10 py-4 rounded-2xl transition-all"
            >
              Join Us Now
            </motion.button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
