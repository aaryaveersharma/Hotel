'use client';

import { motion } from 'framer-motion';
import { MapPin, Info } from 'lucide-react';

export default function Map() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/3"
          >
            <h2 className="text-4xl font-display font-bold mb-8">Find Your <span className="text-accent italic">Way</span></h2>
            <div className="space-y-6">
              <div className="p-8 bg-foreground/5 rounded-3xl border border-foreground/10">
                <MapPin className="text-accent mb-4" size={32} />
                <h4 className="text-xl font-bold mb-2">Location</h4>
                <p className="text-muted-foreground leading-relaxed">
                  7J32+7GM, Koteshwar Nagar, Kota, <br />
                  Raipur, Chhattisgarh 492010
                </p>
              </div>

              <div className="p-6 bg-accent/10 rounded-3xl border border-accent/20 flex gap-4 items-center">
                 <Info className="text-accent shrink-0" size={20} />
                 <p className="text-sm">
                    <strong>Note:</strong> Use two fingers to move the map on mobile devices.
                 </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-2/3 aspect-video bg-foreground/5 rounded-[3rem] border border-foreground/10 overflow-hidden shadow-2xl relative"
          >
            {/* Google Maps Embed with pointer-events handled for mobile */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5241038596045!2d81.5976214!3d21.2507204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd856f707f43%3A0xe530a6c0b3687391!2sHotel%20Safar%20Inn!5e0!3m2!1sen!2sin!4v1711234567890!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Safar Inn Location"
              className="grayscale contrast-125 opacity-80"
            />
            {/* Mobile Interaction Overlay - This is a common pattern to force two-finger scroll */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-background/20 opacity-0 hover:opacity-100 md:hidden transition-opacity">
               <div className="bg-background/80 backdrop-blur-md px-6 py-3 rounded-full border border-foreground/10 text-xs font-bold uppercase tracking-widest">
                  Use two fingers to move
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
