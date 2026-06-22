export function formatPrice(price, label = '') {
  if (price >= 1000000) {
    const val = (price / 1000000).toFixed(price % 1000000 === 0 ? 0 : 1)
    return `$${val}M${label}`
  }
  if (price >= 1000) {
    return `$${(price / 1000).toFixed(0)}K${label}`
  }
  return `$${price.toLocaleString()}${label}`
}

export function formatFullPrice(price) {
  return '$' + price.toLocaleString('en-US')
}

export function formatSqft(sqft) {
  return sqft.toLocaleString('en-US')
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function slugify(str) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function getStatusColor(status) {
  switch (status) {
    case 'for-sale': return 'bg-emerald-100 text-emerald-700'
    case 'for-rent': return 'bg-blue-100 text-blue-700'
    case 'sold': return 'bg-red-100 text-red-700'
    case 'new-listing': return 'bg-accent bg-opacity-20 text-accent-dark'
    default: return 'bg-gray-100 text-gray-700'
  }
}

export function getStatusLabel(status) {
  switch (status) {
    case 'for-sale': return 'For Sale'
    case 'for-rent': return 'For Rent'
    case 'sold': return 'Sold'
    case 'new-listing': return 'New Listing'
    default: return status
  }
}

export function getTypeLabel(type) {
  return type.charAt(0).toUpperCase() + type.slice(1)
}

export function truncate(str, len = 120) {
  if (!str || str.length <= len) return str
  return str.slice(0, len).trim() + '…'
}

export function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export function getRatingStars(rating) {
  return Array.from({ length: 5 }, (_, i) => i < Math.floor(rating) ? 'full' : i < rating ? 'half' : 'empty')
}
