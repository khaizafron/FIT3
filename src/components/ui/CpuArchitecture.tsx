import { motion } from "motion/react";

export function CpuArchitecture() {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center opacity-30 pointer-events-none">
      <svg width="100%" height="100%" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cpu-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
          </linearGradient>
          <mask id="cpu-mask">
            <rect width="100%" height="100%" fill="white" />
          </mask>
        </defs>

        {/* Central Hub */}
        <rect x="350" y="150" width="100" height="100" rx="4" stroke="white" strokeOpacity="0.2" strokeWidth="1" />
        <rect x="360" y="160" width="80" height="80" rx="2" fill="url(#cpu-grad)" />

        {/* Neural Paths */}
        <g stroke="white" strokeOpacity="0.1" strokeWidth="0.5">
          {/* Top Paths */}
          <path d="M 400 150 V 50 H 200" />
          <path d="M 400 150 V 50 H 600" />
          {/* Bottom Paths */}
          <path d="M 400 250 V 350 H 200" />
          <path d="M 400 250 V 350 H 600" />
          {/* Lateral Paths */}
          <path d="M 350 200 H 150" />
          <path d="M 450 200 H 650" />
        </g>

        {/* Data Pulses */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.circle
            key={i}
            r="1.5"
            fill="white"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
            style={{
              offsetPath: i % 2 === 0 ? "path('M 400 150 V 50 H 200')" : "path('M 350 200 H 150')",
              position: "absolute",
            }}
          />
        ))}
        
        {[0, 1, 2, 3].map((i) => (
          <motion.circle
            key={i + 6}
            r="1.5"
            fill="white"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.8,
            }}
            style={{
              offsetPath: i % 2 === 0 ? "path('M 450 200 H 650')" : "path('M 400 250 V 350 H 600')",
              position: "absolute",
            }}
          />
        ))}
      </svg>
      
      {/* Floating Core Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
         <div className="w-32 h-32 rounded-full bg-white/5 blur-3xl animate-pulse" />
      </div>
    </div>
  );
}
