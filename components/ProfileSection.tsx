"use client";

import { motion } from "framer-motion";
import { profileConfig } from "@/lib/links-config";
import { MapPin, Mail } from "lucide-react";

export default function ProfileSection() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center space-y-6 mb-12"
    >
      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative mx-auto w-32 h-32 md:w-40 md:h-40"
      >
        <div className="w-full h-full rounded-full overflow-hidden ring-4 ring-white/50 dark:ring-gray-700/50 shadow-2xl">
          <img
            src={profileConfig.avatar}
            alt={profileConfig.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-white/20 dark:from-transparent dark:via-gray-800/10 dark:to-gray-700/20"></div>
      </motion.div>

      {/* Name & Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-2"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
          {profileConfig.name}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium">
          {profileConfig.title}
        </p>
      </motion.div>

      {/* Bio */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed"
      >
        {profileConfig.bio}
      </motion.p>

      {/* Location & Email */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-600 dark:text-gray-400"
      >
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span>{profileConfig.location}</span>
        </div>
        <div className="hidden sm:block w-1 h-1 bg-gray-400 rounded-full"></div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          <span>{profileConfig.email}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}