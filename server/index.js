import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import contactRouter from './routes/contact.js'

const directory = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(directory, '..')
const dist = path.join(root, 'dist')
const port = Number(process.env.PORT || 5000)

const app = express()

app.disable('x-powered-by')

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        fontSrc: ["'self'", 'https:', 'data:'],
        frameAncestors: ["'none'"],
        imgSrc: ["'self'", 'data:', 'https:'],
        objectSrc: ["'none'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https:'],
        upgradeInsecureRequests: null,
      },
    },
  }),
)

app.use(
  cors({
    origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true,
  }),
)
app.use(express.json({ limit: '20kb' }))

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
})

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 6,
  message: { error: 'Too many messages sent. Please try again later.' },
  standardHeaders: 'draft-7',
  legacyHeaders: false,
})

app.use('/api', apiLimiter)

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'portfolio-api', time: new Date().toISOString() })
})

app.use('/api/contact', contactLimiter, contactRouter)
app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }))

if (fs.existsSync(dist)) {
  app.use(express.static(dist))
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')))
} else {
  app.get('/', (_req, res) => {
    res.status(200).send('Portfolio API is running. Start the frontend with npm run dev:client.')
  })
}

app.use((error, _req, res, _next) => {
  console.error('[server]', error)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(port, () => {
  console.log(`[api] listening on http://localhost:${port}`)
})
