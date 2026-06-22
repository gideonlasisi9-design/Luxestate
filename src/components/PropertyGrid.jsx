import PropertyCard from './PropertyCard'
import EmptyState from './EmptyState'

export default function PropertyGrid({ properties, view = 'grid' }) {
  if (!properties || properties.length === 0) {
    return <EmptyState />
  }

  if (view === 'list') {
    return (
      <div className="flex flex-col gap-5">
        {properties.map((property, i) => (
          <PropertyCard key={property.id} property={property} index={i} listView />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property, i) => (
        <PropertyCard key={property.id} property={property} index={i} />
      ))}
    </div>
  )
}
