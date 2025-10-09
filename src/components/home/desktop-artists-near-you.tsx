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
    <section className="mb-8 mt-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 text-center flex-1">{title}</h2>
        
       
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
              <div className="w-[76px] h-[76px] rounded-full bg-white overflow-hidden group-hover:border-sky-300 group-hover:shadow-md transition-all duration-200">
                <Image
                  src={university.logo}
                  alt={university.name}
                  width={120}
                  height={120}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center  mr-24 mt-2">
                <p className="text-sm font-medium text-gray-900 group-hover:text-sky-600 transition-colors">
                  {university.shortName}
                </p>
                
              </div>
            </div>
            
          ))}<button
          onClick={toggleExpand}
          className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
          aria-label="Toggle university view"
        >
          <span className={`font-medium text-gray-900 ml-4 ${isExpanded ? 'text-sm' : 'text-5xl'}`}>
            {isExpanded ? 'Show Less' : '>'}
          </span>
          <svg 
            className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            
          </svg>
        </button>
        </div>
        
        {/* Fixed Toggle Button */}
        <div className="flex justify-center mt-4">
          
        </div>
      </div>
    </section>
  )
}

// Default universities data
const defaultUniversities: University[] = [
  { id: 'iit-d', name: 'Indian Institute of Technology Delhi', shortName: 'IIT-D', logo: '/IITD.svg' },
  { id: 'du', name: 'Delhi University', shortName: 'DU', logo: '/DU.svg' },
  { id: 'ggsipu', name: 'Guru Gobind Singh Indraprastha University', shortName: 'GGSIPU', logo: '/DU.svg' },
  { id: 'aiims', name: 'All India Institute of Medical Sciences', shortName: 'AIIMS', logo: '/AIIMSD.svg' },
  { id: 'iit-d-2', name: 'Indian Institute of Technology Delhi', shortName: 'IIT-D', logo: '/IITD.svg' },
  { id: 'du-2', name: 'Delhi University', shortName: 'DU', logo: '/DU.jpg' },
  { id: 'ggsipu-2', name: 'Guru Gobind Singh Indraprastha University', shortName: 'GGSIPU', logo: '/punjabi.svg' },
  { id: 'more', name: 'More Universities', shortName: 'More...', logo: '/brand1.svg' },
    { id: 'ggsipu-3', name: 'Guru Gobind Singh Indraprastha University', shortName: 'GGSIPU', logo: '/punjabi.svg' },
  { id: 'more3', name: 'More Universities', shortName: 'More...', logo: '/brand1.svg' },
]