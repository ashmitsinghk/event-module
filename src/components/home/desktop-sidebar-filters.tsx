import React, { useState } from 'react'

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
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(filters.map(f => f.id)))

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
    setExpandedSections(prev => {
      const newSet = new Set(prev)
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId)
      } else {
        newSet.add(sectionId)
      }
      return newSet
    })
  }

  const clearAllFilters = () => {
    setSelectedFilters({})
    filters.forEach(filter => {
      onFilterChange?.(filter.id, [])
    })
  }

  return (
    <div className="w-64 bg-white rounded-lg border border-gray-200 p-6 sticky top-6 h-fit mr-24">
      {/* Filter Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={clearAllFilters}
          className="text-sm text-sky-600 hover:text-sky-700 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Filter Sections */}
      <div className="space-y-6">
        {filters.map((section) => (
          <div key={section.id} className="border-b border-gray-100 pb-6 last:border-b-0 last:pb-0">
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="flex items-center justify-between w-full text-left mb-4"
            >
              <h4 className="font-medium text-gray-900">{section.title}</h4>
              <svg
                className={`w-4 h-4 text-gray-500 transition-transform ${
                  expandedSections.has(section.id) ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Section Options */}
            {expandedSections.has(section.id) && (
              <div className="space-y-3">
                {section.options.map((option) => (
                  <label
                    key={option.id}
                    className="flex items-center space-x-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={(selectedFilters[section.id] || []).includes(option.id)}
                      onChange={(e) => handleFilterChange(section.id, option.id, e.target.checked)}
                      className="w-4 h-4 text-sky-600 border-gray-300 rounded focus:ring-sky-500 focus:ring-2"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 flex-1">
                      {option.label}
                    </span>
                    {option.count && (
                      <span className="text-xs text-gray-500">({option.count})</span>
                    )}
                  </label>
                ))}
              </div>
            )}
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
      { id: 'comedy', label: 'Comedy', count: 12 },
      { id: 'music', label: 'Music', count: 8 },
      { id: 'workshop', label: 'Workshop', count: 5 },
      { id: 'kids', label: 'Kids', count: 3 },
      { id: 'exhibition', label: 'Exhibition', count: 7 },
      { id: 'others', label: 'Others', count: 15 },
    ]
  },
  {
    id: 'date',
    title: 'Date',
    type: 'radio',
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
      { id: 'english', label: 'English', count: 20 },
      { id: 'hindi', label: 'Hindi', count: 15 },
      { id: 'punjabi', label: 'Punjabi', count: 8 },
      { id: 'others', label: 'Others', count: 5 },
    ]
  },
  {
    id: 'price',
    title: 'Price',
    type: 'radio',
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