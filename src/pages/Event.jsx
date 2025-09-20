import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { EventList } from '../components/EventList.jsx'
import { CreateEvent } from '../components/CreateEvent.jsx'
import { EventFilter } from '../components/EventFilter.jsx'
// import { EventSorting } from '../components/EventSorting.jsx'
import { Header } from '../components/Header.jsx'
import { getEvents } from '../api/events.js'
// import './Event.css'


export function Event() {
  const [location, setLocation] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('descending')

  const eventsQuery = useQuery({
    queryKey: ['events', { location, sortBy, sortOrder }],
    queryFn: () => getEvents({ location, sortBy, sortOrder }),
  })
  const events = eventsQuery.data ?? []

  return (
    <div className="event-body">
    {/* <div className="event-header">
      <Header />
      <br />
      <hr />
    </div> */}

    <div className="event-creation">
      
      
      <br />
      <CreateEvent />
      <br />
      <hr />
    </div>
      
    <div className="event-container">
      
      Filter by:
      <EventFilter
        field='location'
        value={location}
        onChange={(value) => setLocation(value)}
      />
      <br />
      {/* <EventSorting
        fields={['createdAt', 'updatedAt']}
        value={sortBy}
        onChange={(value) => setSortBy(value)}
        orderValue={sortOrder}
        onOrderChange={(orderValue) => setSortOrder(orderValue)}
      /> */}
      <hr />
      <EventList events={events} />
    </div>
    
    </div>
  )
}
