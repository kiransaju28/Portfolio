const { validationResult } = require('express-validator')
const Message = require('../models/Message')

async function createMessage(req, res, next) {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  try {
    const { name, email, message } = req.body
    const saved = await Message.create({ name, email, message })

    res.status(201).json({ message: 'Message received', id: saved._id })
  } catch (error) {
    next(error)
  }
}

module.exports = { createMessage }
