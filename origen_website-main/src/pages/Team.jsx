import { motion } from 'framer-motion'
import { useState } from 'react'
import { Globe, Code2, Quote, User, ArrowLeft, ArrowRight } from 'lucide-react'
import { founder, coreTeam, isTeamPersonReady } from '../data/team'
import { departments } from '../data/content'
import { SectionHeading } from '../components/ui/SectionHeading'
import { CTASection } from '../components/home/CTASection'
import { TeamPlaceholder } from '../components/team/TeamPlaceholder'
import { Button } from '../components/ui/Button'

function MemberPhoto({ person, className = '' }) {
  if (person.image?.trim()) {
    return (
      <img
        src={person.image}
        alt={person.name}
        className={className}
      />
    )
  }

  return (
    <div
      className={`flex items-center justify-center bg-zinc-100 dark:bg-zinc-800 text-zinc-400 ${className}`}
      aria-hidden
    >
      <User size={48} />
    </div>
  )
}

export function Team() {
  const hasFounder = isTeamPersonReady(founder)
  const readyCoreTeam = coreTeam.filter(isTeamPersonReady)

  return (
    <>
      <section className="py-20 md:py-28 hero-blob">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="The Human Identity of ORIGEN"
            title="Our Team"
          />
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-origen-blue mt-6 mb-8 text-center">
            Founder Spotlight
          </p>

          {hasFounder ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-12 items-center surface-card rounded-3xl p-8 md:p-12 overflow-hidden"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-origen-blue/20 to-transparent rounded-3xl" />
                <MemberPhoto
                  person={founder}
                  className="relative w-full max-w-md mx-auto aspect-[3/4] object-cover rounded-3xl shadow-2xl"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold font-heading">{founder.name}</h2>
                {founder.role && (
                  <p className="text-origen-blue font-medium mt-1">{founder.role}</p>
                )}
                {founder.quote?.trim() && (
                  <div className="mt-6 p-6 rounded-2xl surface-card border-l-4 border-l-origen-blue">
                    <Quote className="text-origen-blue/30 mb-2" size={24} />
                    <p className="text-lg italic text-origen-fg leading-relaxed">
                      &ldquo;{founder.quote}&rdquo;
                    </p>
                  </div>
                )}
                {founder.bio?.trim() ? (
                  <p className="mt-6 text-origen-muted leading-relaxed">{founder.bio}</p>
                ) : null}
                <div className="flex gap-3 mt-6">
                  {founder.social?.linkedin?.trim() && (
                    <a
                      href={founder.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full border border-zinc-200 hover:border-origen-blue hover:text-origen-blue transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Globe size={20} />
                    </a>
                  )}
                  {founder.social?.github?.trim() && (
                    <a
                      href={founder.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full border border-zinc-200 hover:border-origen-blue hover:text-origen-blue transition-colors"
                      aria-label="GitHub"
                    >
                      <Code2 size={20} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <TeamPlaceholder
              title="Add your founder"
              description="Open src/data/team.js and fill in the founder object with name, photo, role, quote, and bio."
            />
          )}
        </div>
      </section>

      <section className="py-20 section-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Meet the Team" title="Core Team" />

          {readyCoreTeam.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {readyCoreTeam.map((member, i) => (
                <motion.article
                  key={`${member.name}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group relative p-6 rounded-2xl surface-card overflow-hidden glow-hover"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-origen-blue/0 to-origen-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <MemberPhoto
                    person={member}
                    className="w-24 h-24 rounded-full object-cover ring-4 ring-elevated shadow-md"
                  />
                  <h3 className="mt-4 font-heading font-semibold text-lg">{member.name}</h3>
                  {member.role && (
                    <p className="text-sm text-origen-blue">{member.role}</p>
                  )}
                  {member.quote?.trim() && (
                    <p className="mt-3 text-sm text-origen-muted italic">
                      &ldquo;{member.quote}&rdquo;
                    </p>
                  )}
                  {member.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-2 py-1 rounded-full bg-section border border-border text-origen-fg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2 mt-4 relative">
                    {member.social?.linkedin?.trim() && (
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-origen-blue"
                        aria-label="LinkedIn"
                      >
                        <Globe size={18} />
                      </a>
                    )}
                    {member.social?.github?.trim() && (
                      <a
                        href={member.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-origen-blue"
                        aria-label="GitHub"
                      >
                        <Code2 size={18} />
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <TeamPlaceholder
              title="Add core team members"
              description='In src/data/team.js, copy the template inside the coreTeam array for each person (name, role, image, quote, skills).'
            />
          )}
        </div>
      </section>

      <section className="py-20 section-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Our Departments" title="Structure" />
          <DepartmentsGrid departments={departments} />
        </div>
      </section>

      <CTASection />
    </>
  )
}

function DepartmentsGrid({ departments }) {
  const [page, setPage] = useState(0)
  const perPage = 3
  const pages = Math.ceil(departments.length / perPage)
  const start = page * perPage
  const displayed = departments.slice(start, start + perPage)

  return (
    <div>
      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6">
        {displayed.map((dept, i) => (
          <motion.div
            key={dept.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="p-6 rounded-2xl surface-card text-center glow-hover"
          >
            <div className="text-3xl mb-3" aria-hidden>
              {dept.emoji}
            </div>
            <h3 className="font-heading font-semibold">{dept.name}</h3>
            {dept.description && (
              <p className="mt-2 text-sm text-origen-muted">{dept.description}</p>
            )}
          </motion.div>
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
