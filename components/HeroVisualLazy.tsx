// components/HeroVisualLazy.tsx
// Keeps three.js out of the first JavaScript bundle. The headline and buttons
// paint first; the 3D visual loads right after.
"use client";

import dynamic from "next/dynamic";

const HeroVisual = dynamic(() => import("./HeroVisual"), {
  ssr: false,
  // Reserve the space so the headline below doesn't jump.
  // Change min-h to match the real height of your HeroVisual.
  loading: () => <div className="min-h-[300px] w-full" aria-hidden="true" />,
});

export default function HeroVisualLazy() {
  return <HeroVisual />;
}
