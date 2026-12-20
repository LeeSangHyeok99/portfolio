import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import { trackGlow } from './glow'
import Home from './pages/Home'
import Info from './pages/Info'
import Letter from './pages/Letter'
import NotFound from './pages/NotFound'
import ProjectPage from './pages/ProjectPage'
import ProjectsIndex from './pages/ProjectsIndex'
import Skills from './pages/Skills'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(trackGlow, [])

  return (
    <div className="shell">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsIndex />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/letter" element={<Letter />} />
          <Route path="/info" element={<Info />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
