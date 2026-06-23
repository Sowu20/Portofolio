import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request) {
  try {
    const { name, email, message } = await request.json()
    if (!name || !email || !message)
      return NextResponse.json({ error: 'Champs manquants' }, { status: 400 })

    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'Portfolio <https://portofolio-mauve-eight-92.vercel.app/>',
      to: ['sowukelly67@gmal.com'],
      subject: `Nouveau message de ${name}`,
      text: `De : ${name} <${email}>\n\n${message}`,
    })

    console.log('Contact:', { name, email, message })
    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}