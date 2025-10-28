import { getFeaturedProducts } from '@/lib/cosmic-data'
import ProductCard from './ProductCard'

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts()
  
  if (!products || products.length === 0) {
    return null
  }
  
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            Featured <span className="luxury-text-gradient">Masterpieces</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Handpicked exceptional pieces that define luxury and exclusivity
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}