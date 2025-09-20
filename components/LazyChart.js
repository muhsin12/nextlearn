import { useState, useEffect } from 'react'
import styles from '../styles/LazyComponents.module.css'

export default function LazyChart() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading chart data
    setTimeout(() => {
      setData([
        { month: 'Jan', sales: 4000 },
        { month: 'Feb', sales: 3000 },
        { month: 'Mar', sales: 5000 },
        { month: 'Apr', sales: 4500 },
        { month: 'May', sales: 6000 },
        { month: 'Jun', sales: 5500 }
      ])
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return <div className={styles.chartLoading}>Loading chart data...</div>
  }

  return (
    <div className={styles.chart}>
      <h3>📊 Sales Chart (Lazy Loaded)</h3>
      <div className={styles.chartContainer}>
        {data.map((item, index) => (
          <div key={item.month} className={styles.chartBar}>
            <div 
              className={styles.bar}
              style={{ 
                height: `${(item.sales / 6000) * 100}%`,
                animationDelay: `${index * 0.1}s`
              }}
            />
            <span className={styles.barLabel}>{item.month}</span>
            <span className={styles.barValue}>{item.sales}</span>
          </div>
        ))}
      </div>
      <p className={styles.note}>
        🎯 This component was loaded dynamically when you clicked the button!
      </p>
    </div>
  )
}
