import { getCollections } from '@/lib/cosmic-data'
import CollectionCard from '@/components/CollectionCard'

export default async function CollectionsPage() {
  const collections = await getCollections()
  
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-luxury-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-display mb-4 luxury-text-gradient">
            Elite Collections
          </h1>
          <p className="text-xl text-luxury-platinum max-w-2xl">
            Curated collections of the world's most prestigious luxury goods
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {collections.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-600">No collections available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collections.map((collection) => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}