import { motion } from 'framer-motion'

export function SectionHeading({ label, title, subtitle, align = 'center', light = false }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div className={`max-w-3xl mb-12 md:mb-16 ${alignClass}`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 justify-center md:justify-start mb-6"
        >
          {align === 'center' && (
            <div className="w-2 h-2 rounded-full bg-origen-blue" />
          )}
          <p
            className={`text-xs font-semibold tracking-[0.2em] uppercase bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent inline-block ${
              light ? 'from-blue-200 to-blue-100' : ''
            }`}
          >
            {label}
          </p>
          {align === 'center' && (
            <div className="w-2 h-2 rounded-full bg-origen-blue" />
          )}
        </motion.div>
      )}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className={`mb-3 text-sm md:text-base leading-relaxed ${
            light ? 'text-blue-100/80' : 'text-origen-muted dark:text-zinc-400'
          }`}
        >
          {subtitle}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25, duration: 0.8 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-origen-fg via-blue-700 to-blue-500 bg-clip-text text-transparent ${
          light ? 'from-white via-blue-200 to-blue-100' : ''
        }`}
      >
        {title}
      </motion.h2>
    </motion.div>
  )
}
