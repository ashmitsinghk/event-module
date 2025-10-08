import React, { useState } from 'react'
import Image from "next/image";

type University = {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

type Props = {
  universities?: University[];
  title?: string;
}

export default function DesktopArtistsNearYou({ 
  universities = defaultUniversities, 
  title = "Artists Near You" 
}: Props) {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  // Split universities into rows of 6
  const universitiesPerRow = 6
  const visibleUniversities = isExpanded ? universities : universities.slice(0, universitiesPerRow)

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 text-center flex-1">{title}</h2>
        
        <button
          onClick={toggleExpand}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          aria-label="Toggle university view"
        >
          <span className="text-sm font-medium text-gray-700">
            {isExpanded ? 'Show Less' : 'Navigate'}
          </span>
          <svg 
            className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Universities Grid Container */}
      <div className="relative ">
        <div 
          className={`flex flex-wrap transition-all duration-300 justify-center ${
            isExpanded ? 'max-h-none' : 'max-h-32'
          } overflow-hidden`}
        >
          {visibleUniversities.map((university) => (
            <div
              key={university.id}
              className="group cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center p-3 group-hover:border-sky-300 group-hover:shadow-md transition-all duration-200">
                <Image
                  src={university.logo}
                  alt={university.name}
                  width={60}
                  height={60}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center  mr-24 mt-2">
                <p className="text-sm font-medium text-gray-900 group-hover:text-sky-600 transition-colors">
                  {university.shortName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Default universities data
const defaultUniversities: University[] = [
  { id: 'iit-d', name: 'Indian Institute of Technology Delhi', shortName: 'IIT-D', logo: '/iit.svg' },
  { id: 'du', name: 'Delhi University', shortName: 'DU', logo: '/DU.jpg' },
  { id: 'ggsipu', name: 'Guru Gobind Singh Indraprastha University', shortName: 'GGSIPU', logo: '/punjabi.svg' },
  { id: 'aiims', name: 'All India Institute of Medical Sciences', shortName: 'AIIMS', logo: '/AIIMS.jpg' },
  { id: 'iit-d-2', name: 'Indian Institute of Technology Delhi', shortName: 'IIT-D', logo: '/iit.svg' },
  { id: 'du-2', name: 'Delhi University', shortName: 'DU', logo: '/DU.jpg' },
  { id: 'ggsipu-2', name: 'Guru Gobind Singh Indraprastha University', shortName: 'GGSIPU', logo: '/punjabi.svg' },
  { id: 'more', name: 'More Universities', shortName: 'More...', logo: '/brand1.svg' },
    { id: 'ggsipu-3', name: 'Guru Gobind Singh Indraprastha University', shortName: 'GGSIPU', logo: '/punjabi.svg' },
  { id: 'more3', name: 'More Universities', shortName: 'More...', logo: '/brand1.svg' },
]