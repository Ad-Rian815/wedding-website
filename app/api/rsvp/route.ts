import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendRSVPConfirmation } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      name, email, attending, guestCount,
      mealChoice, message, songRequest,
    } = body

    if (!name || attending === undefined) {
      return NextResponse.json({ error: 'Name and attendance are required.' }, { status: 400 })
    }

    const db = supabaseAdmin()

    // Upsert guest (match on name, case-insensitive)
    const { data, error } = await db
      .from('guests')
      .upsert(
        {
          name: name.trim(),
          email: email?.trim() || null,
          attending: attending === 'yes',
          guest_count: parseInt(guestCount) || 1,
          meal_choice: mealChoice || null,
          message: message?.trim() || null,
          song_request: songRequest?.trim() || null,
        },
        { onConflict: 'name', ignoreDuplicates: false }
      )
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: 'Failed to save RSVP.' }, { status: 500 })
    }

    // Send email if provided
    if (email) {
      await sendRSVPConfirmation({
        name: name.trim(),
        email: email.trim(),
        attending: attending === 'yes',
        guestCount: parseInt(guestCount) || 1,
      })
    }

    return NextResponse.json({ success: true, guest: data })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
