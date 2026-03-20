"use client";

import { MapPin, Phone, Mail, Clock, Move } from "lucide-react";
import AnimatedReveal from "./AnimatedReveal";

export default function Map() {
  const address = "7J32+7GM, Koteshwar Nagar, Kota, Raipur, Chhattisgarh 492010";

  return (
    <section id="location" className="py-24 bg-midnight relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-20 items-center">

        <div className="space-y-12">
          <AnimatedReveal>
            <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs font-bold">Contact & Location</span>
            <h2 className="text-5xl md:text-7xl font-serif italic mt-4 text-paper mb-8 leading-[1.1]">Where We Meet</h2>
            <p className="text-paper/60 font-sans text-lg max-w-md leading-relaxed">
              Nestled in the heart of Raipur, we offer a sanctuary for culinary explorers and seekers of refined taste.
            </p>
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <AnimatedReveal delay={0.1} className="flex gap-4">
              <MapPin className="text-secondary shrink-0" size={24} />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-secondary mb-2">Our Home</h4>
                <p className="text-paper/80 font-sans leading-relaxed text-sm">
                  {address}
                </p>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.2} className="flex gap-4">
              <Clock className="text-secondary shrink-0" size={24} />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-secondary mb-2">Dining Hours</h4>
                <p className="text-paper/80 font-sans leading-relaxed text-sm">
                  Mon – Sun: 12 PM – 11 PM<br />
                  Last Seating: 10:15 PM
                </p>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.3} className="flex gap-4">
              <Phone className="text-secondary shrink-0" size={24} />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-secondary mb-2">Inquiries</h4>
                <p className="text-paper/80 font-sans leading-relaxed text-sm">
                  +91 987 654 3210<br />
                  hello@safarinraipur.com
                </p>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.4} className="flex gap-4">
              <Mail className="text-secondary shrink-0" size={24} />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest text-secondary mb-2">Reservations</h4>
                <p className="text-paper/80 font-sans leading-relaxed text-sm">
                  Online Booking Only<br />
                  book@safarinraipur.com
                </p>
              </div>
            </AnimatedReveal>
          </div>
        </div>

        {/* Map Container with Two-Finger Interaction */}
        <AnimatedReveal delay={0.5} className="relative group/map map-container h-[600px] w-full bg-charcoal border border-white/5 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.368817293527!2d81.6062776!3d21.2568603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28de431d102f83%3A0xc3b54437a3f768b7!2sHotel%20Safar%20Inn!5e0!3m2!1sen!2sin!4v1710920000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(1) invert(0.9) brightness(0.8) contrast(1.2)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="pointer-events-auto md:pointer-events-none md:group-hover/map:pointer-events-auto transition-opacity duration-300"
          />

          {/* Overlay for Mobile Scrolling */}
          <div className="absolute inset-0 two-finger-overlay flex md:hidden pointer-events-none transition-opacity duration-300">
             <div className="bg-midnight/60 px-6 py-4 border border-white/10 flex items-center gap-3">
                <Move className="text-primary w-5 h-5 animate-pulse" />
                <span className="font-sans text-xs tracking-widest uppercase font-bold text-paper">Use two fingers to move the map</span>
             </div>
          </div>
        </AnimatedReveal>

      </div>
    </section>
  );
}
