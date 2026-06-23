import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, User } from 'lucide-react'
import { getAllTeamMembers } from '../../data/team'
import { SectionHeading } from '../ui/SectionHeading'
import { TeamPlaceholder } from '../team/TeamPlaceholder'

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

export function TeamPreview() {
  const team = getAllTeamMembers()

  return (
    <section className="py-20 md:py-28 section-band relative overflow-hidden">
      <div className="absolute -top-32 left-1/4 w-80 h-80 bg-blue-300/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 right-1/3 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading subtitle="The People Behind ORIGEN" title="Meet Our Team" />

        {team.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 md:gap-10 mt-12"
          >
            {team.map((member, i) => (
              <motion.div
                key={`${member.name}-${i}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="text-center group"
              >
                <div className="relative mx-auto w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-elevated shadow-lg glow-hover border-2 border-white/20">
                  <MemberPhoto person={member} className="w-full h-full object-cover" />
                </div>

                <h3 className="mt-4 font-heading font-semibold group-hover:text-origen-blue transition-colors">
                  {member.name}
                </h3>
                {member.role && (
                  <p className="text-sm text-origen-muted group-hover:text-origen-fg transition-colors">
                    {member.role}
                  </p>
                )}
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: team.length * 0.1 }}
              className="flex items-center"
            >
              <Link
                to="/team"
                className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-origen-fg font-medium text-sm text-origen-fg hover:bg-origen-fg hover:text-page transition-colors group"
              >
                View All Team
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        ) : (
          <div className="max-w-xl mx-auto">
            <TeamPlaceholder
              title="Your team will appear here"
              description="Add the founder and team in src/data/team.js. Photos go in public/team/."
            />
            <div className="text-center mt-6">
              <Link
                to="/team"
                className="inline-flex items-center gap-2 text-origen-blue font-medium hover:gap-3 transition-all"
              >
                Go to Team page <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
