"use client";

import { motion } from "framer-motion";
import AnimatedReveal from "./AnimatedReveal";

const menuItems = [
  {
    category: "Small Plates",
    items: [
      { name: "Saffron Spiced Shrimp", price: "₹850", description: "Grilled tiger prawns with a hint of local Raipur spices." },
      { name: "Crispy Okra Fries", price: "₹420", description: "Thinly sliced, batter-fried okra with tangy chaat masala." },
      { name: "Paneer Tikka Angara", price: "₹580", description: "Smoky cottage cheese cubes marinated in fiery red chilies." },
    ],
  },
  {
    category: "Main Courses",
    items: [
      { name: "Butter Chicken Safar Style", price: "₹720", description: "Our signature velvet curry with succulent tandoori chicken." },
      { name: "Daal Maharani", price: "₹450", description: "Slow-cooked black lentils with white butter and cream." },
      { name: "Raipur Mutton Curry", price: "₹890", description: "Traditional Chhattisgarhi style mutton, slow-braised for 6 hours." },
      { name: "Kashmiri Pulao", price: "₹520", description: "Fragrant basmati rice with dry fruits and saffron." },
    ],
  },
  {
    category: "Desserts",
    items: [
      { name: "Rose Petal Gulkand", price: "₹380", description: "Creamy artisanal kulfi with house-made rose petal preserve." },
      { name: "Gulab Jamun Flambé", price: "₹450", description: "Hot syrup-soaked dumplings flambéed with aged brandy." },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-charcoal relative overflow-hidden">
      {/* Decorative Gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <AnimatedReveal className="text-center mb-16">
          <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs font-bold">The Collection</span>
          <h2 className="text-5xl md:text-7xl font-serif italic mt-4 text-paper">A Journey through Flavors</h2>
        </AnimatedReveal>

        <div className="space-y-20">
          {menuItems.map((section, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-start">
              <AnimatedReveal delay={idx * 0.1} className="sticky top-24">
                <h3 className="text-3xl font-serif text-secondary border-b border-white/10 pb-4 inline-block md:block mb-8 md:mb-0">
                  {section.category}
                </h3>
              </AnimatedReveal>

              <div className="grid grid-cols-1 gap-12">
                {section.items.map((item, i) => (
                  <AnimatedReveal key={i} delay={(idx + i) * 0.05} className="group">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-xl md:text-2xl font-serif text-paper group-hover:text-primary transition-colors duration-300">
                        {item.name}
                      </h4>
                      <div className="flex-1 mx-4 border-b border-white/10 border-dotted" />
                      <span className="text-xl font-sans text-secondary font-bold italic">{item.price}</span>
                    </div>
                    <p className="text-paper/50 font-sans text-sm md:text-base leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </AnimatedReveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        <AnimatedReveal className="mt-20 text-center">
          <p className="text-paper/40 italic font-serif text-sm">
            * All prices are subject to local taxes and service charge.
          </p>
        </AnimatedReveal>
      </div>
    </section>
  );
}
