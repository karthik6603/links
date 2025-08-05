"use client";

import { motion } from "framer-motion";
import ProfileSection from "@/components/ProfileSection";
import LinksGrid from "@/components/LinksGrid";
import BackgroundPattern from "@/components/BackgroundPattern";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <BackgroundPattern />
      
      <div className="relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <ProfileSection />
          <LinksGrid />
          
          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2 }}
            className="mt-20 pt-8 border-t border-gray-200/50 dark:border-gray-700/50 text-center"
          >
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Made with ❤️ using Next.js, Tailwind CSS & Framer Motion
            </p>
          </motion.footer>
        </div>
      </div>
    </main>
  );
}