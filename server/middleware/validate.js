import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(80, 'Name is too long.'),
  email: z.string().trim().email('Enter a valid email address.').max(120, 'Email is too long.'),
  subject: z.string().trim().max(120, 'Subject is too long.').optional().default(''),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(2000, 'Message is too long.'),
})

export function validateContact(req, res, next) {
  const result = contactSchema.safeParse(req.body)

  if (!result.success) {
    return res.status(400).json({
      error: result.error.issues[0]?.message || 'Please check your details and try again.',
      issues: result.error.issues.map((issue) => ({
        field: issue.path[0],
        message: issue.message,
      })),
    })
  }

  req.contact = result.data
  next()
}
