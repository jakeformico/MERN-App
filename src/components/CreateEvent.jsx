import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { createEvent } from '../api/events.js'
import { useAuth } from '../contexts/AuthContext.jsx'

export function CreateEvent() {
  const [token] = useAuth()

  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [location, setLocation] = useState('')
  const queryClient = useQueryClient()
  const createEventMutation = useMutation({
    mutationFn: () => createEvent(token, { title, notes, location }),
    onSuccess: () => queryClient.invalidateQueries(['events']),
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    createEventMutation.mutate()
  }

  if (!token) return <div>Please log in to create new events.</div>

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor='create-title'>Title: </label>
        <input
          type='text'
          name='create-title'
          id='create-title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <br />
      <label >Notes: </label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <br />
      <br />
      <label >Location: </label>
      <textarea
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <br />
      <br />
      <input
        type='submit'
        value={createEventMutation.isPending ? 'Creating...' : 'Create'}
        disabled={!title || createEventMutation.isPending}
      />
      {createEventMutation.isSuccess ? (
        <>
          <br />
          Event created successfully!
        </>
      ) : null}
    </form>
  )
}
