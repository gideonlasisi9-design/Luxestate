import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { classNames } from '../utils'

const VARIANTS = {
  primary: 'bg-accent text-primary hover:bg-accent-light shadow-accent',
  secondary: 'border-2 border-accent text-accent hover:bg-accent hover:text-primary bg-transparent',
  dark: 'bg-primary text-white hover:bg-opacity-90',
  ghost: 'text-white hover:bg-white/10 bg-transparent',
  outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white bg-transparent',
}

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  icon: Icon,
  iconPosition = 'right',
  className = '',
  disabled = false,
  fullWidth = false,
  ariaLabel,
}) {
  const classes = classNames(
    'inline-flex items-center justify-center gap-2 rounded-lg font-heading font-semibold tracking-wide transition-all duration-300',
    VARIANTS[variant],
    SIZES[size],
    fullWidth && 'w-full',
    disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
    className
  )

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4" />}
    </>
  )

  const motionProps = {
    whileHover: disabled ? {} : { y: -2 },
    whileTap: disabled ? {} : { y: 0 },
  }

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes} aria-label={ariaLabel}>
          {content}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} className={classes} aria-label={ariaLabel} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      </motion.div>
    )
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </motion.button>
  )
}
