'use client';

import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, Phone, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground/5 border-t border-foreground/10 py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <div className="flex items-center gap-3 mb-8">
               <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-2xl">S</div>
               <span className="font-display text-3xl font-bold tracking-tight">Hotel Safar Inn</span>
            </div>
            <p className="max-w-md text-muted-foreground leading-relaxed mb-8">
              Embark on a culinary journey that celebrates the rich heritage of Chhattisgarh. We combine local ingredients with global techniques to create unforgettable dining moments.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: '#F5A623' }}
                  className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <h4 className="font-display text-xl font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-muted-foreground">
                {['Home', 'About Us', 'Our Menu', 'Contact', 'Reservations'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-accent transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-xl font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-accent" />
                  <span>+91 771 234 5678</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-accent" />
                  <span>info@hotelsafarinn.com</span>
                </li>
                <li className="flex items-start gap-3">
                   <div className="pt-1"><Heart size={18} className="text-accent" /></div>
                   <span>Proudly serving the Raipur community since 2010.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <p>© 2024 Hotel Safar Inn. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
