"use client";

import { motion } from "framer-motion";
import { LinkItem } from "@/lib/links-config";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";

interface LinkCardProps {
  link: LinkItem;
  index: number;
}

export default function LinkCard({ link, index }: LinkCardProps) {
  const IconComponent = Icons[link.icon as keyof typeof Icons] as any;

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative block p-4 rounded-2xl",
        "bg-white/80 dark:bg-gray-900/80",
        "backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50",
        "shadow-lg hover:shadow-xl",
        "transition-all duration-300",
        link.color
      )}
    >
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
            <IconComponent className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
            {link.name}
          </h3>
          {link.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
              {link.description}
            </p>
          )}
        </div>
        <div className="flex-shrink-0">
          <Icons.ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors" />
        </div>
      </div>
    </motion.a>
  );
}