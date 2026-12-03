// components/HomeVideoCarouselLazy.tsx
// The carousel is below the fold: don't download its code or videos
// until the visitor scrolls near it.
"use client";

import dynamic from "next/dynamic";
import LazyOnVisible from "./LazyOnVisible";

const HomeVideoCarousel = dynamic(() => import("./HomeVideoCarousel"), {
  ssr: false,
});

export default function HomeVideoCarouselLazy() {
  return (
    // Change minHeight to roughly the real carousel height.
    <LazyOnVisible style={{ minHeight: 360 }}>
      <HomeVideoCarousel />
    </LazyOnVisible>
  );
}
