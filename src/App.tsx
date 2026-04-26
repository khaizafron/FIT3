import { useEffect, useState } from "react";
import Lenis from "lenis";
import { motion, AnimatePresence } from "motion/react";
import { Instagram, Twitter, Youtube, ArrowUpRight } from "lucide-react";
import ScrollHero from "./components/ScrollHero";
import { Services, Packages, BrandStory, Testimonials } from "./components/Sections/Content";
import { CpuArchitecture } from "./components/ui/CpuArchitecture";

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[90] px-5 py-1.5 md:px-7 md:py-2 transition-all duration-500 ${scrolled ? " " : "bg-transparent"}`}>
      <div className="max-w-[1600px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3 md:gap-4">
          <img
            src="/fit3-logo.PNG"
            alt="FIT3"
            className="h-8 md:h-12 md:h-14 md:h-18 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
          <div className="hidden md:block h-4 w-[1px] bg-white/20 mx-1" />
          <span className="hidden md:block text-[9px] uppercase tracking-[0.3em] opacity-40">Precision Center</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-8 xl:gap-10 text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
          <a href="#" className="hover:opacity-100 transition-opacity">Engineering</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Services</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Care</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Elite Club</a>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
           <button className="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-white/20 pb-0.5">Location</button>
           <button className="glass-pill opacity-100 bg-white text-white border-none px-4 py-1.5 md:px-5 text-[10px] font-bold uppercase tracking-[0.15em]">Inquiry</button>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-bg py-24 px-8 border-t border-white/5 overflow-hidden relative">
    <div className="absolute -bottom-24 -right-24 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
    
    <div className="max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="lg:col-span-2">
          <img src="/fit3-logo.PNG" alt="FIT3" className="h-24 w-auto opacity-20 mb-12" referrerPolicy="no-referrer" />
          <p className="text-2xl text-sharp max-w-md mb-12 opacity-80 leading-relaxed">
            Revolutionizing the standards of automotive preservation.
          </p>
          <div className="flex gap-6">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="p-4 glass-panel rounded-full hover:bg-white hover:text-black transition-all">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-cinematic mb-8 opacity-100">Navigation</h4>
          <ul className="space-y-6 text-sm opacity-40 font-medium tracking-tight">
            <li><a href="#" className="hover:opacity-100">Process Engineering</a></li>
            <li><a href="#" className="hover:opacity-100">Surface Science</a></li>
            <li><a href="#" className="hover:opacity-100">The Collection</a></li>
            <li><a href="#" className="hover:opacity-100">Care Program</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-cinematic mb-8 opacity-100">Connect</h4>
          <ul className="space-y-6 text-sm opacity-40 font-medium tracking-tight">
            <li><a href="#" className="hover:opacity-100">Inquiry Link</a></li>
            <li><a href="#" className="hover:opacity-100">Press Kit</a></li>
            <li><a href="#" className="hover:opacity-100">Career Hub</a></li>
            <li><a href="#" className="hover:opacity-100">Legal Spec</a></li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-[10px] uppercase tracking-[0.2em] opacity-30">© 2024 FIT3 AUTOMOTIVE GROUP. CORE SYSTEM v.2.4</p>
        <div className="flex gap-12 text-[10px] uppercase tracking-[0.2em] opacity-30">
          <a href="#" className="hover:opacity-100 underline decoration-white/20">Privacy Arch</a>
          <a href="#" className="hover:opacity-100 underline decoration-white/20">Security Spec</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      lerp: 0.08,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-white selection:text-black">
      <Navbar />
      
      {/* 
        FIT3 Scroll Engine 
        User will upload frames to /public/frames/
      */}
      <ScrollHero frameCount={403} />

      <Services />
      <BrandStory />
      <Packages />
      <Testimonials />
      
      {/* Final Dramatic CTA */}
      <section className="py-48 px-6 bg-black text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
           <CpuArchitecture />
        </div>
        
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="relative z-10"
        >
          <span className="text-cinematic mb-8 block font-bold text-white opacity-100 italic">Join the Elite</span>
          <h2 className="text-7xl md:text-9xl text-sharp mb-12">Return to <br/><span className="italic opacity-40">Factory Specification</span></h2>
          <button className="button-premium px-12 py-6 flex items-center gap-4 mx-auto group">
            Start Your Project <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}