import { motion } from 'framer-motion'

const experiences = [
  {
    company: '广州某生物信息科技公司',
    role: '产品实习生 → 独立产品负责人',
    period: '2023.03 — 2026.02',
    desc: '负责科研垂直领域 SaaS 产品的0-1规划与落地，主导 BioGDP 科研绘图平台全流程产品设计与运营。3年间从实习生成长为独立产品负责人。',
    highlights: [
      '主导 BioGDP 科研绘图平台从0到1设计，独立完成竞品分析、需求洞察、PRD撰写、Axure原型与路线图设计',
      '功能迭代：调研和对接外部服务支持 AI 检索、生图；设计绘图教程体系',
      '增长运营：线上线下培训触达用户，小红书内容运营（粉丝8k+），建立用户反馈机制（问卷+私域），A/B testing 检验',
      '数据成果：上线两年用户数增长600%，注册用户9万+，月活2万+，月PV 50万+，用户7日留存率40%+',
      '技术栈：LLM、RAG、Python、SQL、埋点体系',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '80px 24px', overflow: 'hidden' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">实习经历</h2>

          <div style={{ marginTop: 48, position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: 24,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(to bottom, var(--purple-light), transparent)',
            }} />

            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="glass"
                style={{ marginLeft: 52, padding: 32, marginBottom: 24, textAlign: 'left' }}
              >
                <div style={{
                  position: 'absolute',
                  left: 16,
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: 'var(--purple-primary)',
                  boxShadow: '0 0 12px rgba(139,92,246,0.4)',
                  marginTop: 8,
                }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <h3 style={{ color: 'var(--text-primary)', fontSize: '1.15rem', marginBottom: 4 }}>{exp.company}</h3>
                    <p style={{ color: 'var(--purple-primary)', fontWeight: 600 }}>{exp.role}</p>
                  </div>
                  <span style={{
                    padding: '4px 14px',
                    borderRadius: 999,
                    background: 'var(--purple-bg)',
                    border: '1px solid var(--border-mid)',
                    color: 'var(--purple-primary)',
                    fontSize: '0.8rem',
                    whiteSpace: 'nowrap',
                  }}>{exp.period}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', margin: '12px 0', fontSize: '0.9rem' }}>{exp.desc}</p>
                <ul style={{ paddingLeft: 20 }}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 8, lineHeight: 1.7 }}>{h}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
