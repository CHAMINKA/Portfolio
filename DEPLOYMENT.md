# Deployment Guide

This guide provides step-by-step instructions for deploying your portfolio to Vercel.

## Prerequisites

- A GitHub account
- A Vercel account (sign up at [vercel.com](https://vercel.com))
- Your portfolio code pushed to a GitHub repository

## One-Click Deploy to Vercel

### Step 1: Prepare Your Repository

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portfolio website"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. **Go to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with your GitHub account

2. **Import Project**
   - Click "Add New..." → "Project"
   - Select your portfolio repository
   - Click "Import"

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. **Environment Variables** (Optional)
   - If you're using email services or other APIs, add them here:
     - `RESEND_API_KEY` (if using Resend for contact form)
     - `CLOUDINARY_URL` (if using Cloudinary for images)

5. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)
   - Your site will be live at `https://your-project.vercel.app`

### Step 3: Custom Domain (Optional)

1. **Add Custom Domain**
   - Go to your project settings
   - Navigate to "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

2. **Update URLs**
   - Update `app/layout.tsx` with your custom domain
   - Update `app/sitemap.ts` and `app/robots.ts` with your domain

## Continuous Deployment

Vercel automatically deploys:
- Every push to `main` branch → Production deployment
- Every pull request → Preview deployment

## Environment Variables

If you need to add environment variables:

1. Go to your project on Vercel
2. Navigate to Settings → Environment Variables
3. Add your variables:
   - `RESEND_API_KEY` - For email service
   - `CLOUDINARY_URL` - For image optimization
   - Any other API keys you need

## Troubleshooting

### Build Fails

1. **Check build logs** in Vercel dashboard
2. **Common issues**:
   - Missing dependencies → Check `package.json`
   - TypeScript errors → Run `npm run type-check` locally
   - Linting errors → Run `npm run lint` locally

### Images Not Loading

1. **Check image domains** in `next.config.mjs`
2. **Verify image URLs** are accessible
3. **Use Cloudinary or Vercel** for image hosting

### Contact Form Not Working

1. **Check API route** at `/api/contact`
2. **Verify environment variables** are set in Vercel
3. **Test locally** first with `npm run dev`

## Performance Optimization

After deployment:

1. **Run Lighthouse** audit
2. **Check Core Web Vitals** in Vercel Analytics
3. **Optimize images** using next/image
4. **Enable caching** for static assets

## Monitoring

Vercel provides:
- **Analytics**: Page views, performance metrics
- **Logs**: Serverless function logs
- **Speed Insights**: Real user monitoring

Enable these in your project settings.

## Rollback

If something goes wrong:

1. Go to Deployments in Vercel
2. Find the previous working deployment
3. Click "..." → "Promote to Production"

---

**Need Help?** Check the [Vercel Documentation](https://vercel.com/docs) or open an issue on GitHub.

