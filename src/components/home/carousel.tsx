"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

export type Banner = { id: string; title: string; img?: string; alt?: string };

// Reusable FilterButtons component
interface FilterButtonsProps {
  filters: string[];
  activeFilters: string[];
  onToggleFilter: (filter: string) => void;
  className?: string;
}

export function FilterButtons({ filters, activeFilters, onToggleFilter, className = "" }: FilterButtonsProps) {
  return (
    <div className={`flex flex-row gap-3 md:gap-4 mb-6 md:mb-8 ${className}`}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onToggleFilter(filter.toLowerCase())}
          className={`px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold rounded-full transition ${
            activeFilters.includes(filter.toLowerCase())
              ? 'bg-gray-800 text-gray-200'
              : 'text-black bg-white border border-gray-200 hover:bg-gray-100 hover:text-gray-800'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

// Custom hook for filter management
export function useFilters(initialFilters: string[] = []) {
  const [activeFilters, setActiveFilters] = useState<string[]>(initialFilters);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const clearFilters = () => setActiveFilters([]);
  
  return { activeFilters, toggleFilter, clearFilters };
}

interface Props {
  banners: Banner[];
  autoplay?: boolean;
  interval?: number;
  className?: string;
  heightClass?: string;
  onSlideClick?: (index: number) => void;
}

export default function Carousel({ banners, autoplay = true, interval = 5000, className = "", heightClass = "h-96 md:h-[28rem] lg:h-[32rem]", onSlideClick }: Props) {
  const [index, setIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  const goToPrevious = () => setIndex((prev) => (prev - 1 + banners.length) % banners.length);
  const goToNext = () => setIndex((prev) => (prev + 1) % banners.length);
  const goToSlide = (i: number) => setIndex(i);

  // autoplay
  useEffect(() => {
    if (!autoplay || banners.length <= 1) return;
    const id = setInterval(() => setIndex((prev) => (prev + 1) % banners.length), interval);
    return () => clearInterval(id);
  }, [autoplay, interval, banners.length]);

  // update transform
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    el.style.transition = "transform 400ms ease";
    let transform;
    if (index === 0) transform = "0%";
    else if (index === banners.length - 1) transform = `calc(-${index * 100}% + 150%)`;
    else transform = `calc(-${index * 100}% + 25%)`;
    el.style.transform = transform;
  }, [index, banners.length]);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
    const el = sliderRef.current;
    if (el) el.style.transition = "none";
  }
  function onTouchMove(e: React.TouchEvent) {
    if (touchStartX.current == null) return;
    const currentX = e.touches[0].clientX;
    touchDeltaX.current = currentX - touchStartX.current;
    const el = sliderRef.current;
    if (!el) return;
    const containerWidth = el.parentElement?.clientWidth || 0;
    let baseTransform = 0;
    if (index === 0) baseTransform = 0;
    else if (index === banners.length - 1) baseTransform = -index * containerWidth + containerWidth * 0.5;
    else baseTransform = -index * containerWidth + containerWidth * 0.25;
    el.style.transform = `translateX(${baseTransform + touchDeltaX.current}px)`;
  }
  function onTouchEnd() {
    const threshold = 40;
    if (touchDeltaX.current > threshold) setIndex((prev) => (prev - 1 + banners.length) % banners.length);
    else if (touchDeltaX.current < -threshold) setIndex((prev) => (prev + 1) % banners.length);
    else {
      const el = sliderRef.current;
      if (el) el.style.transition = "transform 300ms ease";
      let transform;
      if (index === 0) transform = "0%";
      else if (index === banners.length - 1) transform = `calc(-${index * 100}% + 50%)`;
      else transform = `calc(-${index * 100}% + 25%)`;
      if (el) el.style.transform = transform;
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  }

  return (
    <section aria-label="Promotions" className={`mb-6 md:mb-8 ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-xl ${heightClass}`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          ref={sliderRef}
          className="flex"
          style={{ width: `${banners.length * 19}%`, transform: `translateX(calc(-${index * 100}% + 15%))`, height: "120%" }}
        >
          {banners.map((b, slideIndex) => (
            <div key={b.id} className="w-full h-full shrink-0 px-2">
              <div
                className={`relative w-full h-full rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] ${
                  slideIndex === index 
                    ? 'z-60 transform -translate-y-4 shadow-2xl rounded-lg' 
                    : ' transform translate-y-0 shadow-lg'
                }`}
                onClick={() => onSlideClick ? onSlideClick(slideIndex) : goToSlide(slideIndex)}
              >
                <Image src={b.img || "/placeholder.svg"} alt={b.alt || b.title} width={400} height={200} className="h-full w-full object-cover rounded-lg" />
                <div className="absolute inset-0 flex items-start">
                  <h3 className="m-4 rounded-md bg-white/80 px-3 py-1.5 text-sm font-bold text-zinc-900">{b.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        

        {/* Clickable Dots */}
        <div className="absolute bottom-2 md:bottom-4 left-0 right-0 flex justify-center gap-2 md:gap-3">
          {banners.map((b, i) => (
            <button key={b.id} onClick={() => goToSlide(i)} className={`h-1.5 w-1.5 md:h-2 md:w-2 rounded-full transition-all ${i === index ? "bg-zinc-900" : "bg-zinc-400/70 hover:bg-zinc-600"}`} aria-label={`Go to slide ${i + 1}`} />
          ))}
          <span className="sr-only">{`Slide ${index + 1} of ${banners.length}`}</span>
        </div>
      </div>
    </section>
  );
}
