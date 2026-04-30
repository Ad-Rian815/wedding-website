'use client'
import { useState, useEffect } from 'react'
import type { Guest } from '@/lib/supabase'
import crypto from 'crypto'

export default function AdminPage() {
  const [password, setPassword]   = useState('')
  const [authed, setAuthed]       = useState(false)
  const [guests, setGuests]       = useState<Guest[]>([])
  const [filter, setFilter]       = useState<'all'|'yes'|'no'|'pending'>('all')
  const [newGuest, setNewGuest]   = useState('')
  const [loading, setLoading]     = useState(false)

  const hashPassword = (pwd: string) => {
    return crypto.createHash('sha256').update(pwd).digest('hex')
  }

  const login = () => { 
    setAuthed(true)
    loadGuests(password) 
  }

  const loadGuests = async (pw: string) => {
    setLoading(true)
    const hashedPw = hashPassword(pw)
    const res = await fetch('/api/admin', { headers: { Authorization: `Bearer ${hashedPw}` } })
    if (res.ok) { const d = await res.json(); setGuests(d.guests) }
    else {
      alert('Wrong password')
      setAuthed(false)
    }
    setLoading(false)
  }

  const addGuest = async () => {
    if (!newGuest.trim()) return
    const hashedPw = hashPassword(password)
    const res = await fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type':'application/json', Authorization:`Bearer ${hashedPw}` },
      body: JSON.stringify({ name: newGuest.trim() }),
    })
    if (res.ok) { setNewGuest(''); loadGuests(password) }
    else alert('Failed to add guest')
  }

  const exportCSV = () => {
    const headers = ['Name','Email','Attending','Guests','Meal','Song Request','Message','Date']
    const rows = guests.map(g => [
      g.name, g.email||'', g.attending==null?'Pending':g.attending?'Yes':'No',
      g.guest_count||'', g.meal_choice||'', g.song_request||'',
      (g.message||'').replace(/,/g,' '), new Date(g.created_at).toLocaleDateString(),
    ])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a'); a.href=url; a.download='guests.csv'; a.click()
  }

  const attending = guests.filter(g => g.attending === true)
  const declining = guests.filter(g => g.attending === false)
  const pending   = guests.filter(g => g.attending === null)
  const totalGuests = attending.reduce((s, g) => s + (g.guest_count || 1), 0)

  const filtered = filter === 'all' ? guests
    : filter === 'yes' ? attending
    : filter === 'no'  ? declining
    : pending

  if (!authed) return (
    <div className="min-h-screen flex items-center justify-center bg-ivory px-4">
      <div className="bg-white border border-gold/20 p-10 max-w-sm w-full text-center relative gold-top">
        <h1 className="font-playfair text-2xl italic mb-2 text-charcoal">Admin</h1>
        <p className="text-xs tracking-widest uppercase text-gold mb-8">Guest Management</p>
        <input
          type="password"
          className="w-full px-4 py-3 border border-gold/25 bg-ivory outline-none focus:border-gold mb-4 text-sm"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && login()}
        />
        <button onClick={login} className="w-full py-3 bg-gold text-white text-xs tracking-widest uppercase hover:bg-[#B8935A] transition-colors">
          Enter
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-ivory px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-playfair text-3xl italic text-charcoal">Admin Dashboard</h1>
            <p className="text-xs text-charcoal/50 tracking-widest uppercase mt-1">Sarah &amp; Michael · June 14, 2025</p>
          </div>
          <button onClick={exportCSV} className="px-5 py-2.5 border border-gold text-gold text-xs tracking-widest uppercase hover:bg-gold hover:text-white transition-colors">
            Export CSV
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Invited', val: guests.length },
            { label: 'Attending',     val: attending.length },
            { label: 'Declining',     val: declining.length },
            { label: 'Total Guests',  val: totalGuests },
          ].map(s => (
            <div key={s.label} className="bg-white border border-gold/15 p-5">
              <p className="text-xs tracking-widest uppercase text-charcoal/40 mb-1">{s.label}</p>
              <p className="font-playfair text-3xl text-gold">{s.val}</p>
            </div>
          ))}
        </div>

        {/* Add guest */}
        <div className="flex gap-3 mb-8">
          <input
            className="flex-1 px-4 py-2.5 border border-gold/25 bg-white outline-none focus:border-gold text-sm"
            placeholder="Add guest by name…"
            value={newGuest}
            onChange={e => setNewGuest(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addGuest()}
          />
          <button onClick={addGuest} className="px-6 py-2.5 bg-gold text-white text-xs tracking-widest uppercase hover:bg-[#B8935A] transition-colors">
            Add
          </button>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6">
          {(['all','yes','no','pending'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 text-xs tracking-widest uppercase border transition-colors ${filter===f ? 'bg-gold border-gold text-white' : 'border-gold/30 text-charcoal/60 hover:border-gold'}`}>
              {f === 'yes' ? 'Attending' : f === 'no' ? 'Declining' : f === 'pending' ? 'Pending' : 'All'}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white border border-gold/15 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gold/10">
                {['Name','Email','Attending','Guests','Meal','Message','Date'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs tracking-widest uppercase text-charcoal/40 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(g => (
                <tr key={g.id} className="border-b border-gold/5 hover:bg-ivory/50">
                  <td className="px-4 py-3 font-medium">{g.name}</td>
                  <td className="px-4 py-3 text-charcoal/60 text-xs">{g.email || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 ${g.attending==null?'bg-amber-50 text-amber-700':g.attending?'bg-green-50 text-green-700':'bg-red-50 text-red-600'}`}>
                      {g.attending==null ? 'Pending' : g.attending ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-charcoal/60">{g.guest_count ?? '—'}</td>
                  <td className="px-4 py-3 text-charcoal/60 text-xs max-w-[160px] truncate">{g.meal_choice || '—'}</td>
                  <td className="px-4 py-3 text-charcoal/50 text-xs max-w-[200px] truncate italic">{g.message || '—'}</td>
                  <td className="px-4 py-3 text-charcoal/40 text-xs">{new Date(g.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center text-charcoal/30 text-sm">No guests found.</div>
          )}
        </div>
      </div>
    </div>
  )
}
