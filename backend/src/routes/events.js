import {
  listAllEvents,
  listEventsByLocation,
  listEventsByTag,
  getEventById,
  createEvent,
} from '../services/events.js'
import { requireAuth } from '../middleware/jwt.js'

export function eventsRoutes(app) {
  app.get('/api/v1/events', async (req, res) => {
    const { sortBy, sortOrder, location, tag } = req.query
    const options = { sortBy, sortOrder }
    try {
      if (location && tag) {
        return res
          .status(400)
          .json({ error: 'query by either location or tag, not both' })
      } else if (location) {
        return res.json(await listEventsByLocation(location, options))
      } else if (tag) {
        return res.json(await listEventsByTag(tag, options))
      } else {
        return res.json(await listAllEvents(options))
      }
    } catch (err) {
      console.error('error listing events', err)
      return res.status(500).end()
    }
  })

  app.get('/api/v1/events/:id', async (req, res) => {
    const { id } = req.params
    try {
      const event = await getEventById(id)
      if (event === null) return res.status(404).end()
      return res.json(event)
    } catch (err) {
      console.error('error getting event', err)
      return res.status(500).end()
    }
  })

  app.post('/api/v1/events', requireAuth, async (req, res) => {
    try {
      const event = await createEvent(req.auth.sub, req.body)
      return res.json(event)
    } catch (err) {
      console.error('error creating event', err)
      return res.status(500).end()
    }
  })

  // app.patch('/api/v1/events/:id', requireAuth, async (req, res) => {
  //   try {
  //     const event = await updateEvent(req.auth.sub, req.params.id, req.body)
  //     return res.json(event)
  //   } catch (err) {
  //     console.error('error updating event', err)
  //     return res.status(500).end()
  //   }
  // })

  // app.delete('/api/v1/events/:id', requireAuth, async (req, res) => {
  //   try {
  //     const { deletedCount } = await deleteEvent(req.auth.sub, req.params.id)
  //     if (deletedCount === 0) return res.sendStatus(404)
  //     return res.status(204).end()
  //   } catch (err) {
  //     console.error('error deleting event', err)
  //     return res.status(500).end()
  //   }
  // })
}
