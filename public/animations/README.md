# Lottie Animations Directory

To use a Lottie animation locally:

1. Go to https://lottiefiles.com/free-animation/ripple-loading-animation-FDPWc85Xcn
2. Click "Download" → "Lottie JSON"
3. Save the file as `ripple-loading.json` in this directory
4. Update `components/PageLoader.tsx` to import it:

```tsx
import rippleAnimation from "@/public/animations/ripple-loading.json";

// Then use:
<Lottie animationData={rippleAnimation} loop={true} autoplay={true} />
```




