import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-display luxury-text-gradient mb-4">
              Prestige Luxe
            </h3>
            <p className="text-luxury-platinum mb-6 max-w-md">
              The world's most prestigious luxury marketplace, connecting discerning collectors 
              with extraordinary masterpieces from heritage brands.
            </p>
          </div>
          
          <div>
            <h4 className="text-luxury-gold font-display text-lg mb-4">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-luxury-platinum hover:text-luxury-gold transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/collections" className="text-luxury-platinum hover:text-luxury-gold transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-luxury-gold font-display text-lg mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              <li className="text-luxury-platinum">VIP Concierge</li>
              <li className="text-luxury-platinum">Authentication</li>
              <li className="text-luxury-platinum">White Glove Delivery</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-luxury-gold/20 mt-12 pt-8 text-center text-luxury-platinum">
          <p>&copy; {new Date().getFullYear()} Prestige Luxe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}