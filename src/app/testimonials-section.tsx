"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import AnimatedTitle from "./animated-title";

const reviews = [
  {
    name: "Kritja Yonaj",
    country: "USA",
    text: "We value your feedback and are committed to providing exceptional service to all our clients. If you have any concerns or questions.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8yLR3l1NuocHlO-KKjBzjleHOVvQWXGSRURC4-J2mDeYRSnKCg3kDaCzsmwZk4TvBLsll066_C8dh0y5dqCAqmADm3NQz1Ncy0zONMD6uPMfwt4wPLWsJMGi-edIv7ger8IeTbS3OgLh4HqC_OkcMZCgoccWiHRdMGHhTIL3Mamis5h2zU4Gcg_0584g5kVFGHJJzlGYhAxQTsBCFHDqtgaPpbKKXcUhHJzNR8bVzE9YiVA8TVdyRLaX2Qw9UWX85yLkOqT6i40Na",
  },
  {
    name: "Minyfa Kurtya",
    country: "USA",
    text: "Our priority, and we appreciate the opportunity to address any issues and ensure your complete satisfaction.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDA28tkJTlyg1WeikherscoRTHbAAvuchf7299PxK74MEllJW0izy6aWif6KWgfYddqcWRYcWs7aLPBrC4zUc7fOvoJNrtRnkmAxhUSQ9B_AXHz2dcIDdSgW7dS80oNt0UJmB7NAhPvohteKOAjxk9Z2TI7g0HqgGzXhHefyhahbM8cKeVpfXb6SY3B6ke9fagO3HuxrbYS3v--Ea94ABvJO5_6qGnXMVLYf5bEMRWbe3qbHVpB9lmvJhK4W4Bi6Dq9E2UcQGi1Ry1L",
  },
  {
    name: "Amelia Carter",
    country: "UK",
    text: "The team arrived on time, worked with care, and left our kitchen and living room looking beautifully refreshed.",
    src: null,
  },
  {
    name: "Daniel Brooks",
    country: "USA",
    text: "Reliable service, clear pricing, and a spotless finish. It was exactly what our office needed before reopening.",
    src: null,
  },
  {
    name: "Nora Wilson",
    country: "CAN",
    text: "The move-out cleaning was excellent. Every cabinet, corner, and surface looked ready for the next tenant.",
    src: null,
  },
  {
    name: "Leo Martins",
    country: "USA",
    text: "Friendly cleaners, strong attention to detail, and the house smelled fresh without feeling overpowered.",
    src: null,
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <AnimatedTitle className="mb-16">
      {children}
    </AnimatedTitle>
  );
}

function ArrowLeftIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        d="M15 19l-7-7 7-7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        d="M9 5l7 7-7 7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

function InitialAvatar({ name }: { name: string }) {
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f5f8df] text-[13px] font-black uppercase text-[#111111]">
      {name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)}
    </div>
  );
}

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const visibleReviews = useMemo(
    () => [reviews[index], reviews[(index + 1) % reviews.length]],
    [index],
  );

  function goPrevious() {
    setIndex((current) => (current - 2 + reviews.length) % reviews.length);
  }

  function goNext() {
    setIndex((current) => (current + 2) % reviews.length);
  }

  return (
    <section id="testimonials" className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6 sm:py-32">
      <div className="grid grid-cols-1 items-start gap-10 sm:gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionTitle>
            What
            <br />
            They Say
          </SectionTitle>
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-100 shadow-sm transition hover:bg-gray-50 sm:h-14 sm:w-14"
              onClick={goPrevious}
              type="button"
            >
              <ArrowLeftIcon />
            </button>
            <span className="min-w-12 text-center text-xl font-black tracking-normal sm:min-w-14 sm:text-2xl">
              {index + 1}/{reviews.length}
            </span>
            <button
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-100 shadow-sm transition hover:bg-gray-50 sm:h-14 sm:w-14"
              onClick={goNext}
              type="button"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:col-span-8">
          {visibleReviews.map((review) => (
            <article
              key={review.name}
              className="relative rounded-3xl border border-gray-50 bg-white p-7 shadow-sm sm:rounded-[40px] sm:p-12"
            >
              <span className="absolute left-7 top-7 font-serif text-3xl text-[#d1e231] opacity-50 sm:left-10 sm:top-10 sm:text-4xl">
                &ldquo;
              </span>
              <p className="mb-8 pt-5 text-[10px] font-bold uppercase leading-relaxed text-gray-400 sm:mb-12 sm:pt-6 sm:text-[11px]">
                {review.text}
              </p>
              <div className="flex items-center gap-3 border-t border-gray-50 pt-6 sm:gap-4 sm:pt-8">
                {review.src ? (
                  <Image
                    src={review.src}
                    alt={review.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover grayscale"
                  />
                ) : (
                  <InitialAvatar name={review.name} />
                )}
                <div>
                  <h4 className="text-[11px] font-black uppercase">
                    {review.name}
                  </h4>
                  <p className="text-[9px] font-bold uppercase text-gray-400">
                    {review.country}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
