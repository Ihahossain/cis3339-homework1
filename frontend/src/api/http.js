export async function request(url, options = {}) {
  let response
  try {
    response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
      body: options.body ? JSON.stringify(options.body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the server. Is it running?')
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    // empty or non-JSON body
  }
  if (!response.ok) throw new Error(data?.error || `Request failed (${response.status})`)
  return data
}