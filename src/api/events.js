export const getEvents = async (queryParams) => {
  const res = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/events?` +
      new URLSearchParams(queryParams),
  )
  return await res.json()
}

export const createEvent = async (token, event) => {
  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(event),
  })
  return await res.json()
}
