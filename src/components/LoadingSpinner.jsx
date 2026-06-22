export default function LoadingSpinner({ size = 'md', label = 'Loading' }) {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  }

  return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
      <div
        className={`${sizes[size]} rounded-full border-border-color border-t-accent animate-spin`}
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}
