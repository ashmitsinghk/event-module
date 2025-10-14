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

  return (
    <div className="w-[300px] sticky top-[140px] h-fit">
      {/* Filter Sections */}
      <div className="space-y-[18px]">
        {filters.map((section) => (
          <div key={section.id}>
            {/* Section Header */}
            <h4 className="text-[20px] font-semibold text-black mb-[9px]">{section.title}</h4>
            
            {/* Section Options */}
            <div className="flex flex-wrap gap-[4px] ">
              {section.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    const isSelected = (selectedFilters[section.id] || []).includes(option.id)
                    handleFilterChange(section.id, option.id, !isSelected)
                  }}
                  className={`px-4 py-1.5 rounded-full border text-[14px] transition-all duration-200 ${
                    (selectedFilters[section.id] || []).includes(option.id)
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-black border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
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
      { id: 'under-1000', label: 'Under 1000' },
      { id: 'under-2000', label: 'Under 2000' },
      { id: 'above-2000', label: 'Above 2000' },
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