const Content = require('../models/Content')

async function getAllContent(req, res, next) {
  try {
    const sections = await Content.find().sort({ order: 1 }).lean()
    res.json(sections)
  } catch (error) {
    next(error)
  }
}

async function getContentByKey(req, res, next) {
  try {
    const section = await Content.findOne({ key: req.params.key }).lean()

    if (!section) {
      return res.status(404).json({ error: 'Section not found' })
    }

    res.json(section)
  } catch (error) {
    next(error)
  }
}

module.exports = { getAllContent, getContentByKey }
