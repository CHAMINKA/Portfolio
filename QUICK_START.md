# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 3: Customize Your Content

### Update Personal Information

1. **Edit `app/layout.tsx`**:
   - Replace "Your Name" with your name
   - Update social media URLs
   - Update site URL

2. **Edit `components/Footer.tsx`**:
   - Update social media links
   - Update copyright name

3. **Edit `lib/data.ts`**:
   - Replace projects with your own
   - Update project images, descriptions, links

4. **Edit `app/about/page.tsx`**:
   - Update bio, skills, experience

### Add Your Images

1. Add profile image to `/public` or use a URL
2. Add project images (use Cloudinary or Unsplash for now)
3. Add Open Graph image (`/public/og-image.jpg`)

## Step 4: Configure Contact Form (Optional)

The contact form currently logs to console. To enable email:

1. **Option A: Use Resend** (Recommended)
   - Sign up at [resend.com](https://resend.com)
   - Get API key
   - Add to `.env.local`: `RESEND_API_KEY=your_key`
   - Uncomment Resend code in `app/api/contact/route.ts`

2. **Option B: Use Formspree**
   - Sign up at [formspree.io](https://formspree.io)
   - Update form action in `components/ContactForm.tsx`

## Step 5: Deploy to Vercel

1. Push code to GitHub
2. Import to Vercel
3. Deploy!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Common Customizations

### Disable 3D Background

Edit `components/Hero.tsx` and comment out the Canvas component:

```tsx
{/* <div className="absolute inset-0 opacity-30 pointer-events-none">
  <Canvas>...</Canvas>
</div> */}
```

### Change Colors

Edit `tailwind.config.ts` and update the color palette:

```ts
colors: {
  primary: {
    DEFAULT: "#your-color",
    // ...
  }
}
```

### Add Analytics

1. **Google Analytics**:
   - Add to `app/layout.tsx` in `<head>`
   - Or use `next/third-parties/google`

2. **Plausible**:
   - Add script to `app/layout.tsx`
   - Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` in `.env.local`

## Next Steps

- ✅ Customize content
- ✅ Add your projects
- ✅ Configure contact form
- ✅ Deploy to Vercel
- ✅ Add custom domain
- ✅ Run Lighthouse audit
- ✅ Share your portfolio!

## Need Help?

- Check [README.md](./README.md) for full documentation
- See [COMPONENT_BREAKDOWN.md](./COMPONENT_BREAKDOWN.md) for component details
- Review [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md) for project structure

---

**Ready to deploy?** Follow the [Deployment Guide](./DEPLOYMENT.md)!

