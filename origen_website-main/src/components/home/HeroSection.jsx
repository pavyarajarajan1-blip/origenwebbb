import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { Sparkles, ArrowDown } from 'lucide-react'
import { Button } from '../ui/Button'
import { useTheme } from '../../context/ThemeContext'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
      ease: 'easeOut',
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function HeroSection() {
  const { theme } = useTheme()
  const containerRef = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    function updateOffset() {
      const logo = document.querySelector('header img[alt="ORIGEN"]')
      const container = containerRef.current
      if (!logo || !container) return setOffset(0)
      const logoRect = logo.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()
      const delta = Math.round(logoRect.left - containerRect.left)
      setOffset(delta)
    }
    updateOffset()
    window.addEventListener('resize', updateOffset)
    return () => window.removeEventListener('resize', updateOffset)
  }, [])

  const heroRef = useRef(null)

  function scrollToNext() {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const target = window.scrollY + rect.top + rect.height
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  return (
    <section ref={heroRef} className="relative overflow-hidden min-h-[70vh] flex items-center">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        src="/orivideo.mp4"
        style={{ filter: 'brightness(1.1) contrast(1.05)' }}
      />

      {/* Theme-aware translucent gradient overlay above the video for high contrast readability */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/75 via-black/50 to-black/20"
      />

      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12 relative z-20">
        <div className="flex flex-col lg:flex-row items-start lg:justify-start">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-7/12 text-left"
            style={{ transform: `translateX(${offset}px)` }}
          >
            <motion.div variants={itemVariants} className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-origen-blue-light" />
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-origen-blue-light">
                  The Future of Innovation
                </p>
              </div>

              <h1 className="font-extrabold leading-tight tracking-tight max-w-2xl">
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-6xl text-white drop-shadow-lg">Building Technology</span>
                <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2 text-origen-blue-light drop-shadow-lg">That Changes Lives</span>
              </h1>
            </motion.div>

            {/* Founder's Quote Overlay */}
            <motion.div 
              variants={itemVariants} 
              className="mt-6 border-l-4 border-origen-blue-light pl-4 max-w-xl"
            >
              <p className="text-sm sm:text-base md:text-lg italic text-zinc-200 font-medium leading-relaxed drop-shadow-md">
                &ldquo;Great ideas should not remain as ideas—they should become solutions that create real impact.&rdquo;
              </p>
              <p className="text-xs text-zinc-400 mt-1 font-semibold tracking-wider uppercase">
                — Sharan Kumar, Founder
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-4">
              <div>
                <Button 
                  to="/services" 
                  className="bg-origen-blue! text-white! hover:bg-blue-600! hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20 border-2 border-origen-blue! hover:border-blue-600!"
                >
                  Explore Services
                </Button>
              </div>
              <div>
                <Button 
                  to="/careers-contact" 
                  variant="outline" 
                  className="border-white! text-white! bg-transparent! hover:bg-white/10! hover:text-white! hover:scale-105 active:scale-95"
                >
                  Join Our Mission
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
          <button
            onClick={scrollToNext}
            aria-label="Scroll to next section"
            className="p-3 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 active:scale-95 transition-transform"
          >
            <ArrowDown size={24} className="text-origen-blue/60" />
          </button>
        </div>
      </div>
    </section>
  )
}
