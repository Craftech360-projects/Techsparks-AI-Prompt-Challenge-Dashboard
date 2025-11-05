'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Category, CATEGORIES } from '@/lib/supabase';

interface CategoryFilterProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-black/90 backdrop-blur-sm px-4 py-2 shadow-md"
      >
        <span className="font-medium">{selectedCategory}</span>
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 left-0 bg-white shadow-lg z-20 min-w-[200px] overflow-hidden">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => {
                  onCategoryChange(category);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 text-left hover:bg-gray-100 text-black transition-colors ${
                  selectedCategory === category ? 'bg-red-50 text-red-600 font-medium' : ''
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
