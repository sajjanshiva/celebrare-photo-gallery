import { useState, useEffect } from 'react'

const API_URL = 'https://picsum.photos/v2/list?limit=30'

export function useFetchPhotos() {
  const [photos, setPhotos]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    async function fetchPhotos() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(API_URL)

        // If server sends a bad status code, throw an error manually
        if (!response.ok) {
          throw new Error(`Server responded with status: ${response.status}`)
        }

        const data = await response.json()
        setPhotos(data)

      } catch (err) {
        // Catches network errors AND the error we threw above
        setError('Failed to fetch photos. Please check your connection.')

      } finally {
        // Runs whether fetch succeeded or failed — always stop the spinner
        setLoading(false)
      }
    }

    fetchPhotos()
  }, []) // Empty array = only runs ONCE when the component first mounts

  return { photos, loading, error }
}
