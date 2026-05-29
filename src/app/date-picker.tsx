"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const monthFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
});

const selectedFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const weekdays = ["S", "M", "T", "W", "T", "F", "S"];

function sameDate(first: Date, second: Date) {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

export default function DatePicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => new Date(), []);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const days = useMemo(() => {
    const firstDay = visibleMonth.getDay();
    const daysInMonth = new Date(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth() + 1,
      0,
    ).getDate();

    return [
      ...Array.from({ length: firstDay }, () => null),
      ...Array.from(
        { length: daysInMonth },
        (_, index) =>
          new Date(
            visibleMonth.getFullYear(),
            visibleMonth.getMonth(),
            index + 1,
          ),
      ),
    ];
  }, [visibleMonth]);

  function moveMonth(direction: number) {
    setVisibleMonth(
      (month) => new Date(month.getFullYear(), month.getMonth() + direction, 1),
    );
  }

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
        aria-haspopup="dialog"
        className="flex w-full items-center justify-between rounded-full bg-gray-50 px-4 py-3 text-left text-[10px] font-bold uppercase text-[#111111] outline-none transition hover:bg-gray-100 focus:border focus:border-[#d1e231] sm:px-5 sm:py-4 sm:text-[11px] md:px-4 md:py-3 md:text-[10px] lg:px-5 lg:py-4 lg:text-[11px]"
        onClick={() => setIsOpen((value) => !value)}
        type="button"
      >
        <span className={selectedDate ? "text-[#111111]" : "text-gray-500"}>
          {selectedDate ? selectedFormatter.format(selectedDate) : "Select Date"}
        </span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-gray-400 shadow-sm sm:h-7 sm:w-7 md:h-6 md:w-6 lg:h-7 lg:w-7">
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </span>
      </button>

      {isOpen ? (
        <div
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 rounded-2xl border border-gray-100 bg-white p-3 shadow-[0_18px_44px_rgba(0,0,0,0.12)] sm:top-[calc(100%+10px)] sm:rounded-3xl sm:p-4"
          role="dialog"
        >
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <button
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition hover:bg-[#f5f8df] hover:text-[#111111] sm:h-9 sm:w-9"
              onClick={() => moveMonth(-1)}
              type="button"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M15 19l-7-7 7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              </svg>
            </button>
            <p className="text-[11px] font-black uppercase text-[#111111] sm:text-[12px]">
              {monthFormatter.format(visibleMonth)}
            </p>
            <button
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition hover:bg-[#f5f8df] hover:text-[#111111] sm:h-9 sm:w-9"
              onClick={() => moveMonth(1)}
              type="button"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M9 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {weekdays.map((day, index) => (
              <span
                className="py-1.5 text-[9px] font-black uppercase text-gray-400 sm:py-2 sm:text-[10px]"
                key={`${day}-${index}`}
              >
                {day}
              </span>
            ))}
            {days.map((day, index) =>
              day ? (
                <button
                  className={`flex aspect-square items-center justify-center rounded-full text-[10px] font-black transition sm:text-[11px] ${
                    selectedDate && sameDate(day, selectedDate)
                      ? "bg-[#d1e231] text-[#111111]"
                      : sameDate(day, today)
                        ? "bg-gray-100 text-[#111111]"
                        : "text-gray-500 hover:bg-gray-50 hover:text-[#111111]"
                  }`}
                  key={day.toISOString()}
                  onClick={() => {
                    setSelectedDate(day);
                    setIsOpen(false);
                  }}
                  type="button"
                >
                  {day.getDate()}
                </button>
              ) : (
                <span key={`empty-${index}`} />
              ),
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
