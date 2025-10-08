import React, { useState } from 'react'
import DesktopEventHero from './desktop-event-hero'
import DesktopBanner from './desktop-banner'
import DesktopCategoryTabs from './desktop-category-tabs'
import DesktopArtistsNearYou from './desktop-artists-near-you'
import DesktopSidebarFilters, { defaultFilters } from './desktop-sidebar-filters'
import DesktopEventGrid from './desktop-events'

type Event = {
  id: string;
  category: string;
  name: string;
  price: string;
  img: string;
  href?: string;
}

type Props = {
  events: Event[];
}

export default function DesktopMainLayout({ events }: Props) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})

  // Featured events data for sliding hero section
  const featuredEvents = [
    {
      id: 'featured-1',
      title: 'It Was All A Dream: World Tour',
      category: 'Music',
      time: '7:00 PM',
      date: '15 October 2025',
      venue: 'PCA Stadium, Mohali, Punjab',
      language: 'Punjabi',
      ageRating: 'PG13',
      posterImage: '/diljit.svg',
      backgroundImage: '/karan.svg'
    },
    {
      id: 'featured-2',
      title: 'Comedy Night Special',
      category: 'Comedy',
      time: '8:00 PM',
      date: '20 October 2025',
      venue: 'Phoenix Marketcity, Mumbai',
      language: 'Hindi',
      ageRating: 'U/A',
      posterImage: '/samay.svg',
      backgroundImage: '/poster.jpeg'
    },
    {
      id: 'featured-3',
      title: 'Boxing Championship',
      category: 'Sports',
      time: '6:00 PM',
      date: '25 October 2025',
      venue: 'Indira Gandhi Stadium, Delhi',
      language: 'English',
      ageRating: 'PG13',
      posterImage: '/boxing.svg',
      backgroundImage: '/Banner.svg'
    }
  ]

  // Banner data for sliding banner
  const banners = [
    { 
      id: "b1", 
      title: "Discover Amazing Events", 
      img: "/karan.svg", 
      alt: "Event banner", 
      description: "Find the best events, movies, and sports activities near you" 
    },
    { 
      id: "b2", 
      title: "New Experiences Await", 
      img: "/karan.svg", 
      alt: "Fresh events banner", 
      description: "Join exciting events and create memorable moments" 
    },
  ]

  // Category tabs data
  const categoryTabs = [
    { id: 'all', label: 'All Events', href: '/events', isActive: true },
    { id: 'campus', label: 'Campus Events', href: '/campus-events' },
    { id: 'events', label: 'Events', href: '/Eventspage' },
    { id: 'movies', label: 'Movies', href: '/movies' },
    { id: 'sports', label: 'Sports', href: '/sports' },
  ]

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId)
    // TODO: Filter events based on selected category
  }

  const handleFilterChange = (sectionId: string, selectedOptions: string[]) => {
    setSelectedFilters(prev => ({
      ...prev,
      [sectionId]: selectedOptions
    }))
    // TODO: Apply filters to events
  }

  // Filter events based on selected category and filters
  const filteredEvents = events.filter(event => {
    // Category filter
    if (selectedCategory !== 'all' && event.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false
    }
    
    // Additional filters can be applied here
    // For now, returning all events that pass category filter
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Event Hero Section with Sliding - Full Width */}
      <div className="w-full ">
        <DesktopEventHero events={featuredEvents} />
      </div>

      {/* Category Tabs - Sticky across full width */}
      <div className="sticky top-0 z-30 bg-gray-50">
        <div className="w-full">
          <DesktopCategoryTabs 
            categories={categoryTabs} 
            onCategoryChange={handleCategoryChange}
          />
        </div>
      </div>

      {/* Artists Near You */}
      <div className="w-full">
        <DesktopArtistsNearYou />
      </div>

      {/* Main Content Area with Sidebar */}
      <div className="max-w-7xl px-6 lg:px-8 pb-12">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className="flex-shrink-0 max-w-7xlmr-24" >
            <DesktopSidebarFilters 
              filters={defaultFilters}
              onFilterChange={handleFilterChange}
            />
          </div>

          {/* Events Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === 'all' ? 'All Events' : `${selectedCategory} Events`}
                </h2>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    Showing {filteredEvents.length} events
                  </span>
                  <select className="text-sm border border-gray-300 rounded-md px-3 py-2 bg-white">
                    <option value="relevance">Sort by Relevance</option>
                    <option value="date">Sort by Date</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                  <div className="aspect-[4/3] relative overflow-hidden bg-gray-100">
                    <img
                      src={event.img || '/placeholder.svg'}
                      alt={event.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  <div className="p-4">
                    <div className="mb-2">
                      <span className="inline-block px-2 py-1 text-xs font-medium text-sky-600 bg-sky-50 rounded-full">
                        {event.category}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-sky-600 transition-colors line-clamp-2">
                      {event.name}
                    </h3>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">{event.price}</span>
                      <button className="text-sky-600 hover:text-sky-700 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-200">
                        Book Now →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {filteredEvents.length > 0 && (
              <div className="text-center mt-12">
                <button className="bg-gray-900 hover:bg-sky-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                  Load More Events
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}