import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect } from 'react'

const projectsData = {
  'biogdp': {
    title: 'BioGDP · 科研绘图平台',
    role: '产品负责人 · 0-1',
    period: '2023.03 — 至今',
    link: 'https://biogdp.com/',
    tags: ['SaaS', '科研工具', 'PRD', 'Axure', '用户增长'],
    color: '#7e22ce',
    desc: '面向科研用户的生物数据可视化绘图 SaaS 平台，定位未被满足的高价格竞品（BioRender）空白市场。',
    sections: [
      {
        title: '项目背景',
        content: '科研人员在论文发表过程中需要大量高质量的生物学绘图，但市场上主流工具 BioRender 价格昂贵（年费数千元），且功能复杂。我们发现了这一市场空白，决定打造一款更易用、更实惠的科研绘图 SaaS 平台。'
      },
      {
        title: '具体工作',
        content: '完成产品定义与功能架构设计，输出 PRD、Axure 原型与路线图。协调前端/UI/图形算法团队，4个月内完成灰度版本上线。功能迭代包括调研和对接外部服务支持 AI 检索、生图，以及设计绘图教程体系。线上线下培训触达用户，小红书内容运营（8k+粉丝），建立用户反馈机制（问卷+私域），A/B testing 检验各项功能与运营策略。'
      },
      {
        title: '成果',
        content: '上线两年用户增长600%，注册用户9万+，月活2万+，月PV 50万+，7日留存40%+。'
      },
      {
        title: '项目截图',
        images: ['gdp-1.png', 'gdp-2.png', 'gdp-3.png', 'GDP.gif']
      }
    ]
  },
  'biocurategpt': {
    title: 'BioCurate · AI 数据审编',
    role: '产品负责人 · 0-1',
    period: '2024.05 — 2024.12',
    link: 'https://curategpt.renlab.cn/',
    tags: ['AI', 'LLM', 'Multi-Agent', 'RAG', '医疗'],
    color: '#6b21a8',
    desc: '基于 Multi-Agent 的医疗数据智能审编系统，针对 GEO 数据库（24万+研究，756万+样本）的元数据标准化与质量提升。',
    sections: [
      {
        title: '项目背景',
        content: 'GEO 数据库包含24万+研究、756万+样本，但元数据质量参差不齐，人工审编耗时巨大（通常需要3天）。我们设计了基于 Multi-Agent 的智能审编系统，将效率提升10-100倍。'
      },
      {
        title: '具体工作',
        content: '设计 Query Refiner / Data Retriever / Relevance Evaluator / Sample Grouper / Metadata Harmonizer 五大专属 Agent 协同工作流，确保数据处理的准确性、鲁棒性和 JSON 结构输出规范。为各 Agent 设计专属 Prompt，结合 chain-of-thought、in-context learning 技法。对比 GPT、DeepSeek、Qwen、Kimi 等 LLM 表现，验证 fine-tuning 有效性（GPT-4o-mini 微调后 Acc 93.59%，提升14个百分点）。主导人机交互设计、PRD撰写、原型设计、需求评审、开发协同、上线发布全链路。'
      },
      {
        title: '成果',
        content: '审编准确率90%+、自动化率70%、用户满意度4.5/5，效率提升10-100倍（人工3天 → AI 1小时）。构建968人筛选的 GEO 数据集作为 benchmark，DeepSeek-R1 Acc 达 94.42%。'
      },
      {
        title: '项目截图',
        images: ['curategpt-1.png']
      }
    ]
  },
  'cresta': {
    title: '生物大数据低代码可视化平台',
    role: '产品设计',
    period: '2023.05 — 2025.05',
    link: 'https://cresta.renlab.cn/',
    linkNote: '访问建站成品（内部网站）→',
    tags: ['数据可视化', 'B端', 'AI辅助', 'ECharts'],
    color: '#581c87',
    desc: '面向生物信息学实验室的数据可视化网站构建工具，将原本2人2个月的建站工作压缩为1人1个月，效率提升4-6倍。',
    sections: [
      {
        title: '项目背景',
        content: '生物信息学实验室需要展示网站来呈现研究成果，但建站成本高、周期长（通常需要2人2个月）。我们设计了低代码可视化平台，将建站效率提升4-6倍。'
      },
      {
        title: '具体工作',
        content: '分析痛点（展示网站建设成本高、周期长），设计 Web Builder / BI / Data Portal 等低代码模块。动态数据结构与可视化逻辑，数据处理与可视化解耦，用户通过"无代码+拖拽配置"模式完成建站。支持上传数据表、拖拽组件、筛选交互等功能。识别可视化需求为用户降低认知成本，基于 LLM 生成 ECharts 配置代码。Agent 流程：提取需求 → 封装用户数据 → 固定 Prompt 模板 → 格式约束 → LLM 直接输出可用 ECharts 代码。'
      },
      {
        title: '成果',
        content: '测试-修改-验证闭环，产品上线后帮助团队搭建10+数据库，效率提升4-6倍（从2人2个月压缩为1人1个月）。'
      },
      {
        title: '项目截图',
        images: ['lowcode-1.gif', 'lowcode-2.gif']
      }
    ]
  }
}

export default function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projectsData[id]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ color: 'var(--text-primary)', marginBottom: 16 }}>项目未找到</h1>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '12px 32px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #7e22ce, #a855f7)',
              color: '#fff',
              border: 'none',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', padding: '100px 24px 80px', background: 'var(--bg-primary)', position: 'relative', zIndex: 1 }}>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          style={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            zIndex: 200,
            padding: '12px 24px',
            borderRadius: 999,
            background: `linear-gradient(135deg, ${project.color}, #a855f7)`,
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.95rem',
            textDecoration: 'none',
            boxShadow: '0 4px 20px rgba(139, 92, 246, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {project.linkNote ? project.linkNote : '访问项目 →'}
        </a>
      )}
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '8px 20px',
              borderRadius: 999,
              border: '1px solid var(--border-mid)',
              background: 'transparent',
              color: 'var(--purple-primary)',
              fontWeight: 500,
              cursor: 'pointer',
              marginBottom: 32,
              fontSize: '0.9rem',
            }}
          >
            ← 返回首页
          </button>

          <div style={{
            height: 4,
            background: `linear-gradient(90deg, ${project.color}, #a78bfa)`,
            borderRadius: 2,
            marginBottom: 24,
          }} />

          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            color: 'var(--text-primary)',
            marginBottom: 16,
          }}>
            {project.title}
          </h1>

          <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--purple-primary)', fontWeight: 600 }}>{project.role}</span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <span style={{ color: 'var(--text-muted)' }}>{project.period}</span>
            {project.link && (
              <>
                <span style={{ color: 'var(--text-muted)' }}>·</span>
                <a href={project.link} target="_blank" rel="noreferrer" style={{ color: 'var(--purple-primary)', textDecoration: 'none' }}>
                  访问项目 →
                </a>
              </>
            )}
          </div>

          <div style={{ marginBottom: 32 }}>
            {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
          </div>

          <p style={{
            fontSize: '1.1rem',
            lineHeight: 1.8,
            color: 'var(--text-secondary)',
            marginBottom: 48,
            padding: 24,
            background: 'var(--bg-card)',
            borderRadius: 12,
            borderLeft: `4px solid ${project.color}`,
          }}>
            {project.desc}
          </p>

          {project.sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass"
              style={{ padding: 32, marginBottom: 24, textAlign: 'left' }}
            >
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--purple-primary)',
                marginBottom: 16,
              }}>
                {section.title}
              </h2>
              {section.images ? (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: section.images.length === 1 ? '1fr' : 'repeat(2, 1fr)',
                  gap: 16,
                }}>
                  {section.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={`/my-portfolio/${img}`}
                      alt={`${project.title} - ${idx + 1}`}
                      style={{
                        width: '100%',
                        height: 'auto',
                        borderRadius: 8,
                        border: '1px solid var(--border-light)',
                      }}
                      onError={(e) => {
                        console.error('Image failed to load:', img)
                        console.log('Attempted path:', e.target.src)
                      }}
                    />
                  ))}
                </div>
              ) : (
                <p style={{
                  fontSize: '1rem',
                  lineHeight: 1.9,
                  color: 'var(--text-secondary)',
                }}>
                  {section.content}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
