import { motion } from 'framer-motion'
import { useState } from 'react'
import { services, projects } from '../data/content'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ServiceIcon } from '../components/ui/ServiceIcon'
import { Button } from '../components/ui/Button'
import { CTASection } from '../components/home/CTASection'
import { ArrowLeft, ArrowRight } from 'lucide-react'

function ProjectsGrid({ projects }) {
  const [page, setPage] = useState(0)
  const perPage = 3
  const pages = Math.ceil(projects.length / perPage)
  const start = page * perPage
  const displayed = projects.slice(start, start + perPage)

  return (
    <div>
      <div className="grid md:grid-cols-3 gap-6">
        {displayed.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl overflow-hidden surface-card glow-hover"
          >
            <div className="h-40 bg-gradient-to-br from-zinc-800 to-origen-navy flex items-center justify-center relative">
              <div className="w-32 h-56 bg-zinc-900 rounded-2xl border-4 border-zinc-700 shadow-2xl flex items-center justify-center">
                <div className="w-full h-8 bg-origen-blue/30 rounded" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 h-16 bg-white/10 backdrop-blur rounded-lg" />
            </div>
            <div className="p-6">
              <span className="text-xs font-medium text-origen-blue">{project.category}</span>
              <h3 className="mt-2 font-heading font-bold text-lg">{project.title}</h3>
              <p className="mt-2 text-sm text-origen-muted">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 rounded-md bg-section font-medium text-origen-fg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.url && (
                <div className="mt-4">
                  <Button href={project.url} variant="outline" showArrow={false}>
                    Visit Site
                  </Button>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-6 flex justify-center items-center gap-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            showArrow={false}
          >
            <ArrowLeft size={16} />
          </Button>

          <div className="text-sm text-origen-muted">{page + 1} / {pages}</div>

          <Button
            type="button"
            variant="secondary"
            onClick={() => setPage((p) => Math.min(p + 1, pages - 1))}
            showArrow={false}
          >
            <ArrowRight size={16} />
          </Button>
        </div>
      )}
    </div>
  )
}

const serviceDetails = [
  {
    title: 'Mobile Apps',
    items: ['Android apps', 'Community apps', 'NGO systems'],
    icon: 'smartphone',
  },
  {
    title: 'Websites',
    items: ['NGO websites', 'Business websites', 'Event platforms'],
    icon: 'monitor',
  },
  {
    title: 'Student Platforms',
    items: ['Internship systems', 'Learning platforms', 'Community Connect initiatives'],
    icon: 'graduation',
  },
  {
    title: 'Social Impact Solutions',
    items: ['Volunteer systems', 'Donation platforms', 'Awareness applications'],
    icon: 'heart',
  },
]

export function Services() {
  return (
    <>
      <section className="py-20 md:py-28 hero-blob">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="What We Build"
            title="Services and Portfolios"
          />
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-20">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="p-6 rounded-2xl surface-card glow-hover text-center"
              >
                <ServiceIcon name={service.icon} className="premium-icon--sm mx-auto mb-3" />
                <h3 className="font-heading font-semibold text-sm">{service.title}</h3>
              </motion.div>
            ))}
          </div>

          <SectionHeading label="Capabilities" title="Development Expertise" align="left" />

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            {serviceDetails.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 p-8 rounded-2xl surface-card"
              >
                <ServiceIcon name={cat.icon} className="premium-icon--lg" />
                <div>
                  <h3 className="font-heading font-bold text-xl">{cat.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="text-sm text-origen-muted flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-origen-blue" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 section-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Featured Work" title="Project Showcase" />

          <ProjectsGrid projects={projects} />
        </div>
      </section>

      <CTASection />
    </>
  )
}
