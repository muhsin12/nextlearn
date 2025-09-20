import { useEffect } from 'react'
import styles from '../styles/LazyComponents.module.css'

export default function LazyModal({ onClose }) {
  useEffect(() => {
    // Add escape key listener
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>🎭 Lazy Loaded Modal</h3>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>
        <div className={styles.modalContent}>
          <p>
            This modal component was loaded dynamically! It includes:
          </p>
          <ul>
            <li>✅ Dynamic import with loading state</li>
            <li>✅ Event listeners (ESC key)</li>
            <li>✅ Click outside to close</li>
            <li>✅ Reduced initial bundle size</li>
          </ul>
          <div className={styles.modalActions}>
            <button className={styles.primaryButton} onClick={onClose}>
              Got it!
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
