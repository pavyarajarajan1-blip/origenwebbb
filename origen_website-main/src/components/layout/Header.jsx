import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/content'
import { Button } from '../ui/Button'
import { ThemeToggle } from '../ui/ThemeToggle'
import { useTheme } from '../../context/ThemeContext'
import logoImage from '../../assets/logo.jpeg'
import logoDarkImage from '../../assets/logo-dark.jpeg'

export function Header() {
  const [open, setOpen] = useState(false)
  const { theme } = useTheme()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-300 dark:border-zinc-800 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
            <div className="flex flex-col items-start leading-none">
              <img
                src={theme === 'dark' ? logoDarkImage : logoImage}
                alt="ORIGEN"
                className="w-12 h-12 sm:w-16 md:w-20 lg:w-24 object-contain"
                style={{ imageRendering: 'auto' }}
              />
              <p className="text-[10px] text-origen-muted uppercase mt-1 leading-tight tracking-wider">Where Future Begins</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-origen-blue'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-origen-fg'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-origen-blue" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Button to="/careers-contact" showArrow className="px-5 py-2.5 text-xs shadow-sm hover:scale-105 active:scale-95">
              Let&apos;s Connect
            </Button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              className="p-2 text-origen-fg"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-origen-blue'
                    : 'text-zinc-700 dark:text-zinc-200'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 px-4">
            <Button to="/careers-contact" className="w-full justify-center py-2.5 text-sm">
              Let&apos;s Connect
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
