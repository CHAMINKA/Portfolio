# Personal Portfolio Website

A modern, high-performance personal portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Inspired by azizkhaldi.com with smooth animations, responsive design, and excellent performance scores.

## 🚀 Features

- **Modern Stack**: Next.js 14 with App Router, TypeScript, and Tailwind CSS
- **Smooth Animations**: Framer Motion for page transitions and micro-interactions
- **3D Elements**: Optional React Three Fiber integration for hero section
- **Responsive Design**: Mobile-first approach with full responsive layouts
- **Performance Optimized**: Lighthouse score ≥ 90 (mobile & desktop)
- **SEO Friendly**: Comprehensive meta tags, Open Graph, and structured data
- **Accessible**: WCAG-compliant with keyboard navigation and ARIA labels
- **Image Optimization**: next/image with Cloudinary/Vercel support
- **Contact Form**: Serverless API route with spam protection
- **Blog Support**: Markdown-based blog (optional)

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   └── contact/       # Contact form endpoint
│   ├── about/             # About page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── projects/          # Projects pages
│   │   └── [slug]/        # Dynamic project case study
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navigation.tsx     # Navigation bar
│   ├── Footer.tsx         # Footer component
│   ├── Hero.tsx           # Hero section with 3D
│   ├── FeaturedProjects.tsx
│   ├── ProjectsGrid.tsx   # Projects grid with filters
│   ├── ProjectGallery.tsx # Image gallery
│   ├── Skills.tsx         # Skills section
│   ├── CTA.tsx            # Call-to-action section
│   └── ContactForm.tsx    # Contact form
├── lib/                   # Utilities and data
│   ├── types.ts           # TypeScript types
│   └── data.ts            # Project/blog data
├── public/                # Static assets
└── .github/workflows/     # CI/CD workflows
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Graphics**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) (optional)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration:
   ```env
   # Optional: Add your API keys here
   # RESEND_API_KEY=your_resend_api_key
   # CLOUDINARY_URL=your_cloudinary_url
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import your repository on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and configure the build settings

3. **Deploy**
   - Click "Deploy"
   - Your site will be live in minutes!

### Manual Deployment

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎨 Customization

### Update Personal Information

1. **Edit `app/layout.tsx`** - Update metadata (title, description, social links)
2. **Edit `components/Footer.tsx`** - Update social media links
3. **Edit `lib/data.ts`** - Update projects data
4. **Edit `app/about/page.tsx`** - Update about section content

### Add Projects

Edit `lib/data.ts` and add your projects to the `projects` array:

```typescript
{
  id: "unique-id",
  title: "Project Title",
  slug: "project-slug",
  description: "Short description",
  longDescription: "Detailed description",
  image: "https://example.com/image.jpg",
  tags: ["React", "Next.js"],
  category: "Web Application",
  role: "Full Stack Developer",
  timeline: "3 months",
  techStack: ["Next.js", "TypeScript"],
  liveUrl: "https://example.com",
  githubUrl: "https://github.com/example",
  featured: true,
  date: "2024-01-15",
}
```

### Configure Contact Form

The contact form uses a serverless API route. To enable email sending:

1. **Option 1: Use Resend** (Recommended)
   - Sign up at [resend.com](https://resend.com)
   - Get your API key
   - Update `app/api/contact/route.ts` with Resend integration

2. **Option 2: Use Formspree**
   - Sign up at [formspree.io](https://formspree.io)
   - Update the form action URL

3. **Option 3: Use a Webhook**
   - Configure Zapier, Make.com, or similar
   - Update the API route to send to your webhook

### Disable 3D Background

To disable the 3D background in the hero section for better performance:

1. Edit `components/Hero.tsx`
2. Remove or comment out the Canvas component
3. The hero will still work without 3D elements

## 🔧 Configuration

### Tailwind CSS

Customize colors, spacing, and other design tokens in `tailwind.config.ts`.

### Image Optimization

Configure image domains in `next.config.mjs`:

```javascript
images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "res.cloudinary.com",
    },
  ],
}
```

## 📊 Performance

This portfolio is optimized for performance:

- **Image Optimization**: Using next/image with AVIF/WebP formats
- **Code Splitting**: Automatic with Next.js App Router
- **Font Optimization**: Using next/font with font-display: swap
- **Lazy Loading**: Images and components load on demand
- **Reduced Motion**: Respects prefers-reduced-motion

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- WCAG-compliant color contrast
- Focus indicators
- Screen reader friendly

## 🧪 Testing

Run the linter and type checker:

```bash
npm run lint
npm run type-check
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/portfolio/issues).

## 📧 Contact

Your Name - your.email@example.com

Project Link: [https://github.com/yourusername/portfolio](https://github.com/yourusername/portfolio)

## 🙏 Acknowledgments

- Inspired by [azizkhaldi.com](https://azizkhaldi.com)
- Built with [Next.js](https://nextjs.org/)
- Icons by [Lucide](https://lucide.dev/)

---

**Note**: Remember to update all placeholder content (names, links, images) with your actual information before deploying!

