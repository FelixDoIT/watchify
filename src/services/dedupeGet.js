const serializeParams = (params = {}) => {
  const entries = Object.entries(params).sort(([a], [b]) => a.localeCompare(b))

  return entries
    .map(([key, value]) => {
      if (Array.isArray(value)) {
        return `${key}=${value.join(',')}`
      }

      return `${key}=${value ?? ''}`
    })
    .join('&')
}

const buildRequestKey = (url, config = {}) => {
  const serializedParams = serializeParams(config.params || {})
  return serializedParams ? `${url}?${serializedParams}` : url
}

export const createDedupedGet = (client, options = {}) => {
  const { cacheTtlMs = 1500 } = options
  const inFlightRequests = new Map()
  const responseCache = new Map()

  return (url, config = {}) => {
    const key = buildRequestKey(url, config)
    const now = Date.now()
    const cached = responseCache.get(key)

    if (cached && now - cached.timestamp < cacheTtlMs) {
      return Promise.resolve(cached.response)
    }

    const pending = inFlightRequests.get(key)
    if (pending) {
      return pending
    }

    const requestPromise = client
      .get(url, config)
      .then((response) => {
        responseCache.set(key, { response, timestamp: Date.now() })
        return response
      })
      .finally(() => {
        inFlightRequests.delete(key)
      })

    inFlightRequests.set(key, requestPromise)
    return requestPromise
  }
}