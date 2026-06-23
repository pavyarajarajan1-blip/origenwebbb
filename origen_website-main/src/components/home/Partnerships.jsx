import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'

const partners = [
  { name: 'Lions International', logo: '/lions-logo.png', gradient: 'from-blue-100 to-blue-200' },
  { name: 'Leo Clubs', logo: '/leo-logo.png', gradient: 'from-gray-100 to-gray-200', invert: true },
  { name: 'Global Communities', abbr: '+', gradient: 'from-blue-400 to-blue-700' },
]

export function Partnerships() {
  return (
    <section className="py-20 md:py-28 section-band relative overflow-hidden">
      <div className="absolute top-0 left-20 w-72 h-72 bg-blue-300/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-20 w-64 h-64 bg-blue-100/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-center mb-12 md:mb-16">
          <SectionHeading subtitle="Stronger Together" title="In Partnership With" />
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mt-12">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className="flex flex-col items-center gap-3 p-8 rounded-2xl surface-card min-w-[200px] glow-hover border-2 border-transparent hover:border-white/20 cursor-pointer group relative overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${partner.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
              />

              {/* Badge circle / Logo container */}
              <div
                className={`w-24 h-24 rounded-full flex items-center justify-center text-white font-heading font-bold text-xl shadow-inner bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 relative z-10`}
              >
                {partner.logo ? (
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className={`w-full h-full object-contain ${partner.invert ? 'dark:invert' : ''}`}
                  />
                ) : (
                  <div className={`w-full h-full rounded-full flex items-center justify-center bg-gradient-to-br ${partner.gradient} text-white`}>
                    {partner.abbr}
                  </div>
                )}
              </div>

              {/* Partner name */}
              <p
                className="text-sm font-semibold tracking-tight text-center text-origen-muted max-w-[180px] group-hover:text-origen-fg transition-colors relative z-10"
              >
                {partner.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
