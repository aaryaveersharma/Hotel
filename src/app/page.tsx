import Navbar from "@/components/Navbar";
import Menu from "@/components/Menu";
import Map from "@/components/Map";
import AnimatedReveal from "@/components/AnimatedReveal";
import { ArrowRight, Star, Wine, Compass } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Visuals */}
        <div className="absolute inset-0 bg-midnight z-0">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-midnight/50 to-midnight z-10" />
           {/* Abstract Decorative Elements */}
           <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] animate-pulse duration-[10s]" />
           <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] animate-pulse duration-[15s]" />
        </div>

        <div className="relative z-20 text-center max-w-6xl mx-auto px-6">
          <AnimatedReveal delay={0.2}>
            <span className="text-primary font-sans tracking-[0.5em] uppercase text-xs font-bold flex items-center justify-center gap-3 mb-6">
              <Star size={14} className="fill-primary" />
              Exquisite Dining in Raipur
              <Star size={14} className="fill-primary" />
            </span>
          </AnimatedReveal>

          <AnimatedReveal delay={0.4} duration={1.2}>
            <h1 className="text-6xl md:text-[8rem] lg:text-[10rem] font-serif font-bold text-paper italic leading-[0.9] tracking-tight">
              Hotel Safar <br />
              <span className="text-transparent border-t-0 bg-clip-text bg-gradient-to-r from-primary to-secondary">Inn.</span>
            </h1>
          </AnimatedReveal>

          <AnimatedReveal delay={0.6} duration={1}>
            <p className="mt-12 text-paper/60 font-sans text-xl md:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
              Where every meal is a <span className="text-paper italic underline decoration-primary decoration-2 underline-offset-8">journey</span> through the finest spices of India.
            </p>
          </AnimatedReveal>

          <AnimatedReveal delay={0.8}>
            <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8">
              <Link
                href="#menu"
                className="group relative px-10 py-5 bg-primary text-midnight font-bold tracking-[0.2em] uppercase text-sm hover:scale-105 transition-all duration-500 rounded-none shadow-[0_0_50px_-10px_rgba(245,166,35,0.3)] overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Explore Menu <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
              </Link>
              <Link
                href="#location"
                className="font-sans text-paper/70 tracking-[0.2em] uppercase text-xs font-bold hover:text-secondary transition-colors duration-300 flex items-center gap-3"
              >
                Visit Us in Raipur
              </Link>
            </div>
          </AnimatedReveal>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
           <div className="w-[1px] h-20 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
           <span className="text-[10px] tracking-[0.5em] uppercase text-paper/30 vertical-text">Scroll</span>
        </div>
      </section>

      {/* About Section - Safar (The Journey) */}
      <section id="safar" className="py-32 bg-midnight relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <AnimatedReveal>
              <div className="relative aspect-[4/5] bg-charcoal border border-white/5 p-4 overflow-hidden group">
                 {/* Placeholder for high-end food photography */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-charcoal via-transparent to-transparent z-10" />
                 <div className="w-full h-full bg-[#1e1e1e] flex items-center justify-center">
                    <Compass className="w-32 h-32 text-secondary/20 animate-spin-slow" />
                 </div>
                 <div className="absolute bottom-10 left-10 z-20">
                    <h4 className="text-secondary font-serif text-3xl italic">Raipur&apos;s Hidden Gem</h4>
                    <p className="text-paper/40 font-sans text-sm tracking-widest uppercase mt-2">ESTD. 2024</p>
                 </div>
              </div>
            </AnimatedReveal>
            {/* Secondary Image Placeholder */}
            <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square bg-charcoal border border-white/10 hidden md:block overflow-hidden shadow-2xl">
               <div className="w-full h-full bg-[#222] flex items-center justify-center p-8">
                  <Wine className="w-20 h-20 text-primary/30" />
               </div>
            </div>
          </div>

          <div className="space-y-10">
            <AnimatedReveal>
              <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs font-bold">The Narrative</span>
              <h2 className="text-5xl md:text-7xl font-serif italic mt-6 text-paper leading-[1.1]">The Journey of <br />Refined Taste</h2>
            </AnimatedReveal>

            <AnimatedReveal delay={0.2}>
              <p className="text-paper/70 font-sans text-lg md:text-xl leading-relaxed max-w-xl">
                &apos;Safar&apos; means journey, and at Hotel Safar Inn, we invite you on an odyssey through the heart of Indian culinary traditions. We don&apos;t just serve meals; we curate moments of discovery.
              </p>
            </AnimatedReveal>

            <AnimatedReveal delay={0.3}>
              <div className="grid grid-cols-2 gap-10">
                <div>
                   <h4 className="text-secondary font-serif text-3xl italic">01.</h4>
                   <h5 className="font-sans font-bold tracking-widest uppercase text-paper text-xs mt-2">Authentic Heritage</h5>
                   <p className="text-paper/40 text-sm mt-3 leading-relaxed">Preserving recipes passed down through generations with a modern Raipur twist.</p>
                </div>
                <div>
                   <h4 className="text-secondary font-serif text-3xl italic">02.</h4>
                   <h5 className="font-sans font-bold tracking-widest uppercase text-paper text-xs mt-2">Artisan Sourcing</h5>
                   <p className="text-paper/40 text-sm mt-3 leading-relaxed">Partnering with local farmers to bring the freshest ingredients to your table.</p>
                </div>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.4}>
              <Link href="#menu" className="inline-flex items-center gap-4 text-paper group border-b border-primary pb-2 font-bold tracking-widest uppercase text-xs">
                 Discover the story behind our spices
                 <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <Menu />

      {/* Map & Contact Section */}
      <Map />

      {/* Footer */}
      <footer id="contact" className="py-20 bg-charcoal border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <AnimatedReveal>
            <h2 className="text-3xl font-serif italic text-paper mb-10">Hotel Safar <span className="text-primary">Inn</span></h2>
            <div className="flex flex-wrap justify-center gap-10 mb-16">
              {["Instagram", "Facebook", "Twitter", "YouTube"].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="font-sans text-paper/40 tracking-[0.2em] uppercase text-xs font-bold hover:text-primary transition-colors"
                >
                  {social}
                </Link>
              ))}
            </div>
            <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
               <p className="text-paper/30 text-[10px] tracking-widest uppercase">
                  © 2024 Hotel Safar Inn. Raipur, India.
               </p>
               <div className="flex gap-10">
                 <Link href="#" className="text-paper/30 text-[10px] tracking-widest uppercase hover:text-paper">Privacy Policy</Link>
                 <Link href="#" className="text-paper/30 text-[10px] tracking-widest uppercase hover:text-paper">Terms of Service</Link>
               </div>
            </div>
          </AnimatedReveal>
        </div>
      </footer>
    </main>
  );
}
