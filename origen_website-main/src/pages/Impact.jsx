import { motion } from 'framer-motion'
import { impactStats, impactStories, impactTimeline } from '../data/content'
import { SectionHeading } from '../components/ui/SectionHeading'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { ServiceIcon } from '../components/ui/ServiceIcon'
import { CTASection } from '../components/home/CTASection'

const extendedStats = [
  ...impactStats.slice(0, 3),
  { value: 500, suffix: '+', label: 'Volunteers Connected', icon: 'handshake' },
]

export function Impact() {
  return (
    <>
      <section className="py-20 md:py-28 hero-blob">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Impact Over Products"
            title="Our Impact"
          />
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="surface-card rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {extendedStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <ServiceIcon name={stat.icon} className="premium-icon--sm mx-auto mb-3" size={24} />
                  <p className="text-3xl md:text-4xl font-bold text-origen-blue font-heading">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-origen-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Success Stories" title="Real Stories" />
          <div className="grid md:grid-cols-3 gap-6">
            {impactStories.map((story, i) => (
              <motion.div
                key={story.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl surface-card glow-hover"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-origen-blue">
                  {story.tag}
                </span>
                <h3 className="mt-3 font-heading font-bold text-xl">{story.title}</h3>
                <p className="mt-3 text-origen-muted text-sm leading-relaxed">{story.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 section-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Impact Timeline" title="Milestone" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-origen-blue/20 md:-translate-x-px" />
            {impactTimeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative flex gap-8 mb-10 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-origen-blue -translate-x-1/2 ring-4 ring-white" />
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                  <span className="text-origen-blue font-bold font-heading">{item.year}</span>
                  <h3 className="font-heading font-semibold text-lg mt-1">{item.title}</h3>
                  <p className="text-sm text-origen-muted mt-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            subtitle="Future Impact Goals"
            title="Looking Forward"
          />
        </div>
      </section>

      <CTASection />
    </>
  )
}
