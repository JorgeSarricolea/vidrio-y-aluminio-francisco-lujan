import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import '../index.css'
import '../App.css'
import './projects.css'
import ProjectsPage from './ProjectsPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <ProjectsPage />
    </MotionConfig>
  </StrictMode>,
)
