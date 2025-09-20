import { Event } from '../db/models/event.js'
import { User } from '../db/models/user.js'

export async function createEvent(userId, { title, notes, tags }) {
  const event = new Event({ title, location: userId, notes, tags })
  return await event.save()
}

async function listEvents(
  query = {},
  { sortBy = 'createdAt', sortOrder = 'descending' } = {},
) {
  return await Event.find(query).sort({ [sortBy]: sortOrder })
}

// export async function listAllEvents(options) {
//   return await listEvents({}, options)
// }

// export async function listEventsByLocation(locationUsername, options) {
//   const user = await User.findOne({ username: locationUsername })
//   if (!user) return []
//   return await listEvents({ location: user._id }, options)
// }

// export async function listEventsByTag(tags, options) {
//   return await listEvents({ tags }, options)
// }

// export async function getEventById(eventId) {
//   return await Event.findById(eventId)
// }

// export async function updateEvent(userId, eventId, { title, notes, tags }) {
//   return await Event.findOneAndUpdate(
//     { _id: eventId, location: userId },
//     { $set: { title, notes, tags } },
//     { new: true },
//   )
// }

// export async function deleteEvent(userId, eventId) {
//   return await Event.deleteOne({ _id: eventId, location: userId })
// }
