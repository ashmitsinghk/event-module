import React, { useState } from 'react'

type CategoryTab = {
  id: string;
  label: string;
  href: string;
  isActive?: boolean;
}

type Props = {
  categories: CategoryTab[];
  onCategoryChange?: (categoryId: string) => void;
}

export default function DesktopCategoryTabs({ categories, onCategoryChange }: Props) {
  const [activeTab, setActiveTab] = useState(categories.find(c => c.isActive)?.id || categories[0]?.id)

  const handleTabClick = (categoryId: string) => {
    setActiveTab(categoryId)
    onCategoryChange?.(categoryId)
  }

  return (
    <section className="bg-gray-200 w-full  shadow-sm border border-gray-200 ">
      <div className="flex items-center justify-center">
        <nav className="flex space-x-1 ">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleTabClick(category.id)}
              className={`px-6 py-3 rounded-md font-medium text-sm transition-all duration-200 ${
                activeTab === category.id
                  ? 'bg-gray-200 text-gray-900 font-bold '
                  : 'text-gray-400 hover:text-gray-900 font-medium '
              }`}
            >
              {category.label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  )
}