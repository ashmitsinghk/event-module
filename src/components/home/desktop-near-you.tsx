"use client";

import React, { useState } from 'react';
import Image from 'next/image';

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
  
  // When collapsed: show first 7 items + More button (8 total)
  // When expanded: show all items in 8-column grid with Less button at position 8
  const getGridItems = () => {
    if (!isExpanded) {
      // Collapsed state: 7 items + More button
      const items = nearYouData.slice(0, 7).map((item) => (
        <div key={item.id} className="flex flex-col items-center">
          {/* Icon */}
          <div 
            className="w-[76px] h-[76px] rounded-[15px] flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: '#f7f7f7' }}
          >
            <Image
              src={item.image}
              alt={item.name}
              width={76}
              height={76}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Text Label */}
          <span className="text-[14px] font-medium text-black mt-2">
            {item.name}
          </span>
        </div>
      ));

      // Add More button
      items.push(
        <div key="more-button" className="flex flex-col items-center">
          <button
            onClick={() => setIsExpanded(true)}
            className="w-[76px] h-[76px] rounded-[15px] bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-1">
              <span className="text-[14px] font-medium text-black">More</span>
              <svg
                className="w-4 h-4 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>
          
          {/* Button Label */}
          <span className="text-[14px] font-medium text-black mt-2">More...</span>
        </div>
      );

      return items;
    } else {
      // Expanded state: all items in 8-column grid with Less button at position 8
      const items = [];
      let currentRow = 0;
      let currentCol = 0;

      nearYouData.forEach((item, index) => {
        // If we're at position 8 (end of first row), add Less button
        if (index === 7) {
          items.push(
            <div key="less-button" className="flex flex-col items-center">
              <button
                onClick={() => setIsExpanded(false)}
                className="w-[76px] h-[76px] rounded-[15px] bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                  <span className="text-[14px] font-medium text-black">Less</span>
                </div>
              </button>
              
              {/* Button Label */}
              <span className="text-[14px] font-medium text-black mt-2">Less...</span>
            </div>
          );
        }

        // Add regular item
        items.push(
          <div key={item.id} className="flex flex-col items-center">
            {/* Icon */}
            <div 
              className="w-[76px] h-[76px] rounded-[15px] flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: '#f7f7f7' }}
            >
              <Image
                src={item.image}
                alt={item.name}
                width={76}
                height={76}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Text Label */}
            <span className="text-[14px] font-medium text-black mt-2">
              {item.name}
            </span>
          </div>
        );
      });

      return items;
    }
  };

  return (
    <div className="w-full pt-8 px-[325px]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-center text-2xl font-bold text-black mb-8">
          Artists Near You
        </h2>
        
        {/* Items Grid - Always 8 columns */}
        <div className="grid grid-cols-8 gap-6 justify-items-center">
          {getGridItems()}
        </div>
      </div>
    </div>
  );
}
