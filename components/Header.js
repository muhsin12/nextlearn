import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import styles from '../styles/Header.module.css'

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null)
  const dropdownRefs = useRef({})

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown)
  }

  const closeDropdowns = () => {
    setActiveDropdown(null)
  }

  const handleKeyDown = (event, dropdown) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleDropdown(dropdown)
    } else if (event.key === 'Escape') {
      closeDropdowns()
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activeDropdown && dropdownRefs.current[activeDropdown]) {
        if (!dropdownRefs.current[activeDropdown].contains(event.target)) {
          closeDropdowns()
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [activeDropdown])

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeDropdowns()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header className={styles.header}>
      <nav className={styles.nav} role="navigation" aria-label="Main navigation">
        <Link href="/" className={styles.logo} onClick={closeDropdowns} aria-label="Next.js Learning Hub - Go to homepage">
          Next.js Learning Hub
        </Link>
        
        <ul className={styles.navList} role="menubar">
          <li role="none">
            <Link href="/" className={styles.navLink} onClick={closeDropdowns} role="menuitem">
              🏠 Home
            </Link>
          </li>
          
          {/* Core Pages */}
          <li className={styles.dropdown} ref={el => dropdownRefs.current['core'] = el} role="none">
            <button 
              className={styles.dropdownToggle}
              onClick={() => toggleDropdown('core')}
              onKeyDown={(e) => handleKeyDown(e, 'core')}
              aria-expanded={activeDropdown === 'core'}
              aria-haspopup="true"
              aria-controls="dropdown-core"
              role="menuitem"
            >
              📄 Core Pages <span className={styles.arrow} aria-hidden="true">▼</span>
            </button>
            {activeDropdown === 'core' && (
              <ul className={styles.dropdownMenu} id="dropdown-core" role="menu" aria-labelledby="dropdown-core">
                <li role="none">
                  <Link href="/about" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    About
                  </Link>
                </li>
                <li role="none">
                  <Link href="/blog" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Blog
                  </Link>
                </li>
                <li role="none">
                  <Link href="/products" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Products
                  </Link>
                </li>
                <li role="none">
                  <Link href="/users" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Users
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Performance & Optimization */}
          <li className={styles.dropdown} ref={el => dropdownRefs.current['performance'] = el} role="none">
            <button 
              className={styles.dropdownToggle}
              onClick={() => toggleDropdown('performance')}
              onKeyDown={(e) => handleKeyDown(e, 'performance')}
              aria-expanded={activeDropdown === 'performance'}
              aria-haspopup="true"
              aria-controls="dropdown-performance"
              role="menuitem"
            >
              ⚡ Performance <span className={styles.arrow} aria-hidden="true">▼</span>
            </button>
            {activeDropdown === 'performance' && (
              <ul className={styles.dropdownMenu} id="dropdown-performance" role="menu" aria-labelledby="dropdown-performance">
                <li role="none">
                  <Link href="/image-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Image Optimization
                  </Link>
                </li>
                <li role="none">
                  <Link href="/lazy-loading-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Lazy Loading
                  </Link>
                </li>
                <li role="none">
                  <Link href="/caching-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Caching Strategies
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Authentication */}
          <li className={styles.dropdown} ref={el => dropdownRefs.current['auth'] = el} role="none">
            <button 
              className={styles.dropdownToggle}
              onClick={() => toggleDropdown('auth')}
              onKeyDown={(e) => handleKeyDown(e, 'auth')}
              aria-expanded={activeDropdown === 'auth'}
              aria-haspopup="true"
              aria-controls="dropdown-auth"
              role="menuitem"
            >
              🔐 Authentication <span className={styles.arrow} aria-hidden="true">▼</span>
            </button>
            {activeDropdown === 'auth' && (
              <ul className={styles.dropdownMenu} id="dropdown-auth" role="menu" aria-labelledby="dropdown-auth">
                <li role="none">
                  <Link href="/login" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Custom Auth
                  </Link>
                </li>
                <li role="none">
                  <Link href="/auth/signin" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    NextAuth.js
                  </Link>
                </li>
                <li role="none">
                  <Link href="/nextauth-flow-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Auth Flow Demo
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* State Management */}
          <li className={styles.dropdown} ref={el => dropdownRefs.current['state'] = el} role="none">
            <button 
              className={styles.dropdownToggle}
              onClick={() => toggleDropdown('state')}
              onKeyDown={(e) => handleKeyDown(e, 'state')}
              aria-expanded={activeDropdown === 'state'}
              aria-haspopup="true"
              aria-controls="dropdown-state"
              role="menuitem"
            >
              🗃️ State Management <span className={styles.arrow} aria-hidden="true">▼</span>
            </button>
            {activeDropdown === 'state' && (
              <ul className={styles.dropdownMenu} id="dropdown-state" role="menu" aria-labelledby="dropdown-state">
                <li role="none">
                  <Link href="/state-management-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Overview & Comparison
                  </Link>
                </li>
                <li role="none">
                  <Link href="/redux-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Redux Toolkit
                  </Link>
                </li>
                <li role="none">
                  <Link href="/swr-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    SWR Server State
                  </Link>
                </li>
                <li role="none">
                  <Link href="/react-query-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    React Query
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Advanced Concepts */}
          <li className={styles.dropdown} ref={el => dropdownRefs.current['advanced'] = el} role="none">
            <button 
              className={styles.dropdownToggle}
              onClick={() => toggleDropdown('advanced')}
              onKeyDown={(e) => handleKeyDown(e, 'advanced')}
              aria-expanded={activeDropdown === 'advanced'}
              aria-haspopup="true"
              aria-controls="dropdown-advanced"
              role="menuitem"
            >
              🧠 Advanced <span className={styles.arrow} aria-hidden="true">▼</span>
            </button>
            {activeDropdown === 'advanced' && (
              <ul className={styles.dropdownMenu} id="dropdown-advanced" role="menu" aria-labelledby="dropdown-advanced">
                <li role="none">
                  <Link href="/react-advanced-hooks" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    React Advanced Hooks
                  </Link>
                </li>
                <li role="none">
                  <Link href="/react-patterns" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    React Design Patterns
                  </Link>
                </li>
                <li role="none">
                  <Link href="/react-performance" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    React Performance
                  </Link>
                </li>
                <li role="none">
                  <Link href="/api-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    API Routes
                  </Link>
                </li>
                <li role="none">
                  <Link href="/event-loop-demo" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Event Loop
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Deployment Environments Dropdown */}
          <li className={styles.dropdownContainer}>
            <button
              className={styles.dropdownButton}
              onClick={() => toggleDropdown('deployment')}
              onKeyDown={(e) => handleKeyDown(e, 'deployment')}
              aria-expanded={activeDropdown === 'deployment'}
              aria-haspopup="true"
              aria-controls="dropdown-deployment"
              role="menuitem"
            >
              🚀 Deployment <span className={styles.arrow} aria-hidden="true">▼</span>
            </button>
            {activeDropdown === 'deployment' && (
              <ul className={styles.dropdownMenu} id="dropdown-deployment" role="menu" aria-labelledby="dropdown-deployment">
                <li role="none">
                  <Link href="/deployment-environments" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Overview
                  </Link>
                </li>
                <li role="none">
                  <Link href="/deployment-development" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Development Environment
                  </Link>
                </li>
                <li role="none">
                  <Link href="/deployment-testing" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Testing Environment
                  </Link>
                </li>
                <li role="none">
                  <Link href="/deployment-staging" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Staging Environment
                  </Link>
                </li>
                <li role="none">
                  <Link href="/deployment-production" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    Production Environment
                  </Link>
                </li>
                <li role="none">
                  <Link href="/deployment-cicd" className={styles.dropdownLink} onClick={closeDropdowns} role="menuitem">
                    CI/CD Pipelines
                  </Link>
                </li>
              </ul>
            )}
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileToggle}
          onClick={() => toggleDropdown('mobile')}
          onKeyDown={(e) => handleKeyDown(e, 'mobile')}
          aria-expanded={activeDropdown === 'mobile'}
          aria-controls="mobile-menu"
          aria-label={activeDropdown === 'mobile' ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span aria-hidden="true">{activeDropdown === 'mobile' ? '✕' : '☰'}</span>
        </button>

        {/* Mobile Menu */}
        {activeDropdown === 'mobile' && (
          <div className={styles.mobileMenu} id="mobile-menu" role="navigation" aria-label="Mobile navigation menu">
            <Link href="/" className={styles.mobileLink} onClick={closeDropdowns} role="link">
              🏠 Home
            </Link>
            
            <div className={styles.mobileSection}>
              <h4 role="heading" aria-level="4">📄 Core Pages</h4>
              <nav role="navigation" aria-label="Core Pages links">
                <Link href="/about" className={styles.mobileLink} onClick={closeDropdowns} role="link">About</Link>
                <Link href="/blog" className={styles.mobileLink} onClick={closeDropdowns} role="link">Blog</Link>
                <Link href="/products" className={styles.mobileLink} onClick={closeDropdowns} role="link">Products</Link>
                <Link href="/users" className={styles.mobileLink} onClick={closeDropdowns} role="link">Users</Link>
              </nav>
            </div>

            <div className={styles.mobileSection}>
              <h4 role="heading" aria-level="4">⚡ Performance</h4>
              <nav role="navigation" aria-label="Performance links">
                <Link href="/image-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">Image Optimization</Link>
                <Link href="/lazy-loading-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">Lazy Loading</Link>
                <Link href="/caching-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">Caching</Link>
              </nav>
            </div>

            <div className={styles.mobileSection}>
              <h4 role="heading" aria-level="4">🔐 Authentication</h4>
              <nav role="navigation" aria-label="Authentication links">
                <Link href="/login" className={styles.mobileLink} onClick={closeDropdowns} role="link">Custom Auth</Link>
                <Link href="/auth/signin" className={styles.mobileLink} onClick={closeDropdowns} role="link">NextAuth.js</Link>
                <Link href="/nextauth-flow-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">Auth Flow</Link>
              </nav>
            </div>

            <div className={styles.mobileSection}>
              <h4 role="heading" aria-level="4">🗃️ State Management</h4>
              <nav role="navigation" aria-label="State Management links">
                <Link href="/state-management-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">Overview</Link>
                <Link href="/redux-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">Redux</Link>
                <Link href="/swr-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">SWR</Link>
                <Link href="/react-query-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">React Query</Link>
              </nav>
            </div>

            <div className={styles.mobileSection}>
              <h4 role="heading" aria-level="4">🧠 Advanced</h4>
              <nav role="navigation" aria-label="Advanced Concepts links">
                <Link href="/react-advanced-hooks" className={styles.mobileLink} onClick={closeDropdowns} role="link">React Advanced Hooks</Link>
                <Link href="/react-patterns" className={styles.mobileLink} onClick={closeDropdowns} role="link">React Design Patterns</Link>
                <Link href="/react-performance" className={styles.mobileLink} onClick={closeDropdowns} role="link">React Performance</Link>
                <Link href="/api-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">API Routes</Link>
                <Link href="/event-loop-demo" className={styles.mobileLink} onClick={closeDropdowns} role="link">Event Loop</Link>
              </nav>
            </div>

            <div className={styles.mobileSection}>
              <h4 role="heading" aria-level="4">🚀 Deployment</h4>
              <nav role="navigation" aria-label="Deployment Environment links">
                <Link href="/deployment-environments" className={styles.mobileLink} onClick={closeDropdowns} role="link">Overview</Link>
                <Link href="/deployment-development" className={styles.mobileLink} onClick={closeDropdowns} role="link">Development</Link>
                <Link href="/deployment-testing" className={styles.mobileLink} onClick={closeDropdowns} role="link">Testing</Link>
                <Link href="/deployment-staging" className={styles.mobileLink} onClick={closeDropdowns} role="link">Staging</Link>
                <Link href="/deployment-production" className={styles.mobileLink} onClick={closeDropdowns} role="link">Production</Link>
                <Link href="/deployment-cicd" className={styles.mobileLink} onClick={closeDropdowns} role="link">CI/CD Pipelines</Link>
                <Link href="/deployment-aws" className={styles.mobileLink} onClick={closeDropdowns} role="link">☁️ AWS</Link>
                <Link href="/deployment-azure" className={styles.mobileLink} onClick={closeDropdowns} role="link">🔷 Azure</Link>
              </nav>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
