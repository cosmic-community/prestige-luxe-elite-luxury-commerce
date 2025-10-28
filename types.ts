// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
  thumbnail?: string;
}

// Collection object type
export interface Collection extends CosmicObject {
  type: 'collections';
  metadata: {
    prestige_description?: string;
    signature_image?: {
      url: string;
      imgix_url: string;
    };
    heritage_statement?: string;
  };
}

// Product exclusivity levels - MUST match content model exactly
export type ExclusivityLevel = 
  | 'ultra_rare' 
  | 'limited' 
  | 'exclusive' 
  | 'signature';

export interface ExclusivityOption {
  key: ExclusivityLevel | '';
  value: string;
}

// Product object type
export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    brand_heritage: string;
    craftsmanship_story?: string;
    investment_price: number;
    original_valuation?: number;
    certificate_number?: string;
    prestige_gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    rare_materials?: string;
    exclusivity_level: ExclusivityOption;
    edition_size?: string;
    available?: boolean;
    vip_concierge?: boolean;
    featured?: boolean;
    collections?: Collection[];
    provenance?: string;
  };
}

// Testimonial elite rating levels - MUST match content model exactly
export type EliteRating = '5' | '4' | '3';

export interface RatingOption {
  key: EliteRating;
  value: string;
}

// Testimonial object type
export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    product?: Product | string;
    elite_rating: RatingOption;
    testimonial: string;
    distinguished_client: string;
    client_location?: string;
    verified_purchase?: boolean;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
}

// Type guards for runtime validation
export function isProduct(obj: CosmicObject): obj is Product {
  return obj.type === 'products';
}

export function isCollection(obj: CosmicObject): obj is Collection {
  return obj.type === 'collections';
}

export function isTestimonial(obj: CosmicObject): obj is Testimonial {
  return obj.type === 'testimonials';
}

// Filter types for product filtering
export interface ProductFilters {
  collection?: string;
  minPrice?: number;
  maxPrice?: number;
  exclusivity?: ExclusivityLevel;
  available?: boolean;
  featured?: boolean;
}

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}