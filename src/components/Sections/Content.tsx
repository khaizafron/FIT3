import { motion } from 'motion/react';
import { Diamond, ShieldCheck, Sparkles, Droplets, Target, UserCheck } from 'lucide-react';
import { AnimatedSection, AnimatedItem } from '../ui/AnimatedSection';

const services = [
  {
    title: "Signature Detail",
    icon: <Droplets className="w-8 h-8" />,
    desc: "A exhaustive 24-step cleaning process targeting every crevice of your vehicle.",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Ceramic Pro",
    icon: <ShieldCheck className="w-8 h-8" />,
    desc: "Long-lasting surface protection that repels water, dirt, and light scratches.",
    image: "https://images.unsplash.com/photo-1714434087918-4b9abedef3c6?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    title: "Elite Restoration",
    icon: <Target className="w-8 h-8" />,
    desc: "Returning vintage and performance cars to original showroom standards.",
    image: "https://images.unsplash.com/photo-1755799187906-26fdd7f13234?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export function Services() {
  return (
    <AnimatedSection className="py-32 px-6 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <AnimatedItem className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-xl">
            <span className="text-cinematic mb-4 block">Core Services</span>
            <h2 className="text-5xl md:text-7xl text-sharp">Masters of <span className="italic opacity-50">Reflection</span></h2>
          </div>
          <div className="max-w-xs text-sm opacity-50 leading-relaxed pb-2">
            Every vehicle at FIT3 undergoes a surgical level of attention. We don't just wash; we preserve.
          </div>
        </AnimatedItem>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedItem key={i}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="group relative h-[600px] overflow-hidden rounded-3xl"
              >
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <div className="mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 text-white/80">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-medium mb-4">{service.title}</h3>
                  <p className="text-sm opacity-0 group-hover:opacity-60 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <div className="border-t border-white/20 pt-6 flex justify-between items-center overflow-hidden">
                    <span className="text-xs uppercase tracking-widest font-bold">Standard: Elite</span>
                    <div className="w-8 h-[1px] bg-white transform translate-x-12 group-hover:translate-x-0 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

export function Packages() {
  return (
    <AnimatedSection className="py-32 px-6 bg-bg border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <AnimatedItem className="mb-24 text-center">
          <span className="text-cinematic mb-4 block">Care Packages</span>
          <h2 className="text-5xl md:text-8xl text-sharp italic opacity-80">Pricing Architecture</h2>
        </AnimatedItem>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Package 1: Large Asymmetrical */}
          <AnimatedItem className="md:col-span-7">
            <div className="card-neumorphic p-12 h-full flex flex-col justify-between group cursor-pointer hover:bg-white/10 transition-colors">
              <div>
                <div className="flex justify-between items-center mb-12">
                  <h4 className="text-cinematic opacity-100 text-white">Advanced Series</h4>
                  <div className="glass-pill">Professional Spec</div>
                </div>
                <h3 className="text-6xl text-sharp mb-8 transition-transform group-hover:translate-x-2">Ultimate <br/>Restoration</h3>
                <ul className="space-y-4 text-sm opacity-60 mb-12">
                  <li>• 3-Stage Paint Correction</li>
                  <li>• Interior Deep Sanitization</li>
                  <li>• Glass & Plastic Shield</li>
                  <li>• Engine Bay Grooming</li>
                </ul>
              </div>
              <div className="flex justify-between items-end border-t border-white/10 pt-12">
                <div className="text-4xl font-mono">$899 <span className="text-xs opacity-50 uppercase">Starting</span></div>
                <button className="text-xs font-bold uppercase tracking-widest border-b border-white/40 pb-1">Configure</button>
              </div>
            </div>
          </AnimatedItem>

          {/* Package 2: Smaller Side Panel */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <AnimatedItem className="flex-1">
              <div className="bg-white text-black p-12 rounded-[2.5rem] h-full flex flex-col justify-between group cursor-pointer">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 opacity-50">Essential Series</h4>
                  <h3 className="text-4xl font-medium mb-6">Concierge <br/>Detail</h3>
                  <p className="text-sm opacity-70 mb-8">Bi-weekly maintenance for vehicles that never stop shining.</p>
                </div>
                <div className="text-2xl font-mono">$149 <span className="text-[10px] opacity-40">Monthly</span></div>
              </div>
            </AnimatedItem>

            <AnimatedItem className="flex-1">
              <div className="card-neumorphic p-12 h-full flex flex-col justify-between border-white/20 group cursor-pointer hover:bg-white/10 transition-colors">
                 <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 opacity-50">Custom Series</h4>
                    <h3 className="text-4xl font-medium mb-6">Tailored <br/>Solution</h3>
                    <p className="text-sm opacity-40 mb-8">Unique requirements for fleet or collection management.</p>
                 </div>
                 <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                   Contact Sales <ShieldCheck className="w-4 h-4" />
                 </button>
              </div>
            </AnimatedItem>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export function BrandStory() {
  return (
    <AnimatedSection className="py-48 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0a0a0a] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div>
          <AnimatedItem>
            <span className="text-cinematic mb-6 block font-bold text-white opacity-100">Genesis & Mission</span>
            <h2 className="text-6xl md:text-8xl text-sharp mb-10 leading-[0.85]">FIT3: <br/><span className="italic opacity-30">Purity</span> <br/>by Design</h2>
          </AnimatedItem>
          
          <AnimatedItem>
            <p className="text-xl opacity-50 leading-relaxed mb-12">
              Founded in the pursuit of automotive perfection, FIT3 represents the intersection of chemical engineering and mechanical passion. 
              We believe that every car has a soul, and that soul is hidden beneath the surface of time and travel.
            </p>
          </AnimatedItem>

          <AnimatedItem className="grid grid-cols-2 gap-12">
            <div>
              <div className="text-4xl font-mono mb-2">99.9%</div>
              <div className="text-[10px] uppercase tracking-widest opacity-40">Contaminant Removal</div>
            </div>
            <div>
              <div className="text-4xl font-mono mb-2">24/7</div>
              <div className="text-[10px] uppercase tracking-widest opacity-40">Climate Controlled Care</div>
            </div>
          </AnimatedItem>
        </div>
      </div>
    </AnimatedSection>
  );
}

export function Testimonials() {
  const list = [
    { name: "Julian Rossi", role: "Collector", text: "The only facility I trust with my 1967 GT. Their attention to detail is bordering on clinical." },
    { name: "Elena Vance", role: "AMG Owner", text: "FIT3 isn't just a detailer; they're curators of your automotive investment." },
    { name: "Marcus Chen", role: "Racing Driver", text: "Precision at its finest. The ceramic coating they applied is purely phenomenal." }
  ];

  return (
    <AnimatedSection className="py-32 px-6 bg-bg flex items-center justify-center border-t border-white/5">
      <div className="max-w-7xl w-full">
        <div className="grid md:grid-cols-3 gap-16">
          {list.map((item, i) => (
            <AnimatedItem key={i} className="relative">
              <div className="text-6xl font-serif text-white/5 absolute -top-10 -left-6 uppercase select-none">Quality</div>
              <p className="text-lg opacity-60 italic mb-8 relative z-10 leading-relaxed">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-8 h-[1px] bg-white opacity-20" />
                <div>
                  <div className="text-sm font-bold tracking-widest uppercase">{item.name}</div>
                  <div className="text-[10px] opacity-30 uppercase">{item.role}</div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
