import ProductsGrid from '@/components/ProductsGrid'
import ProductFilters from '@/components/ProductFilters'
import { getProducts, getCollections } from '@/lib/cosmic-data'

export default async function ProductsPage() {
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections()
  ])
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-luxury-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-display mb-4 luxury-text-gradient">
            Luxury Collection
          </h1>
          <p className="text-xl text-luxury-platinum max-w-2xl">
            Discover extraordinary masterpieces crafted by the world's most prestigious artisans
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <ProductFilters collections={collections} />
          </aside>
          
          <div className="lg:col-span-3">
            <ProductsGrid products={products} />
          </div>
        </div>
      </div>
    </div>
  )
}