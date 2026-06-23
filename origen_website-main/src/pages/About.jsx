import { motion } from 'framer-motion'
import { Target, Eye, Heart, Rocket, GraduationCap, Globe, Play } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { VideoModal } from '../components/ui/VideoModal'
import { CTASection } from '../components/home/CTASection'
import origenStoryImage from '../assets/images/origen-story.jpg'

const whyOrigen = [
  {
    icon: Target,
    title: 'Technology with Purpose',
    text: 'We build digital tools that solve real social challenges — not vanity projects.',
  },
  {
    icon: Heart,
    title: 'Human-Centered Innovation',
    text: 'Accessibility, empathy, and usability guide every design and engineering decision.',
  },
  {
    icon: Eye,
    title: 'Community-First Mindset',
    text: 'NGOs, students, and local leaders shape our roadmap from day one.',
  },
]

const futureGoals = [
  {
    icon: Globe,
    title: 'More NGO Support',
    text: 'Expanding digital infrastructure for humanitarian organizations worldwide.',
  },
  {
    icon: GraduationCap,
    title: 'Student Opportunities',
    text: 'Scaling internship and mentorship platforms across regions.',
  },
  {
    icon: Rocket,
    title: 'Global Digital Impact',
    text: 'Delivering open, scalable tools that communities can adopt and grow.',
  },
]

export function About() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  
  return (
    <>
      <section className="py-20 md:py-28 hero-blob">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="About ORIGEN"
            title="Why ORIGEN Exists"
            subtitle="ORIGEN is a technology-driven platform dedicated to creating innovative digital solutions that simplify everyday challenges and enhance the way people interact with technology."
            align="left"
          />
        </div>
      </section>

      <section className="py-16 section-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-origen-blue mb-3">
                Our Story
              </p>
              <h2 className="text-3xl font-bold font-heading mb-6">How ORIGEN Started</h2>
              <p className="text-origen-muted leading-relaxed mb-4">
                Founded with a vision to transform ideas into impactful solutions, ORIGEN serves as a hub for innovation, collaboration, and entrepreneurship. We develop products that seamlessly combine functionality, user experience, and innovation to address real-world needs across various sectors.
              </p>
              <p className="text-origen-muted leading-relaxed mb-8">
                Our team is committed to building scalable products that empower individuals, businesses, and communities while fostering a culture of creativity, learning, and continuous growth.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(true)}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-origen-blue text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  <span className="flex items-center justify-center w-5 h-5">
                    <Play size={18} fill="currentColor" />
                  </span>
                  <span>Watch Our Story</span>
                </button>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3]"
            >
              <img
                src={origenStoryImage}
                alt="How ORIGEN Started"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-3xl theme-panel-dark"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-300 mb-3">
              Vision
            </p>
            <h3 className="text-2xl md:text-3xl font-bold font-heading leading-snug">
              To become a globally recognized innovation ecosystem that transforms ideas into meaningful and sustainable solutions.
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 md:p-10 rounded-3xl mission-panel"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-origen-blue mb-3">
              Mission
            </p>
            <h3 className="text-2xl md:text-3xl font-bold font-heading leading-snug text-origen-fg">
              To design and develop technology-driven products that create value, solve real-world problems, and inspire the next generation of innovators and entrepreneurs.
            </h3>
          </motion.div>
        </div>
      </section>

      <section className="py-20 section-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="What Makes Us Different" title="Why ORIGEN" />
          <div className="grid md:grid-cols-3 gap-6">
            {whyOrigen.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl surface-card glow-hover"
              >
                <item.icon className="text-origen-blue mb-4" size={32} />
                <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-origen-muted">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading subtitle="Future Goals" title="Looking Ahead" />
          <div className="grid md:grid-cols-3 gap-6">
            {futureGoals.map((goal, i) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 rounded-2xl surface-card glow-hover"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-origen-blue mb-4">
                  <goal.icon size={28} />
                </div>
                <h3 className="font-heading font-semibold text-lg">{goal.title}</h3>
                <p className="mt-2 text-sm text-origen-muted">{goal.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      
      <VideoModal 
        isOpen={isVideoModalOpen} 
        onClose={() => setIsVideoModalOpen(false)} 
        videoUrl="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      />
    </>
  )
}
