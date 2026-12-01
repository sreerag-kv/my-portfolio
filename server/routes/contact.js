import { Router } from 'express'
import nodemailer from 'nodemailer'
import { saveMessage } from '../db.js'
import { validateContact } from '../middleware/validate.js'

const router = Router()

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })
}

router.post('/', validateContact, async (req, res) => {
  try {
    const record = await saveMessage(req.contact)

    const transporter = createTransporter()
    const recipient = process.env.CONTACT_EMAIL || process.env.SMTP_USER

    if (transporter && recipient) {
      try {
        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
          to: recipient,
          replyTo: record.email,
          subject: `Portfolio message: ${record.subject || 'New enquiry'}`,
          text: `From: ${record.name} <${record.email}>\n\n${record.message}`,
        })
      } catch (mailError) {
        console.warn('[contact] Email notification skipped:', mailError.message)
      }
    }

    res.status(201).json({
      ok: true,
      message: 'Message received.',
      id: record.id,
    })
  } catch (error) {
    console.error('[contact] Failed to save message:', error)
    res.status(500).json({ error: 'Could not save your message. Please try again later.' })
  }
})

export default router
