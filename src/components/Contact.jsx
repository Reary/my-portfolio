import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" style={{ padding: '80px 24px' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">联系我</h2>

          <p style={{
            color: 'var(--text-muted)',
            fontSize: '1rem',
            maxWidth: 480,
            margin: '48px auto 40px',
            lineHeight: 1.8,
          }}>
            欢迎交流产品、AI 方向的机会与想法。
            <br />
            <span style={{ color: 'var(--purple-primary)', fontSize: '0.9rem' }}>
              📧 1048166238@qq.com · 📱 13530299173
            </span>
          </p>

          <div style={{
            display: 'flex',
            gap: 20,
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: 80,
          }}>
            <a
              href="mailto:1048166238@qq.com"
              style={{
                padding: '14px 36px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #7e22ce, #a855f7)',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
                boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(139,92,246,0.4)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(139,92,246,0.3)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              📧 发送邮件
            </a>
            <a
              href="https://xhslink.com/m/4uluu7ZmPSL"
              target="_blank"
              rel="noreferrer"
              style={{
                padding: '14px 36px',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #ff2442, #ff6348)',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
                boxShadow: '0 4px 12px rgba(255,36,66,0.3)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(255,36,66,0.4)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(255,36,66,0.3)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              📕 小红书
            </a>
          </div>

          <div style={{
            borderTop: '1px solid var(--border-light)',
            paddingTop: 32,
            color: 'var(--text-muted)',
            fontSize: '0.8rem',
          }}>
            <p>© 2025 张罗婉月 · Built with React + Three.js</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
