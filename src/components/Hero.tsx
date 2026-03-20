'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <div className="flex items-center gap-2 px-4 py-2 bg-foreground/5 backdrop-blur-md rounded-full border border-foreground/10 text-accent">
            <Star size={16} fill="currentColor" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase">Premium Dining Experience</span>
            <Star size={16} fill="currentColor" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-tight mb-8"
        >
          Hotel <span className="text-accent">Safar</span> Inn
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground font-body leading-relaxed mb-12"
        >
          A journey through taste and tradition in the heart of Chhattisgarh.
          Where every meal is a destination and every flavor tells a story.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-accent text-accent-foreground font-bold rounded-full flex items-center gap-3 group transition-shadow hover:shadow-[0_0_30px_rgba(245,166,35,0.4)]"
          >
            Explore Menu
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border border-foreground/20 font-bold rounded-full hover:bg-foreground/5 transition-colors"
          >
            Our Story
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 hidden lg:block"
      >
        <div className="w-40 h-40 border-2 border-accent/20 rounded-2xl rotate-12 flex items-center justify-center">
          <div className="w-32 h-32 border border-accent/10 rounded-xl" />
        </div>
      </motion.div>
    </section>
  );
}
