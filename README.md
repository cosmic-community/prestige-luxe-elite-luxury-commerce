# Prestige Luxe - Elite Luxury Commerce

![App Preview](https://imgix.cosmicjs.com/61a53ee0-b3d9-11f0-96ec-67710e5c8440-photo-1622434641406-a158123450f9-1761640666503.jpg?w=1200&h=300&fit=crop&auto=format,compress)

An exquisite luxury e-commerce showcase featuring the world's most prestigious products: haute horlogerie timepieces, diamond-encrusted fine jewelry, bespoke vicuña tailoring, and exotic leather goods. Built with Next.js 16, Tailwind CSS, and powered by Cosmic CMS.

## ✨ Features

- 💎 **Elite Product Showcase** - Museum-quality imagery and detailed craftsmanship stories for luxury items worth up to $1.85M
- 👑 **Prestige Collections** - Curated collections with heritage statements and signature imagery
- ⭐ **Verified Client Testimonials** - Authentic reviews from distinguished collectors worldwide
- 🔍 **Investment-Grade Filtering** - Filter by collection, price range, exclusivity level, and availability
- 🎨 **Sophisticated Design** - Refined black, gold, and platinum color palette with Playfair Display and Inter typography
- 📱 **Responsive Luxury** - Flawless experience across all devices

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69007d8c271316ad9f4b6b1b&clone_repository=690082b0271316ad9f4b6be8)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Design a animative attractive luxurious content model for an e-commerce store with luxurious expensive products, collections, and customer reviews"

### Code Generation Prompt

> Based on the content model I created for "Design a animative attractive luxurious content model for an e-commerce store with luxurious expensive products, collections, and customer reviews", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS with custom luxury theme
- **CMS**: Cosmic (Headless CMS)
- **Language**: TypeScript
- **Fonts**: Playfair Display (headings), Inter (body)
- **Image Optimization**: imgix via Cosmic CDN
- **Package Manager**: bun

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun installed
- A Cosmic account with your luxury e-commerce content

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd prestige-luxe
```

2. **Install dependencies**
```bash
bun install
```

3. **Configure environment variables**

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. **Run the development server**
```bash
bun run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

### Fetching Featured Products

```typescript
import { cosmic } from '@/lib/cosmic'

export async function getFeaturedProducts() {
  try {
    const { objects: products } = await cosmic.objects
      .find({
        type: 'products',
        'metadata.featured': true
      })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail'])
      .depth(1)
    
    return products as Product[]
  } catch (error) {
    if (error.status === 404) return []
    throw new Error('Failed to fetch featured products')
  }
}
```

### Querying Products by Collection

```typescript
export async function getProductsByCollection(collectionId: string) {
  try {
    const { objects: products } = await cosmic.objects
      .find({
        type: 'products',
        'metadata.collections': collectionId
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return products as Product[]
  } catch (error) {
    if (error.status === 404) return []
    throw error
  }
}
```

### Getting Product with Testimonials

```typescript
export async function getProductWithTestimonials(slug: string) {
  try {
    // Get product
    const productResponse = await cosmic.objects
      .findOne({
        type: 'products',
        slug
      })
      .depth(1)
    
    const product = productResponse.object as Product
    
    // Get testimonials for this product
    const { objects: testimonials } = await cosmic.objects
      .find({
        type: 'testimonials',
        'metadata.product': slug
      })
      .props(['id', 'title', 'metadata'])
      .depth(1)
    
    return { product, testimonials: testimonials as Testimonial[] }
  } catch (error) {
    if (error.status === 404) return null
    throw error
  }
}
```

## 🎨 Cosmic CMS Integration

This application leverages your Cosmic bucket with three main object types:

### Products
- Brand heritage and founding year
- Craftsmanship story (HTML textarea)
- Investment price and original valuation
- Certificate number for authenticity
- Prestige gallery (multiple images)
- Rare materials description
- Exclusivity level (select-dropdown: Ultra Rare, Limited Edition, Exclusive, Signature)
- Edition size
- Availability toggle
- VIP concierge service toggle
- Featured masterpiece toggle
- Luxury collections (object relationships)
- Provenance and heritage

### Collections
- Prestige description (HTML textarea)
- Signature image
- Heritage statement

### Testimonials
- Product (object relationship)
- Elite rating (select-dropdown: 5★, 4★, 3★)
- Testimonial (HTML textarea)
- Distinguished client name
- Client location
- Verified elite purchase toggle

## 🌐 Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the deploy button above
2. Connect your GitHub repository
3. Add your environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Click the deploy button above
2. Connect your GitHub repository
3. Configure build settings:
   - Build command: `bun run build`
   - Publish directory: `.next`
4. Add environment variables in Netlify dashboard
5. Deploy!

## 📝 License

MIT License - feel free to use this project for your luxury e-commerce needs.

<!-- README_END -->