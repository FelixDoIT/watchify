import { useState, useEffect } from 'react'

const useFetch = (fetchFn) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        setData(null)
        const res = await fetchFn()
        if (!cancelled) {
          setData(res.data)
        }
      } catch (err) {
        if (!cancelled) {
          setData(null)
          setError(err.message || 'Something went wrong')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      cancelled = true
    }
  }, [fetchFn])

  return { data, loading, error }
}

export default useFetch