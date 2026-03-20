"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["Signature", "Main Course", "Appetizers", "Desserts"];

const menuItems = [
  {
    name: "Safari Special Thali",
    price: "₹450",
    description: "A complete journey through local flavors with 12 traditional items.",
    category: "Signature",
    recommended: true
  },
  {
    name: "Golden Saffron Biryani",
    price: "₹380",
    description: "Long-grain basmati infused with premium saffron and tender slow-cooked meat.",
    category: "Signature",
    recommended: true
  },
  {
    name: "Tandoori Forest Platter",
    price: "₹520",
    description: "Assorted kebabs marinated in secret spices and charred to perfection.",
    category: "Signature",
    recommended: true
  },
  {
    name: "Raipur Mutton Curry",
    price: "₹420",
    description: "A spicy, rich gravy cooked with local spices and tender mutton pieces.",
    category: "Main Course"
  },
  {
    name: "Paneer Lababdar",
    price: "₹320",
    description: "Cubes of cottage cheese in a creamy tomato and onion gravy.",
    category: "Main Course"
  },
  {
    name: "Dal Tadka",
    price: "₹240",
    description: "Yellow lentils tempered with cumin, garlic, and red chilies.",
    category: "Main Course"
  },
  {
    name: "Crispy Corn Kernels",
    price: "₹180",
    description: "Golden fried corn tossed with lime and green chilies.",
    category: "Appetizers"
  },
  {
    name: "Chicken Tikka",
    price: "₹310",
    description: "Boneless chicken pieces marinated in yogurt and spices.",
    category: "Appetizers"
  },
  {
    name: "Angoori Gulab Jamun",
    price: "₹160",
    description: "Small milk dumplings soaked in cardamom flavored sugar syrup.",
    category: "Desserts"
  },
  {
    name: "Saffron Phirni",
    price: "₹180",
    description: "Traditional rice pudding flavored with saffron and topped with nuts.",
    category: "Desserts"
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Signature");

  return (
    <section id="menu" className="py-24 bg-[#0B1215] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-serif text-white mb-4"
          >
            Culinary <span className="text-[#F5A623] italic">Odyssey</span>
          </motion.h2>
          <div className="w-24 h-1 bg-[#F5A623] mx-auto"></div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#F5A623] text-[#0B1215] shadow-lg shadow-[#F5A623]/20"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems.filter(item => item.category === activeCategory).map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              key={item.name}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-[#F5A623]/30 transition-colors group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-serif text-white group-hover:text-[#F5A623] transition-colors">
                  {item.name}
                </h3>
                <span className="text-[#F5A623] font-bold text-xl">{item.price}</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                {item.description}
              </p>
              {item.recommended && (
                <span className="text-[10px] tracking-widest uppercase font-bold text-[#F5A623] border border-[#F5A623]/30 px-2 py-1 rounded">
                  Chef Recommended
                </span>
              )}
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-12 text-center text-sm text-gray-400 italic font-medium">
          &quot;Prices are inclusive of taxes. Our ingredients are locally sourced
          from the lush fields of Chhattisgarh to ensure the freshest experience.&quot;
        </p>
      </div>
    </section>
  );
}
