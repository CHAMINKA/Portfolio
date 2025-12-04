# Component Breakdown

This document provides an overview of all components in the portfolio website.

## Core Layout Components

### Navigation (`components/Navigation.tsx`)
- **Purpose**: Main navigation bar with mobile menu
- **Features**:
  - Responsive design (mobile hamburger menu)
  - Active route highlighting with Framer Motion
  - Smooth scroll behavior
  - Accessible keyboard navigation
- **Props**: None (uses Next.js `usePathname` hook)
- **Dependencies**: `framer-motion`, `next/navigation`, `lucide-react`

### Footer (`components/Footer.tsx`)
- **Purpose**: Site footer with links and social media
- **Features**:
  - Social media links
  - Quick navigation links
  - Copyright information
- **Props**: None
- **Dependencies**: `lucide-react`

## Home Page Components

### Hero (`components/Hero.tsx`)
- **Purpose**: Full-screen hero section with animated introduction
- **Features**:
  - Animated headline with gradient text
  - Optional 3D background (React Three Fiber)
  - Call-to-action buttons
  - Scroll indicator
  - Respects `prefers-reduced-motion`
- **Props**: None
- **Dependencies**: `framer-motion`, `@react-three/fiber`, `@react-three/drei`, `lucide-react`

### FeaturedProjects (`components/FeaturedProjects.tsx`)
- **Purpose**: Showcase top 3 featured projects
- **Features**:
  - Responsive grid layout
  - Hover animations
  - Lazy-loaded images
  - Link to full projects page
- **Props**: None (uses data from `lib/data.ts`)
- **Dependencies**: `framer-motion`, `next/image`, `lucide-react`

### Skills (`components/Skills.tsx`)
- **Purpose**: Display skills and expertise
- **Features**:
  - Categorized skills with icons
  - Animated entrance
  - Responsive grid
- **Props**: None
- **Dependencies**: `framer-motion`, `lucide-react`

### CTA (`components/CTA.tsx`)
- **Purpose**: Call-to-action section
- **Features**:
  - Gradient background
  - Animated entrance
  - Link to contact page
- **Props**: None
- **Dependencies**: `framer-motion`, `lucide-react`

## Projects Components

### ProjectsGrid (`components/ProjectsGrid.tsx`)
- **Purpose**: Display all projects with filtering
- **Features**:
  - Category filtering
  - Responsive grid layout
  - Smooth transitions between filters
  - Project cards with hover effects
- **Props**: None (uses data from `lib/data.ts`)
- **Dependencies**: `framer-motion`, `next/image`, `lucide-react`

### ProjectGallery (`components/ProjectGallery.tsx`)
- **Purpose**: Image gallery for project case studies
- **Features**:
  - Lightbox functionality
  - Image navigation (prev/next)
  - Keyboard support (ESC to close)
  - Responsive grid
- **Props**: `images: string[]`
- **Dependencies**: `framer-motion`, `next/image`, `lucide-react`

## Contact Components

### ContactForm (`components/ContactForm.tsx`)
- **Purpose**: Contact form with validation
- **Features**:
  - Form validation
  - Honeypot spam protection
  - Loading states
  - Success/error messages
  - Accessible form labels
- **Props**: None
- **Dependencies**: `framer-motion`, `lucide-react`

## SEO Components

### StructuredData (`components/StructuredData.tsx`)
- **Purpose**: JSON-LD structured data for SEO
- **Features**:
  - Website schema
  - Project schema
  - Schema.org compliance
- **Props**: `type: "website" | "project"`, `project?: Project`
- **Dependencies**: None

## Page Components

### Home (`app/page.tsx`)
- **Purpose**: Homepage combining all hero sections
- **Sections**: Hero, FeaturedProjects, Skills, CTA

### Projects (`app/projects/page.tsx`)
- **Purpose**: Projects listing page
- **Features**: ProjectsGrid with filtering

### Project Detail (`app/projects/[slug]/page.tsx`)
- **Purpose**: Individual project case study
- **Features**:
  - Dynamic routing
  - Project metadata
  - Gallery
  - Tech stack
  - Challenges & solutions
  - Structured data

### About (`app/about/page.tsx`)
- **Purpose**: About page with bio and skills
- **Features**: Profile, skills, experience timeline

### Contact (`app/contact/page.tsx`)
- **Purpose**: Contact page
- **Features**: ContactForm component

### Blog (`app/blog/page.tsx`)
- **Purpose**: Blog listing page
- **Features**: Blog post cards with metadata

### Blog Post (`app/blog/[slug]/page.tsx`)
- **Purpose**: Individual blog post
- **Features**: Dynamic routing, markdown content

## Utility Files

### Types (`lib/types.ts`)
- **Purpose**: TypeScript type definitions
- **Exports**: `Project`, `BlogPost` interfaces

### Data (`lib/data.ts`)
- **Purpose**: Mock data for projects and blog posts
- **Exports**: `projects`, `categories`, `Category` type
- **Note**: In production, replace with CMS or markdown files

## API Routes

### Contact API (`app/api/contact/route.ts`)
- **Purpose**: Handle contact form submissions
- **Features**:
  - Input validation
  - Email validation
  - Spam protection
  - Error handling
- **Methods**: POST
- **Response**: JSON with success/error message

## Styling

### Global Styles (`app/globals.css`)
- **Purpose**: Global CSS and Tailwind directives
- **Features**:
  - CSS variables for theming
  - Dark mode support
  - Reduced motion support
  - Custom scrollbar
  - Utility classes

### Tailwind Config (`tailwind.config.ts`)
- **Purpose**: Tailwind CSS configuration
- **Features**:
  - Custom color palette
  - Custom animations
  - Font configuration
  - Content paths

## Component Patterns

### Animation Pattern
All components use Framer Motion with:
- `initial` - Starting state
- `animate` - End state
- `transition` - Animation timing
- `whileInView` - Trigger on scroll
- Respect for `prefers-reduced-motion`

### Accessibility Pattern
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Focus indicators
- Screen reader friendly

### Performance Pattern
- Lazy loading images
- Code splitting (automatic with Next.js)
- Optimized fonts
- Reduced bundle size

## Customization Guide

### Adding a New Component

1. Create file in `components/` directory
2. Export as named export
3. Import in page/component where needed
4. Follow existing patterns (TypeScript, Framer Motion, accessibility)

### Modifying Styles

1. Use Tailwind classes (preferred)
2. Add custom styles in `globals.css` if needed
3. Update `tailwind.config.ts` for new tokens

### Adding New Pages

1. Create directory in `app/`
2. Add `page.tsx` file
3. Export metadata for SEO
4. Add to navigation in `components/Navigation.tsx`
5. Update sitemap in `app/sitemap.ts`

---

For more details, see the [README.md](./README.md) file.

