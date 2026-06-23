import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react'
import { careerOpportunities, whyJoin, contactInfo } from '../data/content'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'

export function CareersContact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const formData = new FormData(form)
    const name = formData.get('name') || ''
    const email = formData.get('email') || ''
    const message = formData.get('message') || ''

    const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    const encoded = encodeURIComponent(text)

    // prefer whatsapp URL from contactInfo, otherwise fall back to API URL
    const baseWhatsapp = contactInfo.whatsapp || ''
    let whatsappUrl = ''
    if (baseWhatsapp) {
      const separator = baseWhatsapp.includes('?') ? '&' : '?'
      whatsappUrl = `${baseWhatsapp}${separator}text=${encoded}`
    } else {
      const whatsappNumber = '918122871550' // fallback with country code
      whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encoded}`
    }

    // open WhatsApp in a new tab/window
    window.open(whatsappUrl, '_blank')
    setSubmitted(true)
  }

  return (
    <>
      <section className="py-20 md:py-28 hero-blob">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Join Our Mission"
            title="Careers & Contacts"
          />
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading label="Opportunities" title="Open Roles & Programs" align="left" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {careerOpportunities.map((opp, i) => (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-2xl surface-card glow-hover"
              >
                <h3 className="font-heading font-semibold">{opp.title}</h3>
                <p className="mt-2 text-sm text-origen-muted">{opp.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 p-8 md:p-10 rounded-3xl theme-panel-dark">
            <h3 className="font-heading font-bold text-2xl mb-6">Why Join ORIGEN?</h3>
            <ul className="grid sm:grid-cols-2 gap-4">
              {whyJoin.map((reason) => (
                <li key={reason} className="flex items-center gap-3 text-blue-100">
                  <span className="w-2 h-2 rounded-full bg-origen-blue-light" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 section-band" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading label="Contact" title="Get In Touch" align="left" />

              <ul className="space-y-4 mb-8">
                <li>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="flex items-center gap-3 text-origen-muted hover:text-origen-blue transition-colors"
                  >
                    <Mail className="text-origen-blue" size={20} />
                    {contactInfo.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-origen-muted hover:text-origen-blue transition-colors"
                  >
                    <Phone className="text-origen-blue" size={20} />
                    {contactInfo.phone}
                  </a>
                </li>
                <li>
                  <div className="flex items-center gap-3 text-origen-muted">
                    <MapPin className="text-origen-blue" size={20} />
                    <span>Chennai, Tamil Nadu, India</span>
                  </div>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Button
                  href={contactInfo.whatsapp}
                  variant="primary"
                  showArrow={false}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </Button>
                <Button
                  href={contactInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  showArrow={false}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  Instagram
                </Button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 md:p-10 shadow-xl"
            >
              {submitted ? (
                <div className="text-center py-12">
                  <p className="text-2xl font-heading font-bold text-origen-blue">Thank you!</p>
                  <p className="mt-2 text-origen-muted">We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-page focus:outline-none focus:ring-2 focus:ring-origen-blue/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-page focus:outline-none focus:ring-2 focus:ring-origen-blue/30"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-page focus:outline-none focus:ring-2 focus:ring-origen-blue/30 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-origen-black text-white font-medium hover:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors"
                  >
                    Send Message <Send size={16} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <a
          href={contactInfo.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card flex items-center gap-3 px-5 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-shadow glow-hover"
        >
          <MessageCircle className="text-green-600" size={22} />
          <span className="text-sm font-medium">Quick inquiry</span>
        </a>
      </div>
    </>
  )
}
