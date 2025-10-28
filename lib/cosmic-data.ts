import { cosmic } from './cosmic'
import { 
  Product, 
  Collection, 
  Testimonial, 
  ProductFilters,
  hasStatus 
} from '@/types'

// Fetch all collections
export async function getCollections(): Promise<Collection[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'collections' })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    return response.objects as Collection[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch collections')
  }
}

// Fetch featured products
export async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'products',
        'metadata.featured': true
      })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    const products = response.objects as Product[]
    
    // Manual sorting by investment price (descending)
    return products.sort((a, b) => {
      const priceA = a.metadata?.investment_price || 0
      const priceB = b.metadata?.investment_price || 0
      return priceB - priceA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch featured products')
  }
}

// Fetch all products with optional filtering
export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
  try {
    const query: Record<string, any> = { type: 'products' }
    
    // Add filters if provided
    if (filters?.collection) {
      query['metadata.collections'] = filters.collection
    }
    
    if (filters?.exclusivity) {
      query['metadata.exclusivity_level.key'] = filters.exclusivity
    }
    
    if (filters?.available !== undefined) {
      query['metadata.available'] = filters.available
    }
    
    if (filters?.featured !== undefined) {
      query['metadata.featured'] = filters.featured
    }
    
    const response = await cosmic.objects
      .find(query)
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    let products = response.objects as Product[]
    
    // Client-side filtering for price range (Cosmic SDK doesn't support range queries)
    if (filters?.minPrice !== undefined) {
      products = products.filter(p => 
        (p.metadata?.investment_price || 0) >= filters.minPrice!
      )
    }
    
    if (filters?.maxPrice !== undefined) {
      products = products.filter(p => 
        (p.metadata?.investment_price || 0) <= filters.maxPrice!
      )
    }
    
    // Manual sorting by investment price (descending)
    return products.sort((a, b) => {
      const priceA = a.metadata?.investment_price || 0
      const priceB = b.metadata?.investment_price || 0
      return priceB - priceA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch products')
  }
}

// Fetch single product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'products',
        slug
      })
      .depth(1)
    
    return response.object as Product
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch product')
  }
}

// Fetch collection by slug
export async function getCollectionBySlug(slug: string): Promise<Collection | null> {
  try {
    const response = await cosmic.objects
      .findOne({
        type: 'collections',
        slug
      })
      .depth(1)
    
    return response.object as Collection
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch collection')
  }
}

// Fetch products by collection
export async function getProductsByCollection(collectionId: string): Promise<Product[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'products',
        'metadata.collections': collectionId
      })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    const products = response.objects as Product[]
    
    // Manual sorting by investment price (descending)
    return products.sort((a, b) => {
      const priceA = a.metadata?.investment_price || 0
      const priceB = b.metadata?.investment_price || 0
      return priceB - priceA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw error
  }
}

// Fetch testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'testimonials' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Testimonial[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch testimonials')
  }
}

// Fetch testimonials for a specific product
export async function getTestimonialsForProduct(productSlug: string): Promise<Testimonial[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'testimonials',
        'metadata.product': productSlug
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return response.objects as Testimonial[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw error
  }
}