import { motion } from 'framer-motion'

export default function Hero({ onNavigate }) {
  return (
    <section
      id="hero"
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 24px',
      }}
    >
      <div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p style={{
            color: 'var(--purple-primary)',
            letterSpacing: 4,
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}>
            Product Manager · AI Builder
          </p>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            background: 'linear-gradient(135deg, #1f1f1f 30%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: 24,
          }}>
            张罗婉月
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            maxWidth: 620,
            lineHeight: 1.9,
            margin: '0 auto 40px',
          }}>
            中山大学本硕博（生物信息学方向）· 技术背景 + 产品全链路落地经验
            <br />
            主导3个科研垂直领域产品0-1规划与上线 · 累计注册用户 9万+ · 月PV 50万+
            <br />
            熟练掌握 LLM / Multi-Agent / RAG 与 Vibe Coding
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button
            onClick={() => onNavigate(3)}
            style={{
              padding: '12px 32px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #7e22ce, #a855f7)',
              color: '#fff',
              border: 'none',
              fontWeight: 600,
              fontSize: '0.95rem',
              boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
              transition: 'all 0.3s',
              cursor: 'pointer',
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
            查看作品
          </button>
          <button
            onClick={() => onNavigate(5)}
            style={{
              padding: '12px 32px',
              borderRadius: '999px',
              border: '1px solid var(--border-mid)',
              background: 'transparent',
              color: 'var(--purple-primary)',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'all 0.3s',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--purple-bg)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            联系我
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          style={{ marginTop: 64 }}
        >
          <div style={{
            width: 1,
            height: 60,
            background: 'linear-gradient(to bottom, var(--purple-light), transparent)',
            margin: '0 auto',
          }} />
        </motion.div>
      </div>
    </section>
  )
}
