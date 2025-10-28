// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getProductBySlug, getTestimonialsForProduct } from '@/lib/cosmic-data'
import ProductDetail from '@/components/ProductDetail'
import ProductTestimonials from '@/components/ProductTestimonials'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params
  
  const [product, testimonials] = await Promise.all([
    getProductBySlug(slug),
    getTestimonialsForProduct(slug)
  ])
  
  if (!product) {
    notFound()
  }
  
  return (
    <div className="min-h-screen bg-white">
      <ProductDetail product={product} />
      {testimonials.length > 0 && (
        <ProductTestimonials testimonials={testimonials} />
      )}
    </div>
  )
}