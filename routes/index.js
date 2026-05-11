const express = require('express')
const router = express.Router()
const wyrQuestions = require('../wyrquestions')

// this route picks a random question and sends it back as JSON
// Math.random gives a number between 0 and 1, multiply by array length
// Math.floor rounds it down so we get a valid index
router.get('/wyr', (req, res) => {
  const randomIndex = Math.floor(Math.random() * wyrQuestions.length)
  res.json(wyrQuestions[randomIndex])
})

module.exports = router