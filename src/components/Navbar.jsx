import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'

const links = [
  { label: '首页', index: 0 },
  { label: '关于', index: 1 },
  { label: '经历', index: 2 },
  { label: '项目', index: 3 },
  { label: '技能', index: 4 },
  { label: '联系', index: 5 },
]

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isDetailPage = location.pathname.includes('/project/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (index) => {
    if (isDetailPage) {
      navigate('/')
      setTimeout(() => {
        onNavigate(index)
      }, 100)
    } else {
      onNavigate(index)
    }
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 32px',
        background: scrolled
          ? 'rgba(255, 255, 255, 0.95)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled
          ? '1px solid var(--border-light)'
          : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <span
        style={{ color: 'var(--purple-primary)', fontWeight: 800, fontSize: '1.2rem', flex: 1, letterSpacing: 1, cursor: 'pointer' }}
        onClick={() => handleNavClick(0)}
      >
        张罗婉月个人作品集
      </span>
      <ul style={{ display: 'flex', gap: '32px', listStyle: 'none' }}>
        {links.map((l) => (
          <li key={l.index}>
            <button
              onClick={() => handleNavClick(l.index)}
              style={{
                background: 'none',
                border: 'none',
                color: activeSection === l.index ? 'var(--purple-primary)' : 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: 500,
                transition: 'color 0.2s',
                cursor: 'pointer',
                padding: 0,
              }}
              onMouseEnter={(e) => (e.target.style.color = 'var(--purple-primary)')}
              onMouseLeave={(e) =>
                (e.target.style.color =
                  activeSection === l.index ? 'var(--purple-primary)' : 'var(--text-secondary)')
              }
            >
              {l.label}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}
