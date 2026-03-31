import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './index.css'
import Background3D from './components/Background3D'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Skills from './components/Skills'
import Contact from './components/Contact'

function MainPage({ activeSection, setActiveSection, scrollToSection }) {
  const sections = [
    { id: 'hero', component: Hero },
    { id: 'about', component: About },
    { id: 'experience', component: Experience },
    { id: 'projects', component: Projects },
    { id: 'skills', component: Skills },
    { id: 'contact', component: Contact },
  ]

  return (
    <main style={{ scrollSnapType: 'y mandatory', height: '100vh', overflowY: 'scroll', scrollBehavior: 'smooth', position: 'relative', zIndex: 1 }}>
      {sections.map((section, index) => {
        const Component = section.component
        return (
          <div
            key={section.id}
            id={section.id}
            style={{
              scrollSnapAlign: 'start',
              scrollSnapStop: 'always',
              height: '100vh',
              position: 'relative',
            }}
            onMouseEnter={() => setActiveSection(index)}
          >
            <Component onNavigate={scrollToSection} />
          </div>
        )
      })}
    </main>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState(0)

  const sections = [
    { id: 'hero' },
    { id: 'about' },
    { id: 'experience' },
    { id: 'projects' },
    { id: 'skills' },
    { id: 'contact' },
  ]

  const scrollToSection = (index) => {
    setActiveSection(index)
    const section = document.getElementById(sections[index].id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <Router basename="/my-portfolio">
      <Background3D />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      <Routes>
        <Route path="/" element={<MainPage activeSection={activeSection} setActiveSection={setActiveSection} scrollToSection={scrollToSection} />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </Router>
  )
}
