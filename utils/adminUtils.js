// Admin utility functions that are only loaded for admin users
export function getUserStatistics() {
  return {
    totalUsers: 5432,
    activeToday: 234,
    newThisWeek: 89,
    churnRate: 2.3
  }
}

export function getSystemMetrics() {
  return {
    cpuUsage: '45%',
    memoryUsage: '67%',
    diskSpace: '23% full',
    uptime: '15 days, 4 hours'
  }
}

export function generateReport(type) {
  const reports = {
    users: 'User activity report generated',
    sales: 'Sales performance report generated',
    system: 'System health report generated'
  }
  
  return reports[type] || 'Unknown report type'
}
