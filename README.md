# Modern Social Links Hub 🚀

A beautiful, responsive single-page website to showcase all your social media and professional links. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Modern Design**: Glassmorphism effects with smooth animations
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Easy Management**: Simple configuration file for all links
- **Performance Optimized**: Fast loading with Next.js static export
- **SEO Ready**: Meta tags and Open Graph configured
- **Accessible**: WCAG compliant with proper contrast ratios

## 🛠️ Tech Stack

- **Framework**: Next.js 13 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Netlify (static export)

## 🚀 Quick Start

### 1. Customize Your Profile

Edit `lib/links-config.ts` to update your information:

```typescript
export const profileConfig = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio description",
  avatar: "your-profile-image-url",
  location: "Your Location",
  email: "your-email@domain.com"
};
```

### 2. Add/Update Links

In the same file, modify the `socialLinks` array:

```typescript
{
  name: "Platform Name",
  url: "https://your-profile-url",
  icon: "IconName", // From Lucide React
  category: "social" | "professional" | "creative" | "other",
  description: "Brief description",
  color: "hover:bg-color-class" // Tailwind hover class
}
```

### 3. Available Icons

Use any icon from [Lucide React](https://lucide.dev/icons/):
- `Github`, `Linkedin`, `Twitter`, `Instagram`
- `Globe`, `Mail`, `Youtube`, `MessageCircle`
- `BookOpen`, `Music`, `Send`, `Dribbble`
- And many more...

### 4. Categories

Organize links into categories:
- **social**: Personal social media
- **professional**: Work-related platforms
- **creative**: Design and creative platforms  
- **other**: Miscellaneous links

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🎨 Customization

### Colors & Theme

1. **Tailwind Colors**: Modify colors in `tailwind.config.ts`
2. **CSS Variables**: Update theme colors in `app/globals.css`
3. **Link Colors**: Change hover colors in `links-config.ts`

### Animations

Customize animations in component files:
- **ProfileSection.tsx**: Profile animations
- **LinkCard.tsx**: Individual link animations
- **LinksGrid.tsx**: Grid container animations

### Background

Edit `BackgroundPattern.tsx` to change:
- Gradient colors
- Animated orbs
- Grid pattern opacity

## 🚀 Deployment

### Method 1: Netlify (Recommended)

1. Push your code to GitHub
2. Connect your repo to Netlify
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy!

### Method 2: Manual Build

```bash
npm run build
```

Upload the `out` folder to any static hosting provider.

## 📁 Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BackgroundPattern.tsx
│   ├── LinkCard.tsx
│   ├── LinksGrid.tsx
│   └── ProfileSection.tsx
├── lib/
│   ├── links-config.ts
│   └── utils.ts
└── public/
```

## 🔧 Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run start
```

## 📈 Performance Tips

1. **Images**: Use optimized images (WebP format recommended)
2. **Links**: Keep to 15-20 links max for best performance
3. **Icons**: Only import icons you actually use
4. **Animations**: Reduce motion for users who prefer it

## 🆘 Common Issues

### Links Not Working
- Ensure URLs start with `https://`
- Check for typos in the configuration file

### Icons Not Showing
- Verify icon names match Lucide React exactly
- Check the import in `LinkCard.tsx`

### Styling Issues  
- Clear browser cache
- Check Tailwind class names
- Verify CSS custom properties

## 📄 License

MIT License - feel free to use this for personal or commercial projects!

## 🙏 Credits

- **Design Inspiration**: Modern glassmorphism trends
- **Icons**: [Lucide React](https://lucide.dev)
- **Animations**: [Framer Motion](https://framer.com/motion)
- **Framework**: [Next.js](https://nextjs.org)

---

Made with ❤️ by [Your Name]