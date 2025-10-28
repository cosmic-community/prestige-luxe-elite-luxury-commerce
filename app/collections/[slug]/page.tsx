// app/collections/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getCollectionBySlug, getProductsByCollection } from '@/lib/cosmic-data'
import ProductsGrid from '@/components/ProductsGrid'
import { stripHtml } from '@/lib/utils'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params
  
  const collection = await getCollectionBySlug(slug)
  
  if (!collection) {
    notFound()
  }
  
  const products = await getProductsByCollection(collection.id)
  
  const description = collection.metadata?.prestige_description 
    ? stripHtml(collection.metadata.prestige_description)
    : ''
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Collection Header */}
      <div className="relative h-[400px] bg-luxury-black">
        {collection.metadata?.signature_image && (
          <img
            src={`${collection.metadata.signature_image.imgix_url}?w=1920&h=800&fit=crop&auto=format,compress`}
            alt={collection.title}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent" />
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12">
          <h1 className="text-5xl md:text-6xl font-display mb-4 text-white">
            {collection.title}
          </h1>
          
          {collection.metadata?.heritage_statement && (
            <p className="text-xl text-luxury-gold max-w-3xl mb-4">
              {collection.metadata.heritage_statement}
            </p>
          )}
          
          {description && (
            <p className="text-lg text-luxury-platinum max-w-3xl">
              {description}
            </p>
          )}
        </div>
      </div>
      
      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-display mb-2">
            Collection Masterpieces
          </h2>
          <p className="text-gray-600">
            {products.length} {products.length === 1 ? 'item' : 'items'} in this collection
          </p>
        </div>
        
        <ProductsGrid products={products} />
      </div>
    </div>
  )
}