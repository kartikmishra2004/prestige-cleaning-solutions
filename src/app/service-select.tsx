"use client";

import { useEffect, useRef, useState } from "react";

const serviceOptions = [
  "Commercial Cleaning",
  "Regular Cleaning",
  "Kitchen Cleaning",
];

export default function ServiceSelect() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function closeWhenOutside(event: MouseEvent | FocusEvent) {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", closeWhenOutside);
    document.addEventListener("focusin", closeWhenOutside);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeWhenOutside);
      document.removeEventListener("focusin", closeWhenOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex w-full items-center justify-between rounded-full border border-transparent bg-gray-50 px-4 py-3 text-left text-[10px] font-bold uppercase text-[#111111] outline-none transition hover:bg-gray-100 focus:border-[#d1e231] sm:px-5 sm:py-4 sm:text-[11px] md:px-4 md:py-3 md:text-[10px] lg:px-5 lg:py-4 lg:text-[11px]"
        onClick={() => setIsOpen((value) => !value)}
        type="button"
      >
        <span className={selectedService ? "text-[#111111]" : "text-gray-500"}>
          {selectedService || "Service Type"}
        </span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-gray-400 shadow-sm sm:h-7 sm:w-7 md:h-6 md:w-6 lg:h-7 lg:w-7">
          <svg
            aria-hidden="true"
            className={`h-3.5 w-3.5 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="m6 9 6 6 6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
            />
          </svg>
        </span>
      </button>

      {isOpen ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-[0_18px_44px_rgba(0,0,0,0.12)] sm:top-[calc(100%+10px)] sm:rounded-3xl">
          <ul aria-label="Service type" role="listbox">
            {serviceOptions.map((option) => (
              <li key={option} role="option" aria-selected={selectedService === option}>
                <button
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[10px] font-black uppercase transition sm:rounded-2xl sm:px-4 sm:py-3 sm:text-[11px] ${
                    selectedService === option
                      ? "bg-[#f5f8df] text-[#111111]"
                      : "text-gray-500 hover:bg-gray-50 hover:text-[#111111]"
                  }`}
                  onClick={() => {
                    setSelectedService(option);
                    setIsOpen(false);
                  }}
                  type="button"
                >
                  {option}
                  {selectedService === option ? (
                    <span className="h-2 w-2 rounded-full bg-[#d1e231]" />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
