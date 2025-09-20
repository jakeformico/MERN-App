import { Fragment } from 'react'
import PropTypes from 'prop-types'
import { Event } from './Event.jsx'

export function EventList({ events = [] }) {
  return (
    <div>
      {events.map((event) => (
        <Fragment key={event._id}>
          <Event {...event} />
          <hr />
        </Fragment>
      ))}
    </div>
  )
}

EventList.propTypes = {
  events: PropTypes.arrayOf(PropTypes.shape(Event.propTypes)).isRequired,
}
