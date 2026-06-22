import { motion } from 'framer-motion'
import { HiOutlineHome, HiOutlineSearch } from 'react-icons/hi'
import Button from '../components/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page Not Found')

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-heading text-8xl sm:text-9xl font-bold text-primary/10 leading-none">404</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="-mt-6"
        >
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-primary mb-3">
            This Address Doesn't Exist
          </h1>
          <p className="text-text-muted mb-8">
            The page you're looking for may have been moved, sold, or never existed.
            Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button to="/" variant="primary" icon={HiOutlineHome} iconPosition="left">
              Back to Home
            </Button>
            <Button to="/properties" variant="secondary" icon={HiOutlineSearch} iconPosition="left">
              Browse Properties
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
