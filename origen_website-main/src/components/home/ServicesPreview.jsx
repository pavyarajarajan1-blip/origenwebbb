import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { ServiceIcon } from '../ui/ServiceIcon'

const cardColors = [
  'from-blue-500/10 to-blue-600/10',
  'from-blue-400/10 to-blue-700/10',
  'from-sky-500/10 to-blue-600/10',
  'from-blue-300/10 to-blue-800/10',
  'from-cyan-400/10 to-blue-700/10',
]

export function ServicesPreview() {
  return (
    <section className="py-20 md:py-28 section-band relative overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-10 w-64 h-64 bg-blue-100/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-center mb-12 md:mb-16">
          <SectionHeading
            subtitle="Smart Solutions. Real Impact."
            title="What We Do"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-12">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30, rotateY: -90 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link
                to="/services"
                className="group block h-full p-6 rounded-2xl surface-card glow-hover border-2 border-transparent hover:border-white/30 backdrop-blur overflow-hidden relative"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cardColors[i % cardColors.length]} opacity-0 group-hover:opacity-100 transition-opacity`}
                />

                <ServiceIcon name={service.icon} size={22} className="premium-icon--sm mb-4 relative z-10" />

                {/* Content */}
                <h3 className="font-heading font-semibold text-base mb-2 relative z-10 group-hover:text-origen-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-origen-muted leading-relaxed line-clamp-3 relative z-10 transition-colors">
                  {service.description}
                </p>

                {/* Arrow icon */}
                <span className="inline-flex mt-6 w-8 h-8 rounded-full border-2 border-blue-100 dark:border-blue-900 items-center justify-center text-origen-blue group-hover:border-origen-blue transition-colors relative z-10">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
