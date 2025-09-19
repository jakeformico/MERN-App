import { expressjwt } from 'express-jwt' //used to protect routes

export const requireAuth = expressjwt({
  secret: () => process.env.JWT_SECRET,
  algorithms: ['HS256'],
})
