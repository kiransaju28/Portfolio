const ENDPOINT = '/api/content'

let cache = null
let pending = null

export function fetchContent({ force = false } = {}) {
  if (cache && !force) {
    return Promise.resolve(cache)
  }

  if (pending && !force) {
    return pending
  }

  pending = fetch(ENDPOINT)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Content request failed (${response.status})`)
      }

      return response.json()
    })
    .then((data) => {
      cache = data
      return data
    })
    .finally(() => {
      pending = null
    })

  return pending
}
