import { useEffect, useState } from 'react'
import { fetchContent } from '../api/content'

export default function useContent() {
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    fetchContent()
      .then((data) => {
        if (!cancelled) {
          setSections(Array.isArray(data) ? data : [])
        }
      })
      .catch((requestError) => {
        if (!cancelled) {
          setError(requestError.message || 'Could not load content')
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  return { sections, loading, error }
}
