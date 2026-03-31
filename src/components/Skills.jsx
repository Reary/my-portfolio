import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: '产品能力',
    items: ['需求分析', 'PRD 撰写', 'Axure 原型', '竞品分析', '用户增长', '数据驱动', '路线图规划'],
  },
  {
    title: 'AI / 技术',
    items: ['LLM Prompt Engineering', 'RAG', 'Multi-Agent 架构', '模型效果评测', 'Vibe Coding', 'Claude Code', 'Coze / 同类平台'],
  },
  {
    title: '编程 / 工具',
    items: ['Python', 'JavaScript', 'SQL', 'Java', 'R 语言', 'Axure', 'Office / Excel'],
  },
  {
    title: '证书 / 语言',
    items: ['CET-6', '日语 N2', '驾照 C', '教师资格证（高中生物）', '挑战杯 全国铜奖', '挑战杯 广东省金奖'],
  },
]

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '80px 24px' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">技能 & 证书</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24,
            marginTop: 48,
          }}>
            {skillGroups.map((group, i) => (
              <motion.div
                key={i}
                className="glass"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                style={{ padding: 28, textAlign: 'left' }}
              >
                <h3 style={{ color: 'var(--purple-primary)', marginBottom: 16, fontSize: '1rem', fontWeight: 700 }}>
                  {group.title}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
                  {group.items.map((item) => (
                    <span key={item} className="tag" style={{ marginBottom: 6 }}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
