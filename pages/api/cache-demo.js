// API route demonstrating server-side caching strategies

let serverCache = new Map()
const CACHE_TTL = 30000 // 30 seconds

export default function handler(req, res) {
  const { method, query } = req
  const { strategy = 'memory', key = 'default' } = query

  switch (method) {
    case 'GET':
      return handleGet(req, res, strategy, key)
    case 'POST':
      return handlePost(req, res, strategy, key)
    case 'DELETE':
      return handleDelete(req, res, key)
    default:
      res.setHeader('Allow', ['GET', 'POST', 'DELETE'])
      res.status(405).end(`Method ${method} Not Allowed`)
  }
}

function handleGet(req, res, strategy, key) {
  const now = Date.now()
  
  switch (strategy) {
    case 'memory':
      // In-memory caching with TTL
      if (serverCache.has(key)) {
        const cached = serverCache.get(key)
        if (now - cached.timestamp < CACHE_TTL) {
          return res.status(200).json({
            success: true,
            data: cached.data,
            cached: true,
            strategy: 'memory',
            age: Math.round((now - cached.timestamp) / 1000),
            ttl: Math.round((CACHE_TTL - (now - cached.timestamp)) / 1000)
          })
        } else {
          serverCache.delete(key)
        }
      }
      break
      
    case 'headers':
      // HTTP Cache Headers
      res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
      res.setHeader('ETag', `"${key}-${now}"`)
      break
      
    case 'cdn':
      // CDN-friendly caching
      res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400')
      res.setHeader('Vary', 'Accept-Encoding')
      break
  }
  
  // Generate fresh data
  const freshData = {
    id: key,
    timestamp: new Date().toISOString(),
    randomValue: Math.floor(Math.random() * 10000),
    strategy: strategy,
    serverTime: now,
    message: 'Fresh data from server'
  }
  
  // Cache the data for memory strategy
  if (strategy === 'memory') {
    serverCache.set(key, {
      data: freshData,
      timestamp: now
    })
  }
  
  res.status(200).json({
    success: true,
    data: freshData,
    cached: false,
    strategy: strategy
  })
}

function handlePost(req, res, strategy, key) {
  const { data } = req.body
  
  if (!data) {
    return res.status(400).json({
      success: false,
      error: 'Data is required'
    })
  }
  
  const cacheEntry = {
    data: {
      ...data,
      id: key,
      timestamp: new Date().toISOString(),
      cached: true
    },
    timestamp: Date.now()
  }
  
  serverCache.set(key, cacheEntry)
  
  res.status(201).json({
    success: true,
    message: 'Data cached successfully',
    data: cacheEntry.data,
    strategy: strategy
  })
}

function handleDelete(req, res, key) {
  if (key === 'all') {
    serverCache.clear()
    return res.status(200).json({
      success: true,
      message: 'All cache cleared'
    })
  }
  
  const deleted = serverCache.delete(key)
  
  res.status(200).json({
    success: true,
    message: deleted ? 'Cache entry deleted' : 'Cache entry not found',
    deleted: deleted
  })
}
