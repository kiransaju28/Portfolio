require('dotenv').config()

const mongoose = require('mongoose')
const connectDB = require('../config/db')
const Content = require('../models/Content')
const sections = require('../content')

async function seed() {
  await connectDB()

  for (const section of sections) {
    await Content.findOneAndUpdate(
      { key: section.key },
      {
        $set: {
          order: section.order,
          data: section.data,
          updatedAt: new Date()
        }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )

    console.log(`Upserted section: ${section.key}`)
  }

  await mongoose.disconnect()
  console.log('Seed complete')
}

seed().catch(async (error) => {
  console.error('Seed failed:', error)
  await mongoose.disconnect()
  process.exit(1)
})
