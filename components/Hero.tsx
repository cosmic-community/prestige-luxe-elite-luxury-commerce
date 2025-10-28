import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative h-screen bg-luxury-black text-white">
      <div className="absolute inset-0">
        <img
          src="https://imgix.cosmicjs.com/61a53ee0-b3d9-11f0-96ec-67710e5c8440-photo-1622434641406-a158123450f9-1761640666503.jpg?w=1920&h=1080&fit=crop&auto=format,compress"
          alt="Luxury Timepiece"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/80 to-transparent" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-7xl font-display mb-6 leading-tight">
            Where <span className="luxury-text-gradient">Extraordinary</span><br />
            Meets Timeless
          </h1>
          
          <p className="text-xl md:text-2xl text-luxury-platinum mb-8 max-w-2xl">
            Discover museum-quality masterpieces from the world's most prestigious brands. 
            From haute horlogerie to bespoke tailoring, each piece represents the pinnacle of craftsmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="px-8 py-4 bg-luxury-gold text-luxury-black font-semibold rounded-sm hover:bg-luxury-darkGold transition-colors duration-300 text-center"
            >
              Explore Collection
            </Link>
            <Link
              href="/collections"
              className="px-8 py-4 border-2 border-luxury-gold text-white font-semibold rounded-sm hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300 text-center"
            >
              View Collections
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}