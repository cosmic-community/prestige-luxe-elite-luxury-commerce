import { Testimonial } from '@/types'
import TestimonialCard from './TestimonialCard'

interface ProductTestimonialsProps {
  testimonials: Testimonial[]
}

export default function ProductTestimonials({ testimonials }: ProductTestimonialsProps) {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-display mb-8 text-center">
          Client <span className="luxury-text-gradient">Testimonials</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}