"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

type NearYouItem = {
  id: string;
  name: string;
  image: string;
};

const nearYouData: NearYouItem[] = [
  { id: 'iit-d', name: 'IIT-D', image: '/IITD.svg' },
  { id: 'du', name: 'DU', image: '/DU.svg' },
  { id: 'ggsiu', name: 'GGSIU', image: '/pears.svg' },
  { id: 'aiims', name: 'AIIMS', image: '/AIIMS.svg' },
  { id: 'dtu', name: 'DTU', image: '/DTU.jpg' },
  { id: 'nit', name: 'NIT-D', image: '/NIT.jpg' },
  { id: 'maharaja', name: 'Maharaja Agarsen', image: '/Maharaj Agarsen.jpg' },
  { id: 'ggsipu', name: 'GGSIPU', image: '/pears.svg' },
  { id: 'iit-delhi', name: 'IIT Delhi', image: '/IITD.svg' },
  { id: 'du-delhi', name: 'DU Delhi', image: '/DU.svg' },
  { id: 'aiims-delhi', name: 'AIIMS Delhi', image: '/AIIMS.svg' },
  { id: 'dtu-delhi', name: 'DTU Delhi', image: '/DTU.jpg' },
  { id: 'nit-delhi', name: 'NIT Delhi', image: '/NIT.jpg' },
  { id: 'maharaja-agarsen', name: 'Maharaja Agarsen', image: '/Maharaj Agarsen.jpg' },
  { id: 'ggsipu-delhi', name: 'GGSIPU Delhi', image: '/pears.svg' },
  { id: 'iit-d-campus', name: 'IIT-D Campus', image: '/IITD.svg' },
  { id: 'du-campus', name: 'DU Campus', image: '/DU.svg' },
  { id: 'ggsiu-campus', name: 'GGSIU Campus', image: '/pears.svg' },
  { id: 'aiims-campus', name: 'AIIMS Campus', image: '/AIIMS.svg' },
  { id: 'dtu-campus', name: 'DTU Campus', image: '/DTU.jpg' },
  { id: 'nit-campus', name: 'NIT Campus', image: '/NIT.jpg' },
  { id: 'maharaja-campus', name: 'Maharaja Campus', image: '/Maharaj Agarsen.jpg' },
  { id: 'ggsipu-campus', name: 'GGSIPU Campus', image: '/pears.svg' },
  { id: 'iit-d-main', name: 'IIT-D Main', image: '/IITD.svg' },
  { id: 'du-main', name: 'DU Main', image: '/DU.svg' },
  { id: 'ggsiu-main', name: 'GGSIU Main', image: '/pears.svg' },
  { id: 'aiims-main', name: 'AIIMS Main', image: '/AIIMS.svg' },
  { id: 'dtu-main', name: 'DTU Main', image: '/DTU.jpg' },
  { id: 'nit-main', name: 'NIT Main', image: '/NIT.jpg' },
  { id: 'maharaja-main', name: 'Maharaja Main', image: '/Maharaj Agarsen.jpg' },
  { id: 'ggsipu-main', name: 'GGSIPU Main', image: '/pears.svg' },
];

export default function DesktopNearYou() {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const getGridItems = (): React.ReactNode[] => {
    if (!isExpanded) {
      // Collapsed state: 5 items
      const items = nearYouData.slice(0, 5).map((item) => (
        <button
          key={item.id}
          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-200 w-full text-left group bg-white/80"
        >
          {/* Icon */}
          <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0 bg-zinc-100 group-hover:scale-105 transition-transform duration-200">
            <Image
              src={item.image}
              alt={item.name}
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Text Label */}
          <span className="text-sm font-medium text-zinc-600 group-hover:text-zinc-900 truncate">
            {item.name}
          </span>
        </button>
      ));

      return items;
    } else {
      // Expanded state: All items in single column with scroll
      const items: React.ReactNode[] = [];
      
      nearYouData.forEach((item) => {
        items.push(
          <button
            key={item.id}
            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-200 w-full text-left group bg-white/80"
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0 bg-zinc-100 group-hover:scale-105 transition-transform duration-200">
              <Image
                src={item.image}
                alt={item.name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Text Label */}
            <span className="text-sm font-medium text-zinc-600 group-hover:text-zinc-900 truncate">
              {item.name}
            </span>
          </button>
        );
      });

      return items;
    }
  };

  return (
    <div className={`w-full rounded-2xl overflow-hidden transition-all ${
      isExpanded ? 'bg-gradient-to-br from-zinc-50 to-zinc-100/50' : 'bg-white'
    } border border-zinc-200`}>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/50 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <span className="text-[15px] font-semibold text-zinc-700">
            Near You
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-zinc-400 transition-all duration-300 ${
            isExpanded ? 'rotate-180 text-zinc-900' : ''
          }`}
        />
      </button>
      
      {/* Content */}
      <div className={`transition-all duration-300 ease-out ${
        isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      } overflow-hidden`}>
        <div className="px-5 pb-5">
          <div className="space-y-1.5 max-h-[350px] overflow-y-auto">
            {getGridItems()}
          </div>
        </div>
      </div>
    </div>
  );
}
