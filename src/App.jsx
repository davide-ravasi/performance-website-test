import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import WorkshopOverview from './pages/WorkshopOverview'
import LighthouseSimple from './pages/LighthouseSimple'
import LighthouseModerate from './pages/LighthouseModerate'
import PerformanceSimple from './pages/PerformanceSimple'
import PerformanceModerate from './pages/PerformanceModerate'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="main-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/lighthouse-simple" className="nav-link">Lighthouse Simple</Link>
          <Link to="/lighthouse-moderate" className="nav-link">Lighthouse Moderate</Link>
          <Link to="/performance-simple" className="nav-link">Performance Simple</Link>
          <Link to="/performance-moderate" className="nav-link">Performance Moderate</Link>
        </nav>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<WorkshopOverview />} />
            <Route path="/lighthouse-simple" element={<LighthouseSimple />} />
            <Route path="/lighthouse-moderate" element={<LighthouseModerate />} />
            <Route path="/performance-simple" element={<PerformanceSimple />} />
            <Route path="/performance-moderate" element={<PerformanceModerate />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

