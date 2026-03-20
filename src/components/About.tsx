'use client';

import { motion } from 'framer-motion';
import { Utensils, Award, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="aspect-[4/5] bg-secondary/20 rounded-[3rem] overflow-hidden border border-foreground/5 relative group">
                   <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                   <div className="absolute bottom-6 left-6 font-display text-2xl font-bold">Local Roots</div>
                </div>
                <div className="aspect-square bg-accent/20 rounded-[3rem] overflow-hidden border border-foreground/5 relative group">
                   <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                   <div className="absolute bottom-6 left-6 font-display text-2xl font-bold">Fine Dining</div>
                </div>
              </div>
              <div className="pt-12 space-y-6">
                <div className="aspect-square bg-foreground/5 rounded-[3rem] overflow-hidden border border-foreground/5 relative group">
                   <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                   <div className="absolute bottom-6 left-6 font-display text-2xl font-bold">Exotic Spices</div>
                </div>
                <div className="aspect-[4/5] bg-secondary/10 rounded-[3rem] overflow-hidden border border-foreground/5 relative group">
                   <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                   <div className="absolute bottom-6 left-6 font-display text-2xl font-bold">Heritage</div>
                </div>
              </div>
            </div>
            {/* Float Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-background border-4 border-accent rounded-full flex items-center justify-center p-6 text-center shadow-2xl z-10"
            >
              <p className="font-display font-bold leading-tight">Est. in <br/> Raipur</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Where Every Meal is a <span className="text-accent underline decoration-secondary underline-offset-8">Carefully Crafted</span> Journey.
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Located in Koteshwar Nagar, Kota, Raipur, Hotel Safar Inn is more than just a restaurant—it&apos;s a tribute to the diverse culinary landscape of Chhattisgarh. Our chefs blend traditional techniques with modern innovation to bring you flavors that resonate with the soul.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Utensils className="text-accent" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Artisan Kitchen</h4>
                  <p className="text-sm text-muted-foreground">Hand-picked spices and locally sourced organic ingredients.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center shrink-0">
                  <Award className="text-secondary" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Award Winning</h4>
                  <p className="text-sm text-muted-foreground">Voted best fine-dining experience in the Raipur region.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-foreground/5 rounded-[2rem] border border-foreground/10 flex items-center gap-6">
                <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center shrink-0 border border-foreground/10">
                    <Clock className="text-accent" />
                </div>
                <div>
                    <p className="font-bold">Opening Hours</p>
                    <p className="text-sm text-muted-foreground">Mon - Sun: 11:00 AM - 11:00 PM</p>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
