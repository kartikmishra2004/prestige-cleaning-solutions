"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.28 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <h2
      className={`title-reveal text-3xl font-black uppercase leading-[0.95] tracking-normal text-[#111111] sm:text-5xl md:text-6xl lg:text-7xl ${
        isVisible ? "is-visible" : ""
      } ${className}`}
      ref={ref}
    >
      {children}
    </h2>
  );
}
