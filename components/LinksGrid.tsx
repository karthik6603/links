"use client";

import { motion } from "framer-motion";
import { socialLinks, categories } from "@/lib/links-config";
import LinkCard from "./LinkCard";

export default function LinksGrid() {
  const groupedLinks = socialLinks.reduce((acc, link) => {
    if (!acc[link.category]) {
      acc[link.category] = [];
    }
    acc[link.category].push(link);
    return acc;
  }, {} as Record<string, typeof socialLinks>);

  return (
    <div className="space-y-12">
      {Object.entries(groupedLinks).map(([category, links], categoryIndex) => (
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.6, 
            delay: categoryIndex * 0.2 + 1,
            ease: "easeOut"
          }}
          className="space-y-6"
        >
          <div className="text-center">
            <h2 className={`text-2xl font-bold ${categories[category as keyof typeof categories].color} mb-2`}>
              {categories[category as keyof typeof categories].name}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-transparent via-current to-transparent mx-auto opacity-50"></div>
          </div>
          
          <div className="grid gap-4 md:gap-6">
            {links.map((link, index) => (
              <LinkCard 
                key={link.name} 
                link={link} 
                index={categoryIndex * 4 + index} 
              />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}