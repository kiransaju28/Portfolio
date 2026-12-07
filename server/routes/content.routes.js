const express = require('express')
const { getAllContent, getContentByKey } = require('../controllers/content.controller')

const router = express.Router()

router.get('/', getAllContent)
router.get('/:key', getContentByKey)

module.exports = router
