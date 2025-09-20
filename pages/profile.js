import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Profile.module.css'

export default function Profile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })
  const router = useRouter()

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
        setFormData({
          name: data.user.name,
          email: data.user.email
        })
      } else {
        router.push('/login')
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = () => {
    // In a real app, you'd save to the server
    setUser(prev => ({
      ...prev,
      name: formData.name,
      email: formData.email
    }))
    setEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email
    })
    setEditing(false)
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Profile - Next.js Auth Demo</title>
        <meta name="description" content="User profile management" />
      </Head>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>👤 User Profile</h1>
        </header>

        <div className={styles.content}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            
            <div className={styles.profileInfo}>
              {!editing ? (
                <>
                  <h2>{user.name}</h2>
                  <p className={styles.email}>{user.email}</p>
                  <p className={styles.role}>Role: {user.role}</p>
                  <button 
                    onClick={() => setEditing(true)}
                    className={styles.editButton}
                  >
                    ✏️ Edit Profile
                  </button>
                </>
              ) : (
                <div className={styles.editForm}>
                  <div className={styles.inputGroup}>
                    <label>Name:</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.inputGroup}>
                    <label>Email:</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.buttonGroup}>
                    <button onClick={handleSave} className={styles.saveButton}>
                      💾 Save
                    </button>
                    <button onClick={handleCancel} className={styles.cancelButton}>
                      ❌ Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={styles.sessionInfo}>
            <h3>🔐 Session Information</h3>
            <div className={styles.sessionDetails}>
              <p><strong>User ID:</strong> {user.id}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Authentication:</strong> JWT Token</p>
              <p><strong>Session Type:</strong> HTTP-only Cookie</p>
            </div>
          </div>

          <div className={styles.navigation}>
            <Link href="/dashboard" className={styles.navLink}>
              🏠 Back to Dashboard
            </Link>
            {user.role === 'admin' && (
              <Link href="/admin" className={styles.navLink}>
                🛠️ Admin Panel
              </Link>
            )}
            <Link href="/" className={styles.navLink}>
              🏠 Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
