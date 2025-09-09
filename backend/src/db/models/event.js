import mongoose, { Schema } from 'mongoose'

const eventSchema = new Schema(
  {
    title: { type: String, required: true },
    notes: String,
    location: String, // This will be linked to location object
    date: Date,
    tags: [String],
  },
  { timestamps: true },
)

export const Event = mongoose.model('event', eventSchema)
