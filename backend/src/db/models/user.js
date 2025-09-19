import mongoose, { Schema } from 'mongoose'

const userSchema = new Schema(
  {
    // fName: { type: String, required: true },
    // lName: { type: String, required: true },
    // email: String,
    // password: String,
    // email: { type: String, required: true, unique: true },
    // password: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
)

// Create and export model
export const User = mongoose.model('user', userSchema)
