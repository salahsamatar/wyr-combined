const express = require('express')
const path    = require('path')
const app     = express()

app.use(express.json())

// serve the built vue files
app.use(express.static(path.join(__dirname, 'client', 'dist')))

// api route
const wyrRouter = require('./routes/index')
app.use(wyrRouter)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Server error' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Express server running on port ${PORT}`)
})