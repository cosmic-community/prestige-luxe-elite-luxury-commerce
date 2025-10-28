import { Testimonial } from '@/types'
import { getRatingStars, stripHtml, truncateText } from '@/lib/utils'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const rating = testimonial.metadata?.elite_rating?.key || '5'
  const stars = getRatingStars(rating)
  const testimonialText = testimonial.metadata?.testimonial 
    ? stripHtml(testimonial.metadata.testimonial)
    : ''
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl text-luxury-gold">{stars}</div>
        
        {testimonial.metadata?.verified_purchase && (
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
            Verified Purchase
          </span>
        )}
      </div>
      
      <p className="text-gray-700 mb-6 line-clamp-6">
        {truncateText(testimonialText, 300)}
      </p>
      
      <div className="border-t border-gray-200 pt-4">
        <div className="font-semibold text-luxury-black">
          {testimonial.metadata?.distinguished_client || 'Anonymous'}
        </div>
        
        {testimonial.metadata?.client_location && (
          <div className="text-sm text-gray-600">
            {testimonial.metadata.client_location}
          </div>
        )}
      </div>
    </div>
  )
}