import Hero from '@/components/Hero'
import FeaturedProducts from '@/components/FeaturedProducts'
import CollectionsShowcase from '@/components/CollectionsShowcase'
import TestimonialsSection from '@/components/TestimonialsSection'

export default async function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <CollectionsShowcase />
      <TestimonialsSection />
    </>
  )
}