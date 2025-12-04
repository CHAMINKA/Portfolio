# Lottie Animations Setup Guide

This guide explains how to use Lottie animations from [LottieFiles](https://lottiefiles.com/free-animations) in your portfolio.

## Installation

The `lottie-react` package is already installed. If you need to reinstall:

```bash
npm install lottie-react
```

## Using Lottie Animations

### Option 1: Using Animation JSON URL

1. Go to [LottieFiles Free Animations](https://lottiefiles.com/free-animations)
2. Find an animation you like
3. Click on it and copy the JSON URL or download the JSON file
4. Update `components/PageLoader.tsx`:

```tsx
// Replace the animation URL in PageLoader.tsx
fetch("YOUR_LOTTIE_JSON_URL")
  .then((res) => res.json())
  .then((data) => {
    setAnimationData(data);
  });
```

### Option 2: Using Local JSON File

1. Download the Lottie JSON file from LottieFiles
2. Place it in `public/animations/` folder
3. Update the component:

```tsx
import loadingAnimation from "@/public/animations/loading.json";

// Then use:
<Lottie animationData={loadingAnimation} loop={true} autoplay={true} />
```

### Option 3: Using the LottieLoader Component

Use the reusable `LottieLoader` component:

```tsx
import { LottieLoader } from "@/components/LottieLoader";

// In your component:
<LottieLoader
  animationUrl="https://assets5.lottiefiles.com/packages/lf20_xxx.json"
  duration={2000}
/>
```

## Popular Loading Animations from LottieFiles

Here are some popular loading animation URLs you can use:

1. **Simple Loader**: `https://assets5.lottiefiles.com/packages/lf20_jcikwtux.json`
2. **Circle Loader**: `https://assets5.lottiefiles.com/packages/lf20_Stt1R2.json`
3. **Modern Loader**: `https://assets5.lottiefiles.com/packages/lf20_puciaact.json`

## Customizing Lottie Animations

### Change Animation Size

```tsx
<div className="w-64 h-64 md:w-80 md:h-80">
  <Lottie animationData={animationData} />
</div>
```

### Control Playback

```tsx
<Lottie
  animationData={animationData}
  loop={true}           // Loop animation
  autoplay={true}       // Auto-play
  speed={1}             // Speed (1 = normal, 2 = 2x speed)
/>
```

### Using Animation Segments

```tsx
<Lottie
  animationData={animationData}
  segments={[0, 50]}    // Play only frames 0-50
  loop={true}
/>
```

## Adding Lottie to Other Components

### Hero Section

```tsx
import dynamic from "next/dynamic";
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

// In your component:
<Lottie
  animationData={heroAnimation}
  loop={true}
  className="w-full h-full"
/>
```

### Button Hover Effects

```tsx
const [isHovered, setIsHovered] = useState(false);

<button
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
>
  <Lottie
    animationData={buttonAnimation}
    loop={isHovered}
    autoplay={isHovered}
  />
</button>
```

## Performance Tips

1. **Use dotLottie format** for smaller file sizes
2. **Optimize animations** on LottieFiles before downloading
3. **Lazy load** animations that aren't immediately visible
4. **Use dynamic imports** to avoid SSR issues

## Finding Animations

- **Free Animations**: [lottiefiles.com/free-animations](https://lottiefiles.com/free-animations)
- **Search by category**: Loading, Success, Error, etc.
- **Filter by**: Free, Premium, Interactive

## Troubleshooting

### Animation not loading?
- Check the JSON URL is accessible
- Verify CORS settings if hosting locally
- Check browser console for errors

### Animation too large?
- Use LottieFiles optimizer
- Reduce animation complexity
- Use dotLottie format

### SSR Issues?
- Always use `dynamic` import for Lottie
- Check that `ssr: false` is set

## Example: Complete Loading Screen

```tsx
"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch("YOUR_LOTTIE_URL")
      .then((res) => res.json())
      .then((data) => setAnimationData(data));

    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      {animationData && (
        <Lottie
          animationData={animationData}
          loop={true}
          autoplay={true}
          className="w-64 h-64"
        />
      )}
    </motion.div>
  );
}
```

---

**Need help?** Check the [LottieFiles documentation](https://lottiefiles.com/docs) or [React Lottie documentation](https://github.com/LottieFiles/lottie-react).




