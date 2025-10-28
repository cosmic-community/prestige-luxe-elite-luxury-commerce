import { getTestimonials } from '@/lib/cosmic-data'
import TestimonialCard from './TestimonialCard'

export default async function TestimonialsSection() {
  const testimonials = await getTestimonials()
  
  if (!testimonials || testimonials.length === 0) {
    return null
  }
  
  return (
    <section id="testimonials" className="py-20 bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display mb-4">
            <span className="luxury-text-gradient">Distinguished</span> Clientele
          </h2>
          <p className="text-xl text-luxury-platinum max-w-2xl mx-auto">
            Hear from collectors who have acquired exceptional pieces through our service
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}