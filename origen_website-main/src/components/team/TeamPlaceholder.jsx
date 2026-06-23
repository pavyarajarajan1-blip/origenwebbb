import { Users } from 'lucide-react'

export function TeamPlaceholder({ title, description }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-border bg-section p-10 md:p-14 text-center">
      <div className="w-14 h-14 mx-auto rounded-full bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-origen-blue mb-4">
        <Users size={28} />
      </div>
      <h3 className="font-heading font-semibold text-lg text-origen-fg">{title}</h3>
      <p className="mt-2 text-sm text-origen-muted max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      <p className="mt-4 text-xs font-mono text-origen-blue bg-blue-50 dark:bg-blue-950/50 inline-block px-3 py-1.5 rounded-lg">
        src/data/team.js
      </p>
    </div>
  )
}
