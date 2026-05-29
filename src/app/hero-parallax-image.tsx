"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroParallaxImage({
  className,
  imageClassName,
  sizes,
}: {
  className: string;
  imageClassName: string;
  sizes: string;
}) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frame = 0;

    function updateOffset() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setOffset(Math.min(window.scrollY * 0.12, 54));
      });
    }

    updateOffset();
    window.addEventListener("scroll", updateOffset, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateOffset);
    };
  }, []);

  return (
    <div
      className={`${className} hero-image-depth`}
      style={{ transform: `translate3d(0, -${offset}px, 0) rotateX(2deg)` }}
    >
      <Image
        src="/hero.png"
        alt="Professional cleaning tools"
        fill
        priority
        sizes={sizes}
        className={imageClassName}
      />
    </div>
  );
}
