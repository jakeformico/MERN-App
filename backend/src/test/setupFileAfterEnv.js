import mongoose from 'mongoose'
import { beforeAll, afterAll } from '@jest/globals'

import { initDatabase } from '../db/init.js'

// Before all test runs
beforeAll(async () => {
  await initDatabase()
})

//After all test runs
afterAll(async () => {
  await mongoose.disconnect()
})
