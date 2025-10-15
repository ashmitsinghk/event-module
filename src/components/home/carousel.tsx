"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import { useState } from "react";
import "swiper/css";
import "swiper/css/effect-coverflow";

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

export default function BannerCarousel({ banners }: BannerCarouselProps) {
  return (
    <div className="w-full  ">
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        spaceBetween={36}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 1,
          slideShadows: false, // disables shadow to keep same brightness
        }}
        modules={[EffectCoverflow, Autoplay]}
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

// Export as both default and named export to match import patterns
export { BannerCarousel as Carousel };

// Filter functionality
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

// FilterButtons component
interface FilterButtonsProps {
  filters: string[];
  activeFilters: string[];
  onToggleFilter: (filter: string) => void;
  className?: string;
}

export function FilterButtons({ filters, activeFilters, onToggleFilter, className = "" }: FilterButtonsProps) {
  return (
    <div className={`flex flex-wrap gap-2 mb-6  ${className}`}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onToggleFilter(filter)}
          className={`px-4 py-2 rounded-full border border-rounded-full border-gray-300 text-sm font-medium transition-colors ${
            activeFilters.includes(filter)
              ? 'bg-gray-900 text-white'
              : 'bg-white  text-gray-700 hover:bg-gray-300'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}