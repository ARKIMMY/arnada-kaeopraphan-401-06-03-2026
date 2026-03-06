// src/server.ts
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'

import taskRoutes from './routes/task.routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
}))

app.use(helmet())
app.use(morgan('dev'))
app.use(express.json())

// ===== logs directory (Lab 1.2) =====
const logsDir = path.join(__dirname, '../logs')

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true })
}

// ===== demo endpoint =====
app.get('/api/demo', (req, res) => {

  const logMessage =
    `Request at ${new Date().toISOString()} from ${req.ip}\n`

  fs.appendFileSync(
    path.join(logsDir, 'access.log'),
    logMessage
  )

  res.json({
    git: {
      title: 'Advanced Git Workflow',
      detail:
        'ใช้ branch protection บน GitHub, code review ใน PR และ squash merge'
    },
    docker: {
      title: 'Advanced Docker',
      detail:
        'ใช้ multi-stage build, healthcheck และ orchestration ด้วย Docker Compose'
    }
  })
})

// ===== root health check =====
app.get('/', (_req, res) => {
  res.json({
    message: 'API พร้อมใช้งาน (Supabase + Prisma + Quasar)',
    timestamp: new Date().toISOString()
  })
})

// ===== assignment health check =====
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'task-api',
    time: new Date().toISOString()
  })
})

// ===== Task API (Lab 2.1) =====
app.use('/api/tasks', taskRoutes)

// ===== fallback 404 =====
app.use((req, res) => {
  res.status(404).json({
    message: 'ไม่พบเส้นทาง',
    path: req.originalUrl
  })
})

// ===== start server =====
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`)
})