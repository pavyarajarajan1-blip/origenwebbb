import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Target, Eye, Users, ArrowRight } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'

const pillars = [
  {
    icon: Target,
    title: 'Technology with Purpose',
    text: 'Every solution we build serves communities, students, and NGOs.',
    color: 'from-blue-400 to-blue-700',
    lightColor: 'bg-blue-100 dark:bg-blue-950/50',
  },
  {
    icon: Eye,
    title: 'Human-Centered Innovation',
    text: 'We design for real people - accessible, intuitive, and impactful.',
    color: 'from-blue-500 to-blue-800',
    lightColor: 'bg-purple-100 dark:bg-purple-950/50',
  },
  {
    icon: Users,
    title: 'Strategic Partnerships',
    text: 'Collaborating with organizations to drive meaningful social change.',
    color: 'from-sky-400 to-blue-700',
    lightColor: 'bg-green-100 dark:bg-green-950/50',
  },
]

export function AboutPreview() {
  return (
    <section className="py-20 md:py-28 section-band relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/25 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-blue-100/25 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          label="About ORIGEN"
          title="Who We Are & Why We're Different"
          subtitle="ORIGEN exists to prove that technology can uplift society — not just businesses. We combine innovation with social purpose."
          align="left"
        />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {pillars.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="p-8 rounded-2xl surface-card glow-hover border border-transparent hover:border-white/20 backdrop-blur cursor-pointer group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                <item.icon size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-origen-blue transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-origen-muted leading-relaxed group-hover:text-origen-fg transition-colors">
                {item.text}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-origen-blue opacity-0 group-hover:opacity-100 transition-opacity">
                Discover more
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="mt-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-origen-blue font-medium hover:gap-4 transition-all group"
          >
            <span>Learn our full story</span>
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
