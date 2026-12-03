// components/LazyOnVisible.tsx
// Renders its children only once the wrapper is about to scroll into view.
"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export default function LazyOnVisible({
  children,
  className,
  style,
  rootMargin = "300px", // start loading 300px before it's visible
}: {
  children: ReactNode;
  className?: string;
  /** Reserve the final size (e.g. minHeight) so the page doesn't jump when it loads. */
  style?: CSSProperties;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className} style={style}>
      {show ? children : null}
    </div>
  );
}
