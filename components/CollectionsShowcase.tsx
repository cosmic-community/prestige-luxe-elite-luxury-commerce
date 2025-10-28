import { getCollections } from '@/lib/cosmic-data'
import Link from 'next/link'

export default async function CollectionsShowcase() {
  const collections = await getCollections()
  
  if (!collections || collections.length === 0) {
    return null
  }
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            Prestige <span className="luxury-text-gradient">Collections</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our curated collections of extraordinary luxury goods
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.slice(0, 4).map((collection) => {
            const imageUrl = collection.metadata?.signature_image?.imgix_url
            
            return (
              <Link
                key={collection.id}
                href={`/collections/${collection.slug}`}
                className="group relative overflow-hidden rounded-lg h-80 block"
              >
                {imageUrl && (
                  <img
                    src={`${imageUrl}?w=800&h=640&fit=crop&auto=format,compress`}
                    alt={collection.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-3xl font-display text-white mb-2 group-hover:text-luxury-gold transition-colors duration-300">
                    {collection.title}
                  </h3>
                  
                  {collection.metadata?.heritage_statement && (
                    <p className="text-luxury-platinum line-clamp-2">
                      {collection.metadata.heritage_statement}
                    </p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
        
        {collections.length > 4 && (
          <div className="text-center mt-12">
            <Link
              href="/collections"
              className="inline-block px-8 py-4 border-2 border-luxury-black text-luxury-black font-semibold rounded-sm hover:bg-luxury-black hover:text-white transition-colors duration-300"
            >
              View All Collections
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}