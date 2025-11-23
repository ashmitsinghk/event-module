'use client'

import React from 'react'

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
  selectedFilters?: Record<string, string[]>; // Add this prop
}

export default function DesktopSidebarFilters({ filters, onFilterChange, selectedFilters = {} }: Props) {
  const handleFilterChange = (sectionId: string, optionId: string, isChecked: boolean) => {
    const currentSelection = selectedFilters[sectionId] || []
    let newSelection: string[]

    if (isChecked) {
      newSelection = [...currentSelection, optionId]
    } else {
      newSelection = currentSelection.filter(id => id !== optionId)
    }

    onFilterChange?.(sectionId, newSelection)
  }

  const clearFilters = () => {
    filters.forEach(section => {
      onFilterChange?.(section.id, [])
    })
  }

  const hasActiveFilters = Object.values(selectedFilters).some(arr => arr.length > 0)

  return (
    <div className="w-[300px] sticky top-[140px] h-fit">
      {/* Header with Clear All */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[24px] font-bold text-black">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-[14px] text-sky-600 hover:text-sky-700 font-medium transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Filter Sections */}
      <div className="space-y-[24px]">
        {filters.map((section) => (
          <div key={section.id}>
            {/* Section Header */}
            <h4 className="text-[18px] font-semibold text-black mb-[12px]">{section.title}</h4>
            
            {/* Section Options */}
            <div className="flex flex-wrap gap-[8px]">
              {section.options.map((option) => {
                const isSelected = (selectedFilters[section.id] || []).includes(option.id)
                return (
                  <button
                    key={option.id}
                    onClick={() => handleFilterChange(section.id, option.id, !isSelected)}
                    className={`px-4 py-2 rounded-full border text-[14px] font-medium transition-all duration-200 ${
                      isSelected
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-gray-300 hover:border-black hover:bg-gray-50'
                    }`}
                    aria-pressed={isSelected}
                  >
                    {option.label}
                    {option.count !== undefined && (
                      <span className={`ml-1.5 ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                        ({option.count})
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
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
      { id: 'under-2000', label: '₹1000 - ₹2000' },
      { id: 'above-2000', label: 'Above ₹2000' },
    ]
  },
  {
    id: 'age-rating',
    title: 'Age Rating',
    type: 'checkbox',
    options: [
      { id: 'all', label: 'All Ages' },
      { id: '13+', label: '13+' },
      { id: '18+', label: '18+' },
      { id: 'pg13', label: 'PG13' },
    ]
  }
]