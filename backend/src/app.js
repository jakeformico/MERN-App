import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'

import { postsRoutes } from './routes/posts.js'
import { userRoutes } from './routes/users.js'
import { eventsRoutes } from './routes/events.js'

//This contains everything needed to setup our express app

const app = express()
app.use(cors())
app.use(bodyParser.json())

postsRoutes(app)
userRoutes(app)
eventsRoutes(app)
// flightRoutes(app)
// locationRoutes(app)

app.get('/', (req, res) => {
  res.send('Hello from Express!')
})

export { app }
