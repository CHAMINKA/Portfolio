# Folder Structure

Complete folder structure of the portfolio website:

```
MyPortfolio/
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI/CD workflow
│
├── app/                           # Next.js App Router
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   │
│   ├── about/
│   │   └── page.tsx              # About page
│   │
│   ├── blog/
│   │   ├── [slug]/
│   │   │   └── page.tsx          # Dynamic blog post page
│   │   └── page.tsx              # Blog listing page
│   │
│   ├── contact/
│   │   └── page.tsx              # Contact page
│   │
│   ├── projects/
│   │   ├── [slug]/
│   │   │   └── page.tsx          # Dynamic project case study
│   │   └── page.tsx              # Projects listing page
│   │
│   ├── layout.tsx                # Root layout with metadata
│   ├── page.tsx                  # Home page
│   ├── globals.css               # Global styles
│   ├── not-found.tsx             # 404 page
│   ├── robots.ts                 # Robots.txt generator
│   └── sitemap.ts                # Sitemap generator
│
├── components/                    # React components
│   ├── Navigation.tsx            # Navigation bar
│   ├── Footer.tsx                # Footer component
│   ├── Hero.tsx                  # Hero section with 3D
│   ├── FeaturedProjects.tsx      # Featured projects section
│   ├── ProjectsGrid.tsx          # Projects grid with filters
│   ├── ProjectGallery.tsx        # Image gallery component
│   ├── Skills.tsx                # Skills section
│   ├── CTA.tsx                   # Call-to-action section
│   ├── ContactForm.tsx           # Contact form component
│   └── StructuredData.tsx        # SEO structured data
│
├── lib/                          # Utilities and data
│   ├── types.ts                  # TypeScript type definitions
│   └── data.ts                   # Mock data (projects, blog posts)
│
├── public/                       # Static assets
│   ├── og-image.jpg             # Open Graph image (add your own)
│   └── resume.pdf               # Resume file (add your own)
│
├── .env.example                  # Environment variables template
├── .eslintrc.json                # ESLint configuration
├── .gitignore                    # Git ignore rules
├── COMPONENT_BREAKDOWN.md        # Component documentation
├── DEPLOYMENT.md                 # Deployment guide
├── FOLDER_STRUCTURE.md           # This file
├── next.config.mjs               # Next.js configuration
├── package.json                  # Dependencies and scripts
├── postcss.config.mjs            # PostCSS configuration
├── README.md                     # Main documentation
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── vercel.json                   # Vercel deployment config
```

## Key Directories

### `/app`
Next.js 14 App Router directory. Each subdirectory represents a route:
- `page.tsx` - Page component
- `layout.tsx` - Layout component (inherited)
- `[slug]` - Dynamic route segment

### `/components`
Reusable React components:
- Client components (use "use client" directive)
- Server components (default)
- Organized by feature/functionality

### `/lib`
Utility functions and data:
- Type definitions
- Mock data (replace with CMS in production)
- Helper functions

### `/public`
Static files served at root:
- Images
- PDFs
- Favicons
- Other assets

## File Naming Conventions

- **Components**: PascalCase (e.g., `Navigation.tsx`)
- **Pages**: lowercase (e.g., `page.tsx`)
- **Utilities**: camelCase (e.g., `data.ts`)
- **Config files**: kebab-case or specific format (e.g., `next.config.mjs`)

## Adding New Files

### New Page
1. Create directory in `/app`
2. Add `page.tsx`
3. Export default component
4. Add metadata export

### New Component
1. Create file in `/components`
2. Use PascalCase naming
3. Export as named export
4. Add "use client" if using hooks/animations

### New Utility
1. Create file in `/lib`
2. Export functions/types
3. Import where needed

## Production Considerations

### Replace Mock Data
- Move `/lib/data.ts` to CMS (Sanity, Contentful)
- Or use markdown files with frontmatter
- Implement data fetching in components

### Add Assets
- Add images to `/public` or use Cloudinary
- Add favicon files
- Add Open Graph image (`og-image.jpg`)

### Environment Variables
- Copy `.env.example` to `.env.local`
- Add API keys for services
- Never commit `.env.local` to git

---

For more details, see [README.md](./README.md) and [COMPONENT_BREAKDOWN.md](./COMPONENT_BREAKDOWN.md).

