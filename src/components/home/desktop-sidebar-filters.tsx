import React, { useState } from 'react'
import { ChevronDown, X } from 'lucide-react'

type FilterOption = {
  id: string;
  label: string;
  count?: number;
}

type FilterSection = {
  id: string;
  title: string;
  type: 'checkbox' | 'radio' | 'range';
  options: FilterOption[];
  selected?: string[];
}

type Props = {
  filters: FilterSection[];
  onFilterChange?: (sectionId: string, selectedOptions: string[]) => void;
}

export default function DesktopSidebarFilters({ filters, onFilterChange }: Props) {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})
  const [openSections, setOpenSections] = useState<string[]>([]) // All sections closed by default

  const handleFilterChange = (sectionId: string, optionId: string, isChecked: boolean) => {
    const currentSelection = selectedFilters[sectionId] || []
    let newSelection: string[]

    if (isChecked) {
      newSelection = [...currentSelection, optionId]
    } else {
      newSelection = currentSelection.filter(id => id !== optionId)
    }

    setSelectedFilters(prev => ({
      ...prev,
      [sectionId]: newSelection
    }))

    onFilterChange?.(sectionId, newSelection)
  }

  const toggleSection = (sectionId: string) => {
    setOpenSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const clearAll = () => {
    setSelectedFilters({})
    filters.forEach(section => {
      onFilterChange?.(section.id, [])
    })
  }

  const totalFilters = Object.values(selectedFilters).flat().length

  return (
    <div className="w-full">
      {/* Clear All Button - Only show when filters are active */}
      {totalFilters > 0 && (
        <button
          onClick={clearAll}
          className="w-full mb-3 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium rounded-full transition-colors flex items-center justify-center gap-2"
        >
          <X className="w-4 h-4" />
          Clear {totalFilters} filter{totalFilters !== 1 ? 's' : ''}
        </button>
      )}

      {/* Filter Sections */}
      <div className="space-y-2.5">
        {filters.map((section) => {
          const isOpen = openSections.includes(section.id)
          const sectionFilters = selectedFilters[section.id] || []
          const hasSelectedFilters = sectionFilters.length > 0
          
          return (
            <div 
              key={section.id} 
              className={`rounded-2xl overflow-hidden transition-all ${
                isOpen ? 'bg-gradient-to-br from-zinc-50 to-zinc-100/50' : 'bg-white'
              } border ${hasSelectedFilters ? 'border-zinc-900 shadow-sm' : 'border-zinc-200'}`}
            >
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/50 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`text-[15px] font-semibold ${
                    hasSelectedFilters ? 'text-zinc-900' : 'text-zinc-700'
                  }`}>
                    {section.title}
                  </span>
                  {hasSelectedFilters && (
                    <span className="bg-zinc-900 text-white text-[10px] font-bold px-2 py-1 rounded-full min-w-[20px] text-center leading-none">
                      {sectionFilters.length}
                    </span>
                  )}
                </div>
                <ChevronDown 
                  className={`w-4 h-4 text-zinc-400 transition-all duration-300 ${
                    isOpen ? 'rotate-180 text-zinc-900' : ''
                  }`}
                />
              </button>
              
              {/* Section Options */}
              <div className={`transition-all duration-300 ease-out ${
                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              } overflow-hidden`}>
                <div className="px-5 pb-5">
                  <div className="space-y-1.5">
                    {section.options.map((option) => {
                      const isSelected = sectionFilters.includes(option.id)
                      
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleFilterChange(section.id, option.id, !isSelected)}
                          className={`w-full text-left px-4 py-2.5 rounded-xl transition-all ${
                            isSelected
                              ? 'bg-zinc-900 text-white shadow-sm'
                              : 'bg-white/80 text-zinc-600 hover:bg-white hover:text-zinc-900 hover:shadow-sm'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className={`text-sm font-medium ${
                              isSelected ? 'text-white' : ''
                            }`}>
                              {option.label}
                            </span>
                            {isSelected && (
                              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                                <path
                                  d="M13 4L6 11L3 8"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Active Filters Tags */}
      {totalFilters > 0 && (
        <div className="mt-4 p-4 bg-gradient-to-br from-zinc-50 to-zinc-100/50 rounded-2xl border border-zinc-200">
          <div className="flex flex-wrap gap-2">
            {Object.entries(selectedFilters).map(([sectionId, options]) =>
              options.map((optionId) => {
                const section = filters.find(f => f.id === sectionId)
                const option = section?.options.find(o => o.id === optionId)
                if (!option) return null

                return (
                  <span
                    key={`${sectionId}-${optionId}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-xs font-medium text-zinc-700 shadow-sm"
                  >
                    {option.label}
                    <button
                      onClick={() => handleFilterChange(sectionId, optionId, false)}
                      className="hover:text-zinc-900 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// Default filter data
export const defaultFilters: FilterSection[] = [
  {
    id: 'category',
    title: 'Category',
    type: 'checkbox',
    options: [
      { id: 'comedy', label: 'Comedy' },
      { id: 'music', label: 'Music' },
      { id: 'workshop', label: 'Workshop' },
      { id: 'kids', label: 'Kids' },
      { id: 'exhibition', label: 'Exhibition' },
      { id: 'others', label: 'Others' },
    ]
  },
  {
    id: 'date',
    title: 'Date',
    type: 'checkbox',
    options: [
      { id: 'today', label: 'Today' },
      { id: 'tomorrow', label: 'Tomorrow' },
      { id: 'this-week', label: 'This Week' },
      { id: 'this-month', label: 'This Month' },
      { id: 'others', label: 'Others' },
    ]
  },
  {
    id: 'language',
    title: 'Language',
    type: 'checkbox',
    options: [
      { id: 'english', label: 'English' },
      { id: 'hindi', label: 'Hindi' },
      { id: 'punjabi', label: 'Punjabi' },
      { id: 'others', label: 'Others' },
    ]
  },
  {
    id: 'price',
    title: 'Price',
    type: 'checkbox',
    options: [
      { id: 'free', label: 'Free' },
      { id: 'under-1000', label: 'Under ₹1000' },
      { id: 'under-2000', label: 'Under ₹2000' },
      { id: 'above-2000', label: 'Above ₹2000' },
    ]
  },
  {
    id: 'age-rating',
    title: 'Age Rating',
    type: 'checkbox',
    options: [
      { id: 'u', label: 'U' },
      { id: 'ua', label: 'U/A' },
      { id: 'a', label: 'A' },
      { id: 'pg13', label: 'PG13' },
    ]
  }
]
