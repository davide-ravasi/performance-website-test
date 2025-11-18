import { useEffect } from 'react'
import HeavyComponent from '../components/HeavyComponent'
import { useShowHints } from '../hooks/useShowHints'

// Intentionally importing entire lodash to increase bundle size
import _ from 'lodash'

function LighthouseSimple() {
  useShowHints() // Check for ?hint=true URL parameter
  // Heavy synchronous operation on mount
  useEffect(() => {
    // This blocks the main thread during initial load
    const data = Array.from({ length: 100000 }, (_, i) => ({
      id: i,
      value: Math.random()
    }))
    
    // Using lodash (entire library imported) - increases bundle size
    const shuffled = _.shuffle(data)
    const sorted = _.sortBy(shuffled, 'value')
    console.log('Processed', sorted.length, 'items')
  }, [])

  return (
    <div className="lighthouse-simple-page">
      <div className="page-header">
        <h1 className="page-title">Home</h1>
        <p className="page-description">
          Welcome to our website. Discover our products and services.
        </p>
        <p className="page-description workshop-hint">
          This page contains common performance issues perfect for your first Lighthouse audit.
          Open Lighthouse in DevTools and analyze this page to find: slow LCP, high TBT, CLS issues, and large bundle size.
        </p>
      </div>

      <div className="section">
        <h2 className="section-title">
          Home
          <span className="workshop-hint"> (Issues to Find)</span>
        </h2>
        <div className="card">
          <h3>
            <span className="title-generic">Hero Section</span>
            <span className="workshop-hint workshop-hint-title">1. Slow LCP (Largest Contentful Paint) (Large unoptimized hero image)</span>
          </h3>
          <p>Welcome to our website. Explore our featured content.</p>
          <p className="workshop-hint">The hero image below is large and unoptimized, causing slow LCP.</p>
          {/* Large unoptimized image - no dimensions, no lazy loading, no modern format */}
          <img 
            src="https://loremflickr.com/1600/900?random=hero" 
            alt="Hero image"
            className="hero-image"
          />
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Data Dashboard</span>
            <span className="workshop-hint workshop-hint-title">2. High TBT (Total Blocking Time) (Heavy synchronous JavaScript)</span>
          </h3>
          <p>View your analytics and statistics.</p>
          <p className="workshop-hint">Heavy synchronous JavaScript runs on page load, blocking the main thread.</p>
          <HeavyComponent iterations={5000000} />
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Image Gallery</span>
            <span className="workshop-hint workshop-hint-title">3. CLS (Cumulative Layout Shift) (Images without dimensions)</span>
          </h3>
          <p>Browse through our image collection.</p>
          <p className="workshop-hint">Images without dimensions cause layout shifts when they load.</p>
          <div className="image-row">
            <img src="https://loremflickr.com/400/300?random=1" alt="Image 1" />
            <img src="https://loremflickr.com/400/300?random=2" alt="Image 2" />
            <img src="https://loremflickr.com/400/300?random=3" alt="Image 3" />
          </div>
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Features</span>
            <span className="workshop-hint workshop-hint-title">4. Large Bundle Size (Entire lodash library imported)</span>
          </h3>
          <p>Discover all the features we offer.</p>
          <p className="workshop-hint">Entire lodash library is imported (check Network tab or bundle analyzer).</p>
          <p className="workshop-hint">Only shuffle and sortBy are used, but the entire library is bundled.</p>
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Content Section</span>
            <span className="workshop-hint workshop-hint-title">5. Render-Blocking Resources (Synchronous CSS and JavaScript)</span>
          </h3>
          <p>Explore our latest content and updates.</p>
          <p className="workshop-hint">All CSS and JavaScript load synchronously, blocking rendering.</p>
        </div>
      </div>

      <div className="section workshop-hint">
        <h2 className="section-title">Lighthouse Exercise</h2>
        <div className="card">
          <ol>
            <li>Open Chrome DevTools (F12)</li>
            <li>Go to the Lighthouse tab</li>
            <li>Select "Performance" category</li>
            <li>Click "Analyze page load"</li>
            <li>Review the metrics:
              <ul>
                <li>Check LCP value (should be &gt; 2.5s)</li>
                <li>Check TBT value (should be &gt; 200ms)</li>
                <li>Check CLS value (should be &gt; 0.1)</li>
                <li>Check bundle size in Diagnostics</li>
              </ul>
            </li>
            <li>Review the Opportunities section for optimization suggestions</li>
            <li>Check the Diagnostics section for detailed issues</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default LighthouseSimple

