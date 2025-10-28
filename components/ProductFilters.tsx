'use client'

import { Collection } from '@/types'

interface ProductFiltersProps {
  collections: Collection[]
}

export default function ProductFilters({ collections }: ProductFiltersProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-display mb-6">Filters</h3>
      
      <div className="space-y-6">
        {/* Collections Filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Collections</h4>
          <div className="space-y-2">
            {collections.map((collection) => (
              <label key={collection.id} className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold"
                />
                <span className="ml-2 text-sm text-gray-700">{collection.title}</span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Price Range */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">Under $100,000</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">$100,000 - $500,000</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">$500,000 - $1,000,000</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">Over $1,000,000</span>
            </label>
          </div>
        </div>
        
        {/* Exclusivity Level */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Exclusivity</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">Ultra Rare</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">Limited Edition</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">Exclusive</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
              <span className="ml-2 text-sm text-gray-700">Signature</span>
            </label>
          </div>
        </div>
        
        {/* Availability */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Availability</h4>
          <label className="flex items-center">
            <input type="checkbox" className="w-4 h-4 text-luxury-gold border-gray-300 rounded focus:ring-luxury-gold" />
            <span className="ml-2 text-sm text-gray-700">Available Now</span>
          </label>
        </div>
      </div>
    </div>
  )
}