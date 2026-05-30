import { motion } from 'framer-motion'
import { useRef } from 'react'

const variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
}) {
  const ref = useRef(null)

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
      variants={variants}
      className={className}
    >
      <Component>{children}</Component>
    </motion.div>
  )
}
