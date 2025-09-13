import { initDatabase } from './db/init.js'
import { Post } from './db/models/post.js'
import { User } from './db/models/user.js'
await initDatabase()

const post = new Post({
  title: 'Hello Mongoose!',
  author: 'Daniel Bugl',
  contents: 'This post is stored in a MongoDB database using Mongoose.',
  tags: ['mongoose', 'mongodb'],
})

await post.save()

const createdPost = await post.save()

await Post.findByIdAndUpdate(createdPost._id, {
  $set: { title: 'Hello again, Mongoose!' },
})

const posts = await Post.find()
console.log(posts)

//Testing users

const user = new User({
  fname: 'Daniel',
  lname: 'Bugl',
  email: 'daniel.bugl@example.com',
})
await user.save()

const createdUser = await user.save()

await User.findByIdAndUpdate(createdUser._id, {
  $set: { fname: 'Dan' },
})

const users = await User.find()
console.log(users)
