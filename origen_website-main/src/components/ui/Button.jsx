import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  showArrow = true,
  type = 'button',
  onClick,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300'
  const variants = {
    primary:
      'bg-origen-black text-white hover:bg-zinc-800 dark:hover:bg-zinc-700 hover:shadow-lg hover:scale-105 active:scale-95',
    secondary:
      'bg-elevated text-origen-fg border-2 border-origen-black dark:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-700 shadow-sm hover:shadow-md transition-all duration-300',
    white: 'bg-white text-origen-navy hover:bg-zinc-50 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 dark:bg-white dark:text-origen-navy',
    outline: 'border-2 border-origen-black text-origen-fg hover:bg-origen-gray hover:scale-105 active:scale-95 dark:border-white dark:text-white dark:hover:bg-white/10',
  }

  const classes = `${base} ${variants[variant]} ${className}`

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  )

  const sharedProps = {
    className: `group ${classes}`,
    children: content,
  }

  if (to) {
    return <Link to={to} {...sharedProps} />
  }

  if (href) {
    return (
      <a target="_blank" rel="noopener noreferrer" href={href} {...sharedProps} />
    )
  }

  return (
    <button type={type} onClick={onClick} {...sharedProps} />
  )
}
