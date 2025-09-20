import PropTypes from 'prop-types'
import { User } from './User.jsx'

export function Event({ title, notes, location, date }) {
  return (
    <article>
      <h3>{title}</h3>
      <div>{notes}</div>
      <div>{location}</div>
    <div>{date}</div>
      {/* {author && (
        <em>
          <br />
          Written by <User id={author} />
        </em>
      )} */}
    </article>
  )
}

Event.propTypes = {
  title: PropTypes.string.isRequired,
  notes: PropTypes.string,
  location: PropTypes.string,
  date: PropTypes.instanceOf(Date)
}
