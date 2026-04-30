'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import SectionHeader from './SectionHeader'

const MEAL_OPTIONS = [
  'Chicken — Classic Herb Roast',
  'Fish — Pan-Seared Salmon',
  'Vegetarian — Wild Mushroom Risotto',
  'Vegan — Roasted Root Vegetable',
]

export default function RSVPSection() {
  const [form, setForm] = useState({
    name: '', email: '', attending: '', guestCount: '1',
    mealChoice: MEAL_OPTIONS[0], message: '', songRequest: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const submit = async () => {
    if (!form.name.trim()) { toast.error('Please enter your name'); return }
    if (!form.attending)   { toast.error('Please select attendance'); return }

    setLoading(true)
    try {
      const res  = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setSubmitted(true)
    } catch (e: any) {
      toast.error(e.message || 'Something went wrong — please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'w-full px-4 py-3 border border-gold/25 bg-ivory text-charcoal text-sm outline-none focus:border-gold transition-colors placeholder:text-charcoal/30 font-inter'

  return (
    <section id="rsvp" className="py-24 px-4 bg-warm-white">
      <SectionHeader label="Kindly Reply By May 15th" title="RSVP" />

      <div className="max-w-xl mx-auto">
        <div className="relative bg-white border border-gold/20 p-8 md:p-12 gold-top">

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="text-5xl mb-4">💌</div>
              <h3 className="font-playfair text-2xl italic mb-2">Thank You!</h3>
              <p className="font-playfair italic text-gold mb-3">Your RSVP has been received.</p>
              <p className="text-sm text-charcoal/60 leading-relaxed">
                We're so excited to celebrate with you.<br />
                {form.email && 'A confirmation has been sent to your email.'}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-2">Your Full Name</label>
                <input className={inputCls} placeholder="As it appears on your invitation" value={form.name} onChange={e => set('name', e.target.value)} />
              </div>

              <div>
                <label className="block text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-2">Email Address (optional)</label>
                <input type="email" className={inputCls} placeholder="For your confirmation" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>

              <div>
                <label className="block text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-3">Will you attend?</label>
                <div className="flex gap-6">
                  {[['yes', 'Joyfully Accepts'], ['no', 'Regretfully Declines']].map(([v, l]) => (
                    <label key={v} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="attend" value={v} checked={form.attending === v} onChange={() => set('attending', v)} className="accent-gold" />
                      <span className="text-sm text-charcoal/70">{l}</span>
                    </label>
                  ))}
                </div>
              </div>

              {form.attending === 'yes' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-6 overflow-hidden">
                  <div>
                    <label className="block text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-2">Number of Guests</label>
                    <select className={inputCls} value={form.guestCount} onChange={e => set('guestCount', e.target.value)}>
                      {['1','2','3','4'].map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-2">Meal Preference</label>
                    <select className={inputCls} value={form.mealChoice} onChange={e => set('mealChoice', e.target.value)}>
                      {MEAL_OPTIONS.map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-2">Song Request</label>
                    <input className={inputCls} placeholder="What song will get you on the dance floor?" value={form.songRequest} onChange={e => set('songRequest', e.target.value)} />
                  </div>
                </motion.div>
              )}

              <div>
                <label className="block text-[0.7rem] tracking-[0.15em] uppercase font-medium mb-2">Message to the Couple</label>
                <textarea className={`${inputCls} h-28 resize-none leading-relaxed`} placeholder="Share your wishes, words of wisdom, or a favourite memory…" value={form.message} onChange={e => set('message', e.target.value)} />
              </div>

              <button
                onClick={submit}
                disabled={loading}
                className="w-full py-4 bg-gold text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#B8935A] transition-colors disabled:opacity-60"
              >
                {loading ? 'Sending…' : 'Send with Love ♡'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
