import { useShowHints } from '../hooks/useShowHints'

function Home() {
  useShowHints() // Check for ?hint=true URL parameter
  return (
    <div className="home-page">
      <div className="page-header">
        <h1 className="page-title">Performance Workshop Demo</h1>
        <p className="page-description workshop-hint">
          This demo application contains intentional performance issues for learning and analysis.
          Use the navigation above to explore different demo pages designed for specific performance analysis tools.
        </p>
      </div>

      <div className="section">
        <h2 className="section-title">Lighthouse Demo Pages</h2>
        <div className="card">
          <h3>Lighthouse Simple</h3>
          <p className="workshop-hint">
            A basic page with common performance issues perfect for your first Lighthouse audit.
            Look for: slow LCP, high TBT, CLS issues, and large bundle size.
          </p>
          <ul className="workshop-hint">
            <li>Large unoptimized hero image</li>
            <li>Heavy synchronous JavaScript</li>
            <li>Missing image dimensions</li>
            <li>No lazy loading</li>
          </ul>
        </div>
        <div className="card">
          <h3>Lighthouse Moderate</h3>
          <p className="workshop-hint">
            A more complex page with multiple performance bottlenecks.
            Ideal for deeper Lighthouse analysis and understanding optimization strategies.
          </p>
          <ul className="workshop-hint">
            <li>Multiple large images in gallery</li>
            <li>Render-blocking resources</li>
            <li>Complex layout with layout shifts</li>
            <li>Large JavaScript bundle with unused code</li>
          </ul>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Performance Panel Demo Pages</h2>
        <div className="card">
          <h3>Performance Simple</h3>
          <p className="workshop-hint">
            Simple interactions designed to demonstrate Performance Panel analysis.
            Record interactions to see long tasks and high INP values.
          </p>
          <ul className="workshop-hint">
            <li>Expensive click handlers</li>
            <li>Unoptimized search input</li>
            <li>Synchronous heavy computation</li>
          </ul>
        </div>
        <div className="card">
          <h3>Performance Moderate</h3>
          <p className="workshop-hint">
            Complex interactions with multiple performance bottlenecks.
            Perfect for deep-dive Performance Panel analysis and React Profiler.
          </p>
          <ul className="workshop-hint">
            <li>Complex forms with expensive handlers</li>
            <li>Large lists without virtualization</li>
            <li>Heavy animations causing jank</li>
            <li>Unnecessary React re-renders</li>
          </ul>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title">Getting Started</h2>
        <div className="card">
          <h3>For Lighthouse Analysis</h3>
          <ol>
            <li>Open Chrome DevTools (F12)</li>
            <li>Go to the Lighthouse tab</li>
            <li>Select "Performance" category</li>
            <li>Click "Analyze page load"</li>
            <li>Review the metrics and opportunities</li>
          </ol>
        </div>
        <div className="card">
          <h3>For Performance Panel Analysis</h3>
          <ol>
            <li>Open Chrome DevTools (F12)</li>
            <li>Go to the Performance tab</li>
            <li>Click the record button</li>
            <li>Interact with the page</li>
            <li>Stop recording and analyze the timeline</li>
          </ol>
        </div>
        <div className="card">
          <h3>For CSS Coverage</h3>
          <ol>
            <li>Open Chrome DevTools (F12)</li>
            <li>Press Cmd+Shift+P (Mac) or Ctrl+Shift+P (Windows)</li>
            <li>Type "Show Coverage" and select it</li>
            <li>Click the record button</li>
            <li>Reload the page</li>
            <li>Review unused CSS in the coverage report</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default Home

