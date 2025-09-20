import mongoose, { Schema } from 'mongoose'

const flightSchema = new Schema(
  {
    flightNumber: String,
    from: String,
    to: String,
    date: Date,
    tags: [String],
  },
  { timestamps: true },
)

export const Flight = mongoose.model('flight', flightSchema)