const mongoose = require('mongoose')

const contentSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, trim: true },
  order: { type: Number, required: true, default: 0 },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
  updatedAt: { type: Date, default: Date.now }
})

module.exports = mongoose.models.Content || mongoose.model('Content', contentSchema)
