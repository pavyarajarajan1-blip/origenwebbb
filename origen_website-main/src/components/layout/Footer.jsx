import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Send, Share2, Globe, Play } from 'lucide-react'
import { footerLinks, contactInfo } from '../../data/content'

function SocialIcon({ href, children, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-origen-blue hover:border-origen-blue transition-colors"
    >
      {children}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="section-band border-t border-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-origen-blue flex items-center justify-center invisible" aria-hidden="true">
                <div className="w-4 h-4 rounded-full bg-origen-blue" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg">ORIGEN</span>
              </div>
            </Link>
            <p className="mt-4 text-sm text-origen-muted leading-relaxed max-w-sm">
              ORIGEN creates impactful digital solutions for communities, students, NGOs, and
              organizations through innovation and technology.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.quick.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-origen-muted hover:text-origen-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Our Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-origen-muted hover:text-origen-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Get In Touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2 text-sm text-origen-muted hover:text-origen-blue"
                >
                  <Mail size={16} className="text-origen-blue shrink-0" />
                  {contactInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 text-sm text-origen-muted hover:text-origen-blue"
                >
                  <Phone size={16} className="text-origen-blue shrink-0" />
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-origen-muted">
                  <MapPin size={16} className="text-origen-blue shrink-0" />
                  <span>Chennai, Tamil Nadu, India</span>
                </div>
              </li>
            </ul>

            <div className="mt-6">
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                Instagram
              </a>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium text-origen-fg mb-2">Stay updated</p>
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 min-w-0 px-3 py-2 text-sm rounded-lg border border-border bg-page focus:outline-none focus:ring-2 focus:ring-origen-blue/30"
                />
                <button
                  type="submit"
                  className="p-2 rounded-lg bg-origen-black text-white hover:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors"
                  aria-label="Subscribe"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-sm text-origen-muted">
            © {new Date().getFullYear()} ORIGEN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
