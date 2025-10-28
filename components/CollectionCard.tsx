import Link from 'next/link'
import { Collection } from '@/types'
import { stripHtml, truncateText } from '@/lib/utils'

interface CollectionCardProps {
  collection: Collection
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  const imageUrl = collection.metadata?.signature_image?.imgix_url
  const description = collection.metadata?.prestige_description 
    ? stripHtml(collection.metadata.prestige_description)
    : ''
  
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group block bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="relative h-64 bg-gray-100 overflow-hidden">
        {imageUrl && (
          <img
            src={`${imageUrl}?w=800&h=512&fit=crop&auto=format,compress`}
            alt={collection.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="text-3xl font-display text-white group-hover:text-luxury-gold transition-colors duration-300">
            {collection.title}
          </h3>
        </div>
      </div>
      
      <div className="p-6">
        {collection.metadata?.heritage_statement && (
          <p className="text-luxury-gold font-semibold mb-3">
            {collection.metadata.heritage_statement}
          </p>
        )}
        
        {description && (
          <p className="text-gray-700 line-clamp-3">
            {truncateText(description, 180)}
          </p>
        )}
      </div>
    </Link>
  )
}