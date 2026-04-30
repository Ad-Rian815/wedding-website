'use client'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#2B1F15 0%,#3D2E1E 40%,#1A1510 100%)' }} />

      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg,#C9A96E 0,#C9A96E 1px,transparent 0,transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Radial vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center,rgba(43,31,21,0.2) 0%,rgba(26,21,16,0.65) 100%)' }} />

      {/* Top + bottom gold bars */}
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg,transparent,#C9A96E,transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg,transparent,#C9A96E,transparent)' }} />

      {/* Content */}
      <div className="relative z-10 px-6 py-20">
        <motion.p {...fadeUp(0.1)} className="text-xs tracking-[0.3em] uppercase text-gold-light mb-6 font-light">
          Together with their families
        </motion.p>

        <motion.h1 {...fadeUp(0.25)} className="font-vibes leading-none mb-6" style={{ fontSize: 'clamp(3.5rem,11vw,7.5rem)', color: '#FDFBF8', textShadow: '0 4px 40px rgba(201,169,110,0.25)' }}>
          Sarah{' '}
          <span className="text-gold">&amp;</span>
          {' '}Michael
        </motion.h1>

        {/* Divider */}
        <motion.div {...fadeUp(0.4)} className="flex items-center gap-4 mx-auto mb-6 max-w-xs">
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg,transparent,#C9A96E)' }} />
          <div className="w-2 h-2 rotate-45 bg-gold flex-shrink-0" />
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg,#C9A96E,transparent)' }} />
        </motion.div>

        <motion.p {...fadeUp(0.5)} className="text-xs tracking-[0.25em] uppercase mb-2 font-light" style={{ color: 'rgba(253,251,248,0.75)' }}>
          Saturday, the fourteenth of June · Two Thousand &amp; Twenty-Five
        </motion.p>

        <motion.p {...fadeUp(0.6)} className="text-xs tracking-[0.15em] mb-10 text-gold-light">
          ✦ The Grand Vineyard, Napa Valley, California ✦
        </motion.p>

        <motion.a
          {...fadeUp(0.75)}
          href="#rsvp"
          className="inline-block relative overflow-hidden text-xs tracking-[0.25em] uppercase px-12 py-4 border border-gold text-warm-white group"
        >
          <span className="absolute inset-0 bg-gold translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-400 ease-in-out" />
          <span className="relative">RSVP Now</span>
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[0.6rem] tracking-[0.2em] uppercase" style={{ color: 'rgba(253,251,248,0.4)' }}>Scroll</span>
        <div className="w-px h-10 animate-scroll-pulse origin-top" style={{ background: 'linear-gradient(180deg,transparent,#C9A96E)' }} />
      </motion.div>
    </section>
  )
}
