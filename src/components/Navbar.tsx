'use client';

import { motion } from 'framer-motion';
import { Menu, X, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-6"
    >
      <div className="w-full max-w-5xl bg-background/40 backdrop-blur-xl border border-foreground/10 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 90 }}
            className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-xl"
          >
            S
          </motion.div>
          <span className="font-display text-xl font-bold tracking-tight hidden sm:block">Hotel Safar Inn</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <Link
                href={link.href}
                className="text-sm font-medium hover:text-accent transition-colors tracking-widest uppercase"
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4 text-xs font-mono text-muted-foreground border-l border-foreground/10 pl-6">
            <div className="flex items-center gap-1">
              <Phone size={14} className="text-accent" />
              <span>+91 Raipur</span>
            </div>
          </div>
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-24 left-4 right-4 bg-background/95 backdrop-blur-2xl border border-foreground/10 rounded-3xl p-8 flex flex-col gap-6 md:hidden shadow-2xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-display font-bold hover:text-accent"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-6 border-t border-foreground/10 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin size={20} className="text-accent" />
              <span>Raipur, Chhattisgarh</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Phone size={20} className="text-accent" />
              <span>Contact Us</span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
