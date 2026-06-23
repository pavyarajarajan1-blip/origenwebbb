import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { testimonials } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

const gradients = [
  'from-blue-500/10 to-blue-600/10',
  'from-blue-400/10 to-blue-700/10',
  'from-sky-500/10 to-blue-600/10',
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 section-band relative overflow-hidden">
      <div className="absolute top-0 right-1/3 w-80 h-80 bg-blue-100/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-blue-300/15 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading subtitle="What Partners Say" title="Testimonials" />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {testimonials.map((item, i) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="p-8 rounded-2xl surface-card glow-hover border-2 border-transparent hover:border-blue-100 dark:hover:border-blue-900 backdrop-blur relative overflow-hidden group cursor-pointer"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradients[i % gradients.length]} opacity-0 group-hover:opacity-100 transition-opacity`}
              />

              <Quote size={32} className="relative z-10 text-blue-500/60 group-hover:text-blue-700/70 mb-4 transition-colors" />

              <p className="text-origen-fg leading-relaxed relative z-10 font-medium">
                &ldquo;{item.quote}&rdquo;
              </p>

              <footer className="mt-6 relative z-10">
                <cite className="not-italic font-semibold text-sm text-transparent bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text">
                  {item.author}
                </cite>
                <p className="text-xs text-origen-muted mt-1">{item.role}</p>
              </footer>

              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
