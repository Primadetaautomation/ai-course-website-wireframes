import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from '../home/index.jsx'
import AboutUs from '../about-us/index.jsx'
import Courses from '../courses/index.jsx'
import CourseDetail from '../course-detail/index.jsx'
import AppSolutions from '../app-solutions/index.jsx'
import AppDetail from '../app-detail/index.jsx'
import HowToGuides from '../how-to-guides/index.jsx'
import GuideDetail from '../guide-detail/index.jsx'
import Community from '../community/index.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/app-solutions" element={<AppSolutions />} />
        <Route path="/app-solutions/:id" element={<AppDetail />} />
        <Route path="/guides" element={<HowToGuides />} />
        <Route path="/guides/:id" element={<GuideDetail />} />
        <Route path="/community" element={<Community />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
