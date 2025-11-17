import { useEffect, useState } from 'react'
import HeavyComponent from '../components/HeavyComponent'
import ImageGallery from '../components/ImageGallery'
import { useShowHints } from '../hooks/useShowHints'

// Importing multiple large libraries to increase bundle size
import _ from 'lodash'
import moment from 'moment'

function LighthouseModerate() {
  useShowHints() // Check for ?hint=true URL parameter
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  // Simulate heavy data processing on mount
  useEffect(() => {
    // Multiple heavy operations
    const processData = () => {
      const items = Array.from({ length: 50000 }, (_, i) => ({
        id: i,
        name: `Item ${i}`,
        date: moment().subtract(i, 'days').format('YYYY-MM-DD'),
        value: Math.random() * 1000
      }))

      // Using lodash operations
      const grouped = _.groupBy(items, item => moment(item.date).format('YYYY-MM'))
      const sorted = _.sortBy(items, 'value')
      const filtered = _.filter(sorted, item => item.value > 500)

      return { grouped, sorted, filtered }
    }

    const result = processData()
    setData(result.filtered.slice(0, 100))
    setLoading(false)
  }, [])

  return (
    <div className="lighthouse-moderate-page">
      <div className="page-header">
        <h1 className="page-title">Gallery</h1>
        <p className="page-description">
          Browse through our collection of images and content.
        </p>
        <p className="page-description workshop-hint">
          A more complex page with multiple performance bottlenecks.
          This page demonstrates real-world performance issues that require deeper analysis.
        </p>
      </div>

      <div className="section">
        <h2 className="section-title">
          Gallery
          <span className="workshop-hint"> (Complex Performance Issues)</span>
        </h2>
        
        <div className="card">
          <h3>
            <span className="title-generic">Photo Gallery</span>
            <span className="workshop-hint workshop-hint-title">1. Image Gallery with Multiple Large Images (Slow LCP and high bandwidth)</span>
          </h3>
          <p>View our collection of high-quality images.</p>
          <p className="workshop-hint">Multiple unoptimized images loading simultaneously, causing slow LCP and high bandwidth usage.</p>
          <ImageGallery />
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Analytics Dashboard</span>
            <span className="workshop-hint workshop-hint-title">2. Heavy JavaScript Processing (Blocks main thread)</span>
          </h3>
          <p>View detailed analytics and reports.</p>
          <p className="workshop-hint">Complex data processing with large libraries blocks the main thread.</p>
          {loading ? (
            <p>Loading data...</p>
          ) : (
            <div>
              <p>Processed {data.length} items</p>
              <HeavyComponent iterations={8000000} />
            </div>
          )}
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Advanced Features</span>
            <span className="workshop-hint workshop-hint-title">3. Large JavaScript Bundle (lodash ~70KB, moment.js ~67KB)</span>
          </h3>
          <p>Explore our advanced functionality and tools.</p>
          <p className="workshop-hint">Multiple large libraries imported (lodash ~70KB, moment.js ~67KB).</p>
          <p className="workshop-hint">Check the Network tab to see the bundle size.</p>
          <ul className="workshop-hint">
            <li>Lodash: Entire library imported (only groupBy, sortBy, filter used)</li>
            <li>Moment.js: Entire library imported (only format and subtract used)</li>
            <li>No tree-shaking or code splitting</li>
          </ul>
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Styled Content</span>
            <span className="workshop-hint workshop-hint-title">4. Render-Blocking CSS (Blocks initial render)</span>
          </h3>
          <p>Beautifully styled content sections.</p>
          <p className="workshop-hint">All styles load synchronously, blocking initial render.</p>
          <div className="complex-layout">
            <div className="layout-box">Box 1</div>
            <div className="layout-box">Box 2</div>
            <div className="layout-box">Box 3</div>
            <div className="layout-box">Box 4</div>
          </div>
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Dynamic Content</span>
            <span className="workshop-hint workshop-hint-title">5. Layout Shifts (Cumulative layout shifts)</span>
          </h3>
          <p>Content that updates dynamically based on your preferences.</p>
          <p className="workshop-hint">Dynamic content loading causes cumulative layout shifts.</p>
          <div className="dynamic-content">
            {loading ? (
              <p>Loading content...</p>
            ) : (
              <div>
                <h4>Data Items</h4>
                <ul className="data-list">
                  {data.slice(0, 20).map(item => (
                    <li key={item.id}>
                      {item.name} - {item.date} - ${item.value.toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Additional Resources</span>
            <span className="workshop-hint workshop-hint-title">6. No Resource Hints (Missing preload/prefetch)</span>
          </h3>
          <p>Access additional resources and information.</p>
          <p className="workshop-hint">Missing preload, prefetch, and preconnect hints for critical resources.</p>
        </div>
      </div>

      <div className="section workshop-hint">
        <h2 className="section-title">Advanced Lighthouse Analysis</h2>
        <div className="card">
          <ol>
            <li>Run Lighthouse audit and review all metrics</li>
            <li>Check the Opportunities section:
              <ul>
                <li>Remove unused JavaScript</li>
                <li>Efficiently encode images</li>
                <li>Preload key requests</li>
                <li>Reduce render-blocking resources</li>
              </ul>
            </li>
            <li>Review Diagnostics:
              <ul>
                <li>Total blocking time breakdown</li>
                <li>JavaScript execution time</li>
                <li>Main thread work breakdown</li>
                <li>DOM size</li>
              </ul>
            </li>
            <li>Check Network tab for:
              <ul>
                <li>Bundle sizes</li>
                <li>Number of requests</li>
                <li>Load order</li>
              </ul>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default LighthouseModerate

