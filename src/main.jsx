import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createHashRouter, RouterProvider } from 'react-router-dom'
import WelcomePage from './pages/WelcomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ResumePage from './pages/ResumePage.jsx'
import ProjectPage from './pages/ProjectPage.jsx'


const router = createHashRouter([
  {
    path: '/',
    element: <WelcomePage/>,
  },
  {
    path: '/project',
    element: <ProjectPage/>,
  },
  {
    path: '/resume',
    element: <ResumePage/>,
  },
  {
    path: '/about',
    element: <AboutPage/>,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
