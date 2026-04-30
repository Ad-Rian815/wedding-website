'use client'
import { useEffect, useState } from 'react'

const WEDDING_DATE = new Date(process.env.NEXT_PUBLIC_WEDDING_DATE || '2025-06-14T15:00:00')

function pad(n: number) { return String(n).padStart(2, '0') }

export default function Countdown() {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const tick = () => {
      const diff = WEDDING_DATE.getTime() - Date.now()
      if (diff <= 0) { setTime({ d:0, h:0, m:0, s:0 }); return }
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'Days',    val: pad(time.d) },
    { label: 'Hours',   val: pad(time.h) },
    { label: 'Minutes', val: pad(time.m) },
    { label: 'Seconds', val: pad(time.s) },
  ]

  return (
    <section
      id="countdown"
      className="py-24 px-4 text-center"
      style={{ background: 'linear-gradient(160deg,#2B1F15,#3D2E1E)' }}
    >
      <p className="text-[0.7rem] tracking-[0.3em] uppercase text-gold-light/70 mb-4">
        Time Until We Say I Do
      </p>
      <h2 className="font-playfair italic mb-12" style={{ fontSize: 'clamp(1.2rem,3vw,2rem)', color: '#FDFBF8' }}>
        "Every love story is beautiful, but ours is my favourite."
      </h2>

      <div className="flex justify-center gap-4 md:gap-10 flex-wrap">
        {units.map((u, i) => (
          <div key={u.label} className="flex items-center gap-4 md:gap-10">
            <div className="text-center min-w-[70px]">
              <span className="block font-playfair text-gold leading-none" style={{ fontSize: 'clamp(2.5rem,6vw,4.5rem)' }}>
                {u.val}
              </span>
              <span className="block text-[0.6rem] tracking-[0.25em] uppercase mt-2" style={{ color: 'rgba(253,251,248,0.4)' }}>
                {u.label}
              </span>
            </div>
            {i < units.length - 1 && (
              <span className="font-playfair text-4xl text-gold/25 hidden md:block self-start pt-1">·</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
