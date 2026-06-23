import { Smartphone, Monitor, Users, GraduationCap, Heart, Handshake, Rocket, Globe } from 'lucide-react'

const icons = {
  smartphone: Smartphone,
  monitor: Monitor,
  users: Users,
  graduation: GraduationCap,
  heart: Heart,
  handshake: Handshake,
  rocket: Rocket,
  globe: Globe,
}

export function ServiceIcon({ name, size = 24, className = '' }) {
  const Icon = icons[name] || Monitor
  return (
    <span className={`premium-icon ${className}`} aria-hidden="true">
      <span className="premium-icon__glow" />
      <Icon size={size} className="premium-icon__glyph" strokeWidth={2.2} />
    </span>
  )
}
