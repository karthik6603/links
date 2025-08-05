export interface LinkItem {
  name: string;
  url: string;
  icon: string;
  category: 'social' | 'professional' | 'creative' | 'other';
  description?: string;
  color: string;
}

export const profileConfig = {
  name: "Your Name",
  title: "Full Stack Developer & Designer",
  bio: "Building beautiful digital experiences with modern technologies. Passionate about creating user-centric solutions.",
  avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&dpr=2",
  location: "San Francisco, CA",
  email: "hello@yourname.com"
};

export const socialLinks: LinkItem[] = [
  {
    name: "GitHub",
    url: "https://github.com/yourusername",
    icon: "Github",
    category: "professional",
    description: "Open source projects & code",
    color: "hover:bg-gray-100 dark:hover:bg-gray-800"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/yourusername",
    icon: "Linkedin",
    category: "professional", 
    description: "Professional network & career",
    color: "hover:bg-blue-50 dark:hover:bg-blue-900/20"
  },
  {
    name: "Twitter",
    url: "https://twitter.com/yourusername",
    icon: "Twitter",
    category: "social",
    description: "Thoughts, updates & tech talks",
    color: "hover:bg-sky-50 dark:hover:bg-sky-900/20"
  },
  {
    name: "Instagram", 
    url: "https://instagram.com/yourusername",
    icon: "Instagram",
    category: "social",
    description: "Visual stories & behind the scenes",
    color: "hover:bg-pink-50 dark:hover:bg-pink-900/20"
  },
  {
    name: "Portfolio",
    url: "https://yourportfolio.com",
    icon: "Globe",
    category: "professional",
    description: "Featured projects & case studies",
    color: "hover:bg-green-50 dark:hover:bg-green-900/20"
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@yourusername", 
    icon: "Youtube",
    category: "creative",
    description: "Tutorials & tech content",
    color: "hover:bg-red-50 dark:hover:bg-red-900/20"
  },
  {
    name: "Discord",
    url: "https://discord.gg/yourinvite",
    icon: "MessageCircle",
    category: "social",
    description: "Community & real-time chat",
    color: "hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
  },
  {
    name: "Dribbble",
    url: "https://dribbble.com/yourusername",
    icon: "Dribbble",
    category: "creative",
    description: "Design shots & inspiration",
    color: "hover:bg-purple-50 dark:hover:bg-purple-900/20"
  },
  {
    name: "Medium",
    url: "https://medium.com/@yourusername",
    icon: "BookOpen",
    category: "professional",
    description: "Articles & thought leadership",
    color: "hover:bg-yellow-50 dark:hover:bg-yellow-900/20"
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@yourusername",
    icon: "Music",
    category: "social", 
    description: "Short-form video content",
    color: "hover:bg-rose-50 dark:hover:bg-rose-900/20"
  },
  {
    name: "Telegram",
    url: "https://t.me/yourusername",
    icon: "Send",
    category: "social",
    description: "Direct messaging & updates",
    color: "hover:bg-cyan-50 dark:hover:bg-cyan-900/20"
  },
  {
    name: "Email",
    url: "mailto:hello@yourname.com",
    icon: "Mail",
    category: "professional",
    description: "Get in touch directly",
    color: "hover:bg-orange-50 dark:hover:bg-orange-900/20"
  }
];

export const categories = {
  social: { name: "Social", color: "text-blue-600" },
  professional: { name: "Professional", color: "text-green-600" },
  creative: { name: "Creative", color: "text-purple-600" },
  other: { name: "Other", color: "text-gray-600" }
};