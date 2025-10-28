import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-luxury-black text-white sticky top-0 z-50 border-b border-luxury-gold/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-display luxury-text-gradient">
              Prestige Luxe
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/products" 
              className="text-luxury-platinum hover:text-luxury-gold transition-colors duration-300"
            >
              Products
            </Link>
            <Link 
              href="/collections" 
              className="text-luxury-platinum hover:text-luxury-gold transition-colors duration-300"
            >
              Collections
            </Link>
            <Link 
              href="/#testimonials" 
              className="text-luxury-platinum hover:text-luxury-gold transition-colors duration-300"
            >
              Testimonials
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="px-6 py-2 bg-luxury-gold text-luxury-black font-medium rounded-sm hover:bg-luxury-darkGold transition-colors duration-300">
              Contact
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}