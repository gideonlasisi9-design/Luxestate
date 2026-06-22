import { HiOutlineSearchCircle } from 'react-icons/hi'
import Button from './Button'

export default function EmptyState({
  icon: Icon = HiOutlineSearchCircle,
  title = 'No properties found',
  message = 'Try adjusting your search filters or browse all available properties.',
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4">
      <div className="w-20 h-20 rounded-full bg-surface flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-text-light" />
      </div>
      <h3 className="font-heading text-xl font-bold text-primary mb-2">{title}</h3>
      <p className="text-text-muted text-sm max-w-md mb-6">{message}</p>
      {(actionTo || onAction) && (
        <Button to={actionTo} onClick={onAction} variant="primary" size="md">
          {actionLabel || 'Browse Properties'}
        </Button>
      )}
    </div>
  )
}
