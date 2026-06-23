import { motion } from 'framer-motion'
import { impactStats } from '../../data/content'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { ServiceIcon } from '../ui/ServiceIcon'

const iconGradients = [
  'from-blue-400 to-blue-700',
  'from-sky-400 to-blue-700',
  'from-blue-500 to-blue-800',
  'from-cyan-400 to-blue-700',
]

export function ImpactStats() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute -top-40 left-1/3 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 right-1/4 w-80 h-80 bg-blue-100/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="surface-card rounded-3xl p-8 md:p-16 backdrop-blur border border-white/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-blue-400/5 to-blue-50/5" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 relative z-10">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`text-center group cursor-pointer ${i < impactStats.length - 1 ? 'lg:border-r lg:border-white/10' : ''}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${iconGradients[i % iconGradients.length]} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity`}
                />

                <ServiceIcon name={stat.icon} size={24} className="premium-icon--lg mb-4 relative z-10" />

                <p className="text-3xl md:text-4xl font-bold font-heading bg-gradient-to-r from-blue-700 via-blue-600 to-blue-400 bg-clip-text text-transparent">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>

                <p className="mt-2 text-sm text-origen-muted font-medium group-hover:text-origen-fg transition-colors relative z-10">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
