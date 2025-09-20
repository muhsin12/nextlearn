import { useState, useEffect } from 'react'
import styles from '../styles/LazyComponents.module.css'

export default function AdminPanel() {
  const [adminData, setAdminData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading admin-specific data
    setTimeout(() => {
      setAdminData({
        totalUsers: 5432,
        activeUsers: 3210,
        systemHealth: 'Good',
        lastBackup: '2 hours ago',
        pendingTasks: 7
      })
      setLoading(false)
    }, 600)
  }, [])

  if (loading) {
    return <div className={styles.adminLoading}>Loading admin panel...</div>
  }

  return (
    <div className={styles.adminPanel}>
      <h3>🔐 Admin Panel (Conditionally Loaded)</h3>
      <div className={styles.adminGrid}>
        <div className={styles.adminCard}>
          <h4>User Management</h4>
          <p>Total Users: <strong>{adminData.totalUsers.toLocaleString()}</strong></p>
          <p>Active Users: <strong>{adminData.activeUsers.toLocaleString()}</strong></p>
        </div>
        <div className={styles.adminCard}>
          <h4>System Status</h4>
          <p>Health: <strong className={styles.statusGood}>{adminData.systemHealth}</strong></p>
          <p>Last Backup: <strong>{adminData.lastBackup}</strong></p>
        </div>
        <div className={styles.adminCard}>
          <h4>Tasks</h4>
          <p>Pending: <strong>{adminData.pendingTasks}</strong></p>
          <button className={styles.adminButton}>View All Tasks</button>
        </div>
      </div>
      <p className={styles.note}>
        🎯 This component only loads if user is admin!
      </p>
    </div>
  )
}
