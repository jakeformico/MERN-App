import mongoose, { Schema } from 'mongoose'

const locationSchema = new Schema({
  title: { type: String, required: true },
  notes: String,
  tags: [String],
})

export const Location = mongoose.model('location', locationSchema)
