import { Button } from '../ui/Button'

export function CTASection() {
  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl" />

      <div
        className="max-w-7xl mx-auto cta-gradient rounded-3xl overflow-hidden relative"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-400/30 via-blue-300/20 to-transparent" />
        </div>

        {/* Main content */}
        <div className="relative grid lg:grid-cols-3 gap-8 items-center p-10 md:p-16 z-10">
          <div className="lg:col-span-1">
            <h2 style={{ color: '#FFFFFF' }} className="text-3xl md:text-4xl font-bold font-heading leading-tight">
              Let&apos;s Build The Future Together.
            </h2>
            <p className="mt-4 text-blue-100/80 text-sm md:text-base leading-relaxed">
              Partner with ORIGEN to create technology that empowers communities and changes lives.
            </p>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center lg:col-span-1">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-lg pointer-events-none" />
              <Button to="/careers-contact" variant="white" showArrow>
                Contact ORIGEN
              </Button>
            </div>
          </div>

          <div className="hidden lg:flex justify-end items-end relative">
            <div className="relative w-48 h-40">
              <div className="absolute bottom-0 right-8 w-16 h-24 bg-white/10 rounded-t-full backdrop-blur" />
              <div className="absolute bottom-0 right-24 w-14 h-20 bg-white/15 rounded-t-full backdrop-blur" />
              <div className="absolute bottom-0 right-40 w-12 h-16 bg-white/20 rounded-t-full backdrop-blur" />
              <div className="absolute bottom-0 right-4 w-20 h-32 bg-gradient-to-t from-blue-300/60 to-transparent rounded-lg blur-sm" />
            </div>
          </div>
        </div>

        {/* Accent lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </section>
  )
}
