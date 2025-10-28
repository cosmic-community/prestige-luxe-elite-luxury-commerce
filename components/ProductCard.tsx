import Link from 'next/link'
import { Product } from '@/types'
import { formatPrice, getExclusivityBadgeColor } from '@/lib/utils'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.metadata?.prestige_gallery?.[0]?.imgix_url || product.thumbnail
  const exclusivityLevel = product.metadata?.exclusivity_level?.value || ''
  const exclusivityKey = product.metadata?.exclusivity_level?.key || ''
  
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <div className="relative h-80 bg-gray-100 overflow-hidden">
          {imageUrl && (
            <img
              src={`${imageUrl}?w=600&h=640&fit=crop&auto=format,compress`}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          )}
          
          {exclusivityLevel && (
            <div className={`absolute top-4 left-4 px-4 py-2 rounded-sm text-xs font-semibold ${getExclusivityBadgeColor(exclusivityKey)}`}>
              {exclusivityLevel}
            </div>
          )}
          
          {product.metadata?.vip_concierge && (
            <div className="absolute top-4 right-4 px-4 py-2 bg-luxury-black text-luxury-gold rounded-sm text-xs font-semibold">
              VIP Concierge
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="text-sm text-luxury-gold mb-2">
            {product.metadata?.brand_heritage || ''}
          </div>
          
          <h3 className="text-2xl font-display mb-3 group-hover:text-luxury-gold transition-colors duration-300 line-clamp-2">
            {product.title}
          </h3>
          
          {product.metadata?.edition_size && (
            <p className="text-sm text-gray-600 mb-3">
              {product.metadata.edition_size}
            </p>
          )}
          
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-display text-luxury-black">
                {formatPrice(product.metadata?.investment_price || 0)}
              </div>
              {product.metadata?.original_valuation && 
               product.metadata.original_valuation > product.metadata.investment_price && (
                <div className="text-sm text-gray-500 line-through">
                  {formatPrice(product.metadata.original_valuation)}
                </div>
              )}
            </div>
            
            {product.metadata?.available && (
              <div className="text-sm font-semibold text-green-600">
                Available
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}