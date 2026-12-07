require('dotenv').config()

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')

const contentRoutes = require('./routes/content.routes')
const contactRoutes = require('./routes/contact.routes')

const app = express()

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json({ limit: '100kb' }))

app.use('/api/content', contentRoutes)
app.use('/api/contact', contactRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  console.error(error)
  res.status(500).json({ error: 'Server error' })
})

module.exports = app
