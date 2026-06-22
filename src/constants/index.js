export const PROPERTY_TYPES = [
  { value: 'all', label: 'All Types' },
  { value: 'villa', label: 'Villa' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'mansion', label: 'Mansion' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'estate', label: 'Estate' },
]

export const PROPERTY_STATUS = [
  { value: 'all', label: 'All Status' },
  { value: 'for-sale', label: 'For Sale' },
  { value: 'for-rent', label: 'For Rent' },
  { value: 'sold', label: 'Sold' },
  { value: 'new-listing', label: 'New Listing' },
]

export const BEDROOMS = [
  { value: 'any', label: 'Any' },
  { value: '1', label: '1+' },
  { value: '2', label: '2+' },
  { value: '3', label: '3+' },
  { value: '4', label: '4+' },
  { value: '5', label: '5+' },
]

export const PRICE_RANGES = [
  { value: 'any', label: 'Any Price' },
  { value: '0-1000000', label: 'Under $1M' },
  { value: '1000000-3000000', label: '$1M – $3M' },
  { value: '3000000-5000000', label: '$3M – $5M' },
  { value: '5000000-10000000', label: '$5M – $10M' },
  { value: '10000000+', label: '$10M+' },
]

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'size-desc', label: 'Largest First' },
  { value: 'featured', label: 'Featured' },
]

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/properties', label: 'Properties' },
  { path: '/favorites', label: 'Favorites' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
]

export const AMENITIES_ICONS = {
  'Swimming Pool': 'pool',
  'Home Theater': 'theater',
  'Wine Cellar': 'wine',
  'Gym & Spa': 'gym',
  'Smart Home': 'smart',
  'Private Garden': 'garden',
  'Underground Parking': 'parking',
  'Concierge Service': 'concierge',
  'Rooftop Terrace': 'rooftop',
  'Private Elevator': 'elevator',
  'Guest House': 'guest',
  'Helipad': 'helipad',
  'Yacht Dock': 'yacht',
  'Tennis Court': 'tennis',
  'Chef\'s Kitchen': 'kitchen',
  'Security System': 'security',
}

export const STATS = [
  { value: '2,400+', label: 'Properties Listed', suffix: '' },
  { value: '1,200+', label: 'Happy Clients', suffix: '' },
  { value: '98%', label: 'Client Satisfaction', suffix: '' },
  { value: '$2.4B+', label: 'Properties Sold', suffix: '' },
]

export const LOCATIONS = [
  { name: 'Beverly Hills', state: 'California', count: 142, image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80' },
  { name: 'Manhattan', state: 'New York', count: 218, image: 'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?w=600&q=80' },
  { name: 'Miami Beach', state: 'Florida', count: 97, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80' },
  { name: 'The Hamptons', state: 'New York', count: 64, image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80' },
  { name: 'Aspen', state: 'Colorado', count: 53, image: 'https://images.unsplash.com/photo-1548636878-8524e1e1a2ba?w=600&q=80' },
  { name: 'Malibu', state: 'California', count: 89, image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80' },
]

export const CATEGORIES = [
  { name: 'Villas', icon: '🏡', count: 245, color: 'from-amber-500 to-orange-500' },
  { name: 'Penthouses', icon: '🏙️', count: 128, color: 'from-blue-500 to-indigo-500' },
  { name: 'Mansions', icon: '🏰', count: 87, color: 'from-purple-500 to-pink-500' },
  { name: 'Apartments', icon: '🏢', count: 312, color: 'from-green-500 to-teal-500' },
  { name: 'Estates', icon: '🌿', count: 64, color: 'from-rose-500 to-red-500' },
  { name: 'Townhouses', icon: '🏘️', count: 156, color: 'from-cyan-500 to-blue-500' },
]
