import { useState, useEffect } from 'react'
import styles from '../styles/LazyComponents.module.css'

// Named export for demonstration
export function Dashboard() {
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call for dashboard data
    setTimeout(() => {
      setMetrics({
        users: 1234,
        revenue: 45678,
        orders: 890,
        growth: 12.5
      })
      setLoading(false)
    }, 800)
  }, [])

  if (loading) {
    return <div className={styles.dashboardLoading}>Loading dashboard...</div>
  }

  return (
    <div className={styles.dashboard}>
      <h3>📈 Dashboard (Named Export)</h3>
      <div className={styles.metricsGrid}>
        <div className={styles.metric}>
          <div className={styles.metricValue}>{metrics.users.toLocaleString()}</div>
          <div className={styles.metricLabel}>Users</div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricValue}>${metrics.revenue.toLocaleString()}</div>
          <div className={styles.metricLabel}>Revenue</div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricValue}>{metrics.orders}</div>
          <div className={styles.metricLabel}>Orders</div>
        </div>
        <div className={styles.metric}>
          <div className={styles.metricValue}>+{metrics.growth}%</div>
          <div className={styles.metricLabel}>Growth</div>
        </div>
      </div>
      <p className={styles.note}>
        🎯 This component was imported using a named export!
      </p>
    </div>
  )
}

// Default export (not used in this example)
export default Dashboard
