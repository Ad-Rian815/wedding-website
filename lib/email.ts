import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendRSVPConfirmation(guest: {
  name: string
  email: string
  attending: boolean
  guestCount: number
}) {
  if (!guest.email) return

  const subject = guest.attending
    ? `We can't wait to see you, ${guest.name}! 💌`
    : `We'll miss you, ${guest.name} 💛`

  const body = guest.attending
    ? `
      <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#2B2B2B">
        <div style="text-align:center;padding:3rem 2rem 1rem;background:#F8F5F2">
          <p style="font-size:0.75rem;letter-spacing:0.25em;text-transform:uppercase;color:#C9A96E">Sarah &amp; Michael</p>
          <h1 style="font-family:'Playfair Display',Georgia,serif;font-size:2rem;font-style:italic;margin:0.5rem 0">We're Thrilled!</h1>
        </div>
        <div style="padding:2rem;line-height:1.8">
          <p>Dear ${guest.name},</p>
          <p>Your RSVP has been received and we are absolutely delighted that you'll be joining us on our special day.</p>
          <p><strong>Guests attending:</strong> ${guest.guestCount}</p>
          <hr style="border:none;border-top:1px solid #E8D5B0;margin:1.5rem 0">
          <p style="font-size:0.85rem;color:#6B6560">
            <strong>Saturday, June 14, 2025</strong><br>
            Ceremony at 3:00 PM · Reception at 5:00 PM<br>
            The Grand Vineyard, 1820 Vineyard Lane, Napa Valley, CA
          </p>
          <hr style="border:none;border-top:1px solid #E8D5B0;margin:1.5rem 0">
          <p>If you have any questions, don't hesitate to reach out.</p>
          <p>With love,<br><em>Sarah &amp; Michael</em></p>
        </div>
        <div style="text-align:center;padding:1.5rem;background:#2B1F15;color:#E8D5B0;font-size:0.75rem;letter-spacing:0.15em">
          ${process.env.NEXT_PUBLIC_WEDDING_HASHTAG}
        </div>
      </div>
    `
    : `
      <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#2B2B2B">
        <div style="text-align:center;padding:3rem 2rem 1rem;background:#F8F5F2">
          <p style="font-size:0.75rem;letter-spacing:0.25em;text-transform:uppercase;color:#C9A96E">Sarah &amp; Michael</p>
          <h1 style="font-family:'Playfair Display',Georgia,serif;font-size:2rem;font-style:italic;margin:0.5rem 0">You'll Be Missed</h1>
        </div>
        <div style="padding:2rem;line-height:1.8">
          <p>Dear ${guest.name},</p>
          <p>We're so sorry you won't be able to join us, but we completely understand. You'll be in our hearts on the day.</p>
          <p>Thank you for letting us know, and we hope to celebrate with you very soon.</p>
          <p>With love,<br><em>Sarah &amp; Michael</em></p>
        </div>
      </div>
    `

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: guest.email,
    subject,
    html: body,
  })

  // Notify couple
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: process.env.COUPLE_EMAIL!,
    subject: `New RSVP: ${guest.name} — ${guest.attending ? '✅ Attending' : '❌ Declining'}`,
    html: `<p><strong>${guest.name}</strong> has ${guest.attending ? 'accepted' : 'declined'} the invitation. Guests: ${guest.guestCount}.</p>`,
  })
}
