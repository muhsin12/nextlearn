// Analytics utilities for admin users
export function trackEvent(eventName, properties = {}) {
  console.log(`Analytics: ${eventName}`, properties)
  
  return {
    event: eventName,
    properties,
    timestamp: Date.now(),
    userId: 'admin-user'
  }
}

export function getPageViews(timeframe = '7d') {
  const mockData = {
    '1d': { views: 1234, unique: 567 },
    '7d': { views: 8901, unique: 2345 },
    '30d': { views: 34567, unique: 8901 }
  }
  
  return mockData[timeframe] || mockData['7d']
}

export function getUserEngagement() {
  return {
    averageSessionTime: '4m 32s',
    bounceRate: '34%',
    pagesPerSession: 2.8,
    conversionRate: '3.2%'
  }
}
