import { User } from '../db/models/user.js'

export async function createUser({ fname, lname, email, password }) {
  const user = new User({ fname, lname, email, password })
  return await user.save()
}

async function listUsers(
  query = {},
  { sortBy = 'createdAt', sortOrder = 'descending' } = {},
) {
  return await User.find(query).sort({ [sortBy]: sortOrder })
}

export async function listAllUsers(options) {
  return await listUsers({}, options)
}

export async function listUsersByLName(lname, options) {
  return await listUsers({ lname }, options)
}

export async function getUserById(userId) {
  return await User.findById(userId)
}

export async function updateUser(userId, { fname, lname, email, password }) {
  return await User.findOneAndUpdate(
    { _id: userId },
    { $set: { fname, lname, email, password } },
    { new: true },
  )
}

export async function deleteUser(userId) {
  return await User.deleteOne({ _id: userId })
}
