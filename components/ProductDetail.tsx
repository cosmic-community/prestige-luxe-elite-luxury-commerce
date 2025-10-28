import { Product } from '@/types'
import { formatPrice, getExclusivityBadgeColor } from '@/lib/utils'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const gallery = product.metadata?.prestige_gallery || []
  const mainImage = gallery[0]?.imgix_url || product.thumbnail
  const exclusivityLevel = product.metadata?.exclusivity_level?.value || ''
  const exclusivityKey = product.metadata?.exclusivity_level?.key || ''
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="mb-4">
            {mainImage && (
              <img
                src={`${mainImage}?w=1200&h=800&fit=crop&auto=format,compress`}
                alt={product.title}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            )}
          </div>
          
          {gallery.length > 1 && (
            <div className="grid grid-cols-3 gap-4">
              {gallery.slice(1, 4).map((image, index) => (
                <img
                  key={index}
                  src={`${image.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                  alt={`${product.title} - View ${index + 2}`}
                  className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                />
              ))}
            </div>
          )}
        </div>
        
        {/* Product Details */}
        <div>
          <div className="mb-4">
            <span className="text-luxury-gold text-sm font-semibold">
              {product.metadata?.brand_heritage || ''}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-display mb-4">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-3 mb-6">
            {exclusivityLevel && (
              <span className={`px-4 py-2 rounded-sm text-sm font-semibold ${getExclusivityBadgeColor(exclusivityKey)}`}>
                {exclusivityLevel}
              </span>
            )}
            
            {product.metadata?.vip_concierge && (
              <span className="px-4 py-2 bg-luxury-black text-luxury-gold rounded-sm text-sm font-semibold">
                VIP Concierge Service
              </span>
            )}
          </div>
          
          <div className="mb-8">
            <div className="text-5xl font-display text-luxury-black mb-2">
              {formatPrice(product.metadata?.investment_price || 0)}
            </div>
            
            {product.metadata?.original_valuation && 
             product.metadata.original_valuation > product.metadata.investment_price && (
              <div className="text-xl text-gray-500 line-through">
                Original: {formatPrice(product.metadata.original_valuation)}
              </div>
            )}
          </div>
          
          {product.metadata?.edition_size && (
            <div className="mb-6 p-4 bg-luxury-lightGold rounded-lg">
              <div className="text-sm font-semibold text-luxury-black mb-1">Edition</div>
              <div className="text-luxury-black">{product.metadata.edition_size}</div>
            </div>
          )}
          
          {product.metadata?.certificate_number && (
            <div className="mb-6 p-4 bg-gray-100 rounded-lg">
              <div className="text-sm font-semibold text-gray-600 mb-1">Certificate Number</div>
              <div className="text-gray-900 font-mono">{product.metadata.certificate_number}</div>
            </div>
          )}
          
          {product.metadata?.craftsmanship_story && (
            <div className="mb-8 prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: product.metadata.craftsmanship_story }} />
            </div>
          )}
          
          {product.metadata?.rare_materials && (
            <div className="mb-8">
              <h3 className="text-xl font-display mb-3">Rare Materials</h3>
              <p className="text-gray-700 whitespace-pre-line">
                {product.metadata.rare_materials}
              </p>
            </div>
          )}
          
          {product.metadata?.provenance && (
            <div className="mb-8">
              <h3 className="text-xl font-display mb-3">Provenance</h3>
              <p className="text-gray-700 whitespace-pre-line">
                {product.metadata.provenance}
              </p>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-luxury-gold text-luxury-black font-semibold rounded-sm hover:bg-luxury-darkGold transition-colors duration-300">
              Inquire About This Piece
            </button>
            
            {product.metadata?.available && (
              <span className="px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-sm text-center">
                Available for Acquisition
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}