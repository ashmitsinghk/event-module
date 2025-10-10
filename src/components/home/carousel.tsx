"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { useState } from "react";

interface Banner {
  id: string;
  title?: string;
  subtitle?: string;
  img?: string;
  alt?: string;
  link?: string;
  price?: string;
}

interface BannerCarouselProps {
  banners: Banner[];
}

interface FilterButtonsProps {
  filters: string[];
  activeFilters: string[];
  onToggleFilter: (filter: string) => void;
  className?: string;
}

function BannerCarousel({ banners }: BannerCarouselProps) {
  return (
    <div className="w-full py-4">
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        spaceBetween={36}
        loop={true}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 1,
          slideShadows: false, // disables shadow to keep same brightness
        }}
        modules={[EffectCoverflow]}
        className="mySwiper"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index} style={{ width: "270px"}}>
            <a href={banner.link ?? "#"} target="_blank" rel="noopener noreferrer">
              <div className="rounded-xl overflow-hidden shadow-lg mb-3">
                <img
                  src={banner.img}
                  alt={banner.alt ?? `banner-${index}`}
                  className="w-full h-[380px] object-cover rounded-t-xl"
                />
                {(banner.title || banner.price) && (
                  <div className="p-8 flex flex-col items-start gap-[2px] bg-white">
                    {banner.title && (
                      <h5
                        className="text-lg font-semibold overflow-hidden whitespace-normal line-clamp-2 text-primary my-0"
                        style={{ lineHeight: "22px" }}
                      >
                        {banner.title}
                      </h5>
                    )}
                    {banner.subtitle && (
                      <span className="text-sm font-medium overflow-hidden whitespace-normal line-clamp-1 text-quaternary">
                        {banner.subtitle}
                      </span>
                    )}
                    {banner.price && (
                      <span className="text-sm font-medium overflow-hidden whitespace-normal line-clamp-1 text-secondary">
                        {banner.price}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

// Hook for managing filters
export function useFilters() {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  return { activeFilters, toggleFilter };
}

// Filter buttons component
export function FilterButtons({ filters, activeFilters, onToggleFilter, className = "" }: FilterButtonsProps) {
  return (
    <div className={`flex gap-2 mb-4 flex-wrap ${className}`}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onToggleFilter(filter)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            activeFilters.includes(filter)
              ? 'bg-sky-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

// Export as both default and named export to match import patterns
export default BannerCarousel;
export { BannerCarousel as Carousel };