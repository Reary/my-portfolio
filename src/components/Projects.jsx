import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const projects = [
  {
    id: 'biogdp',
    title: 'BioGDP · 科研绘图平台',
    role: '产品负责人 · 0-1',
    period: '2023.03 — 至今',
    link: 'https://biogdp.com/',
    tags: ['SaaS', '科研工具', '用户增长'],
    color: '#7e22ce',
    desc: '面向科研用户的生物数据可视化绘图 SaaS 平台，定位未被满足的高价格竞品空白市场。',
    highlights: [
      '产品设计：输出 PRD、Axure 原型与路线图，4个月完成灰度版本上线',
      '功能迭代：对接 AI 检索、生图；设计绘图教程体系',
      '增长运营：小红书运营（8k+粉丝），A/B testing，建立用户反馈机制',
      '数据成果：用户增长600%，注册9万+，月活2万+，月PV 50万+，7日留存40%+',
    ],
  },
  {
    id: 'biocurategpt',
    title: 'BioCurate · AI 数据审编',
    role: '产品负责人 · 0-1',
    period: '2024.05 — 2024.12',
    link: 'https://curategpt.renlab.cn/',
    tags: ['AI', 'LLM', 'Multi-Agent', 'RAG'],
    color: '#6b21a8',
    desc: '基于 Multi-Agent 的医疗数据智能审编系统，针对 GEO 数据库的元数据标准化与质量提升。',
    highlights: [
      'Multi-Agent 架构：设计 5 大专属 Agent 协同工作流',
      'Prompt 工程：结合 chain-of-thought、in-context learning 技法',
      '模型对比：GPT-4o-mini 微调后 Acc 93.59%，提升14个百分点',
      '效果评估：准确率90%+、自动化率70%、满意度4.5/5，效率提升10-100倍',
    ],
  },
  {
    id: 'cresta',
    title: '生物大数据低代码可视化平台',
    role: '产品设计',
    period: '2023.05 — 2025.05',
    link: 'https://cresta.renlab.cn/',
    tags: ['数据可视化', 'B端', 'AI辅助'],
    color: '#581c87',
    desc: '面向生物信息学实验室的数据可视化网站构建工具，效率提升4-6倍。',
    highlights: [
      '产品定义：设计 Web Builder / BI / Data Portal 等低代码模块',
      '核心功能：用户通过"无代码+拖拽配置"模式完成建站',
      'AI 模块：基于 LLM 生成 ECharts 配置代码',
      '迭代验证：帮助团队搭建10+数据库，效率提升4-6倍',
    ],
  },
]

export default function Projects() {
  const navigate = useNavigate()

  return (
    <section id="projects" style={{ padding: '80px 24px', overflow: 'hidden' }}>
      <div className="container" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
        >
          <h2 className="section-title" style={{ marginBottom: 32 }}>项目作品</h2>

          <div style={{
            display: 'flex',
            gap: 20,
            overflowX: 'auto',
            overflowY: 'hidden',
            paddingBottom: 20,
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
          }}>
            {projects.map((p, i) => (
              <motion.div
                key={i}
                className="glass"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6, boxShadow: 'var(--shadow-hover)' }}
                onClick={() => navigate(`/project/${p.id}`)}
                style={{
                  minWidth: 340,
                  maxWidth: 340,
                  padding: 24,
                  cursor: 'pointer',
                  textAlign: 'left',
                  position: 'relative',
                  overflow: 'hidden',
                  scrollSnapAlign: 'start',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: `linear-gradient(90deg, ${p.color}, #a78bfa)`,
                }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <h3 style={{ color: 'var(--text-primary)', fontSize: '1.05rem', lineHeight: 1.3, flex: 1, fontWeight: 700 }}>{p.title}</h3>
                  <span style={{ color: 'var(--purple-primary)', fontSize: '0.75rem', whiteSpace: 'nowrap', marginLeft: 8 }}>
                    详情 →
                  </span>
                </div>
                <p style={{ color: 'var(--purple-primary)', fontSize: '0.75rem', marginBottom: 8 }}>{p.role} · {p.period}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 12 }}>{p.desc}</p>
                <div style={{ marginBottom: 12 }}>{p.tags.map(t => <span key={t} className="tag" style={{ fontSize: '0.7rem', padding: '3px 10px' }}>{t}</span>)}</div>

                <ul style={{ paddingLeft: 18, marginTop: 8, flex: 1 }}>
                  {p.highlights.map((h, j) => (
                    <li key={j} style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: 6, lineHeight: 1.6 }}>{h}</li>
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
