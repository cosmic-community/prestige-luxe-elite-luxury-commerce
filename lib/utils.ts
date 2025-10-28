export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function getExclusivityBadgeColor(level: string): string {
  const colors: Record<string, string> = {
    'ultra_rare': 'bg-luxury-gold text-luxury-black',
    'limited': 'bg-luxury-darkGold text-white',
    'exclusive': 'bg-luxury-platinum text-luxury-black',
    'signature': 'bg-gray-800 text-luxury-gold',
  }
  return colors[level] || 'bg-gray-600 text-white'
}

export function getRatingStars(rating: string): string {
  const stars: Record<string, string> = {
    '5': '★★★★★',
    '4': '★★★★☆',
    '3': '★★★☆☆',
  }
  return stars[rating] || '★★★★★'
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '')
}