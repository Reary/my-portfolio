import { motion } from 'framer-motion'

const stats = [
  { value: '3个', label: '0-1产品', link: null },
  { value: '8k+', label: '小红书', link: 'https://xhslink.com/m/4uluu7ZmPSL' },
  { value: '9万+', label: '注册用户', link: null },
  { value: '50万+', label: '月PV', link: null },
]

export default function About() {
  return (
    <section id="about" style={{ padding: '100px 24px 80px' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* <h2 className="section-title" style={{ marginBottom: 10 }}>关于我</h2> */}

          <div style={{
            display: 'grid',
            gridTemplateColumns: '280px 1fr',
            gap: 40,
          }}>
            {/* 照片区域 */}
            <div className="glass" style={{
              padding: 0,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 320,
              position: 'relative',
            }}>
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt="张罗婉月"
                style={{
                  width: '70%',
                  height: '50%',
                  objectFit: 'cover',
                  display: 'block',
                }}
                onError={(e) => {
                  console.error('Image failed to load')
                }}
              />
            </div>

            {/* 右侧信息 */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="glass" style={{ padding: 32, textAlign: 'left' }}>
                <h3 style={{ color: 'var(--purple-primary)', marginBottom: 16, fontSize: '1.2rem' }}>个人简介</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '0.95rem' }}>
                  专注于 AI 产品方向，具备从0到1完整产品规划落地能力。
                  主导3个科研垂直领域产品0-1规划与上线，具备完整数据监控体系建设、用户需求洞察与数据驱动迭代能力。
                  熟练掌握 LLM、Multi-Agent、RAG 等前沿技术，有 AI 功能和独立 AI 产品落地经验。
                  并独立参与前后端开发，具备技术产品判断力。
                </p>
                <div style={{ marginTop: 20 }}>
                  <span className="tag">产品设计</span>
                  <span className="tag">AI / LLM</span>
                  <span className="tag">数据分析</span>
                  <span className="tag">Vibe Coding</span>
                  <span className="tag">用户增长</span>
                  <span className="tag">前后端开发</span>
                </div>
              </div>

              <div className="glass" style={{ padding: 32, textAlign: 'left' }}>
                <h3 style={{ color: 'var(--purple-primary)', marginBottom: 16, fontSize: '1.2rem' }}>教育背景</h3>
                <div style={{ marginBottom: 20 }}>
                  <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>中山大学</p>
                  <p style={{ color: 'var(--purple-primary)', fontSize: '0.85rem', margin: '4px 0' }}>2022.09 — 2027.07</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>博士 · 生物与医药</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>中山大学</p>
                  <p style={{ color: 'var(--purple-primary)', fontSize: '0.85rem', margin: '4px 0' }}>2018.09 — 2022.07</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>本科 · 生物技术 · GPA 3.9（专业排名 5/72）</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: 20,
            marginTop: 32,
            justifyContent: 'space-between',
          }}>
            {stats.map((s, i) => {
              const content = (
                <>
                  <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--purple-primary)' }}>{s.value}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 8 }}>{s.label}</p>
                </>
              )

              return s.link ? (
                <motion.a
                  key={i}
                  href={s.link}
                  target="_blank"
                  rel="noreferrer"
                  className="glass"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ padding: '28px 16px', textAlign: 'center', textDecoration: 'none', cursor: 'pointer', flex: 1 }}
                  whileHover={{ y: -4 }}
                >
                  {content}
                </motion.a>
              ) : (
                <motion.div
                  key={i}
                  className="glass"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ padding: '28px 16px', textAlign: 'center', flex: 1 }}
                >
                  {content}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
