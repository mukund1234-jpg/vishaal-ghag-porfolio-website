import { motion } from 'framer-motion'

export function Reveal({ text, as = 'h2', className = '' }) {
  const Tag = as
  return (
    <Tag className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} aria-hidden className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.6 }}>{w}</motion.span>
      ))}
    </Tag>
  )
}

export function Card({ children, className = '', delay = 0 }) {
  return (
    <motion.div className={`clay p-8 ${className}`}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      whileHover={{ y: -8, rotateX: 4, rotateY: -4, transition: { duration: 0.25 } }}
      transition={{ delay, duration: 0.6 }} style={{ transformPerspective: 900 }}>
      {children}
    </motion.div>
  )
}

// Shows /public/<src> when present, otherwise a soft placeholder.
export function Photo({ src, alt, hint, className = '', eager = false }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-lavender to-orange/50 ${className}`}>
      <p className="absolute inset-0 grid place-content-center text-center p-6 text-sm">{hint}</p>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'}
        className="relative h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
    </div>
  )
}
