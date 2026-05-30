import { motion } from 'framer-motion'

export default function Card({ children, className = '', hover = false }) {
  const base =
    'rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-200/50 dark:border-slate-800/80 dark:bg-slate-900/60 dark:shadow-none sm:p-10'

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 20px 40px -12px rgba(79, 70, 229, 0.15)' }}
        transition={{ duration: 0.25 }}
        className={`${base} ${className}`}
      >
        {children}
      </motion.div>
    )
  }

  return <div className={`${base} ${className}`}>{children}</div>
}
