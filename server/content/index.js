const heading = require('./heading')
const passion = require('./passion')
const projects = require('./projects')
const fintech = require('./fintech')

module.exports = [heading, passion, projects, fintech].sort(
  (a, b) => a.order - b.order
)
