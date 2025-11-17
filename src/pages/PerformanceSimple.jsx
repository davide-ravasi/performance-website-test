import { useState } from 'react'
import { useShowHints } from '../hooks/useShowHints'

// Expensive computation function
function expensiveComputation(input) {
  let result = 0
  // Intentionally slow - blocks main thread
  for (let i = 0; i < 10000000; i++) {
    result += Math.sqrt(i) * Math.sin(input) * Math.cos(input)
  }
  return result
}

function PerformanceSimple() {
  useShowHints() // Check for ?hint=true URL parameter
  const [result, setResult] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [items] = useState(
    Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`)
  )
  const [filteredItems, setFilteredItems] = useState(items)

  // Expensive click handler - causes long task
  const handleExpensiveClick = () => {
    const start = performance.now()
    const computed = expensiveComputation(Math.random())
    const end = performance.now()
    
    setResult({
      value: computed,
      time: (end - start).toFixed(2)
    })
  }

  // Unoptimized search - causes high INP
  const handleSearch = (e) => {
    const term = e.target.value
    setSearchTerm(term)
    
    // Synchronous filtering - blocks main thread
    const filtered = items.filter(item => 
      item.toLowerCase().includes(term.toLowerCase())
    )
    
    setFilteredItems(filtered)
  }

  return (
    <div className="performance-simple-page">
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <p className="page-description">
          View and manage your data and analytics.
        </p>
        <p className="page-description workshop-hint">
          This page demonstrates simple performance issues that you can analyze with the Performance Panel.
          Record interactions to see long tasks and high INP values.
        </p>
      </div>

      <div className="section">
        <h2 className="section-title">
          Dashboard
          <span className="workshop-hint"> (Issues to Analyze)</span>
        </h2>
        
        <div className="card">
          <h3>
            <span className="title-generic">Data Processing</span>
            <span className="workshop-hint workshop-hint-title">1. Long Task on Button Click (Record in Performance Panel)</span>
          </h3>
          <p>Process your data with a single click.</p>
          <p className="workshop-hint">Click the button below and record in Performance Panel to see a long task.</p>
          <button onClick={handleExpensiveClick}>
            Process Data
          </button>
          {result && (
            <div className="result">
              <p>Result: {result.value.toFixed(2)}</p>
              <p>Time: {result.time}ms</p>
              <p className="warning-text workshop-hint">
                ⚠️ This computation blocked the main thread for {result.time}ms.
                Check Performance Panel for the long task (red triangle).
              </p>
            </div>
          )}
        </div>

        <div className="card">
          <h3>
            <span className="title-generic">Product Search</span>
            <span className="workshop-hint workshop-hint-title">2. High INP on Input (Type to see high INP)</span>
          </h3>
          <p>Search for products in our catalog.</p>
          <p className="workshop-hint">Type in the search box and record in Performance Panel to see high INP.</p>
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <p className="info-text workshop-hint">
            Found {filteredItems.length} items
          </p>
          <p className="warning-text workshop-hint">
            ⚠️ This search filters 1,000 items synchronously on every keystroke.
            Check Performance Panel for high INP values while typing.
          </p>
        </div>

        <div className="card">
          <h3>Search Results</h3>
          <div className="search-results">
            {filteredItems.slice(0, 50).map((item, index) => (
              <div key={index} className="result-item">{item}</div>
            ))}
            {filteredItems.length > 50 && (
              <p>... and {filteredItems.length - 50} more</p>
            )}
          </div>
        </div>
      </div>

      <div className="section workshop-hint">
        <h2 className="section-title">Performance Panel Exercise</h2>
        <div className="card">
          <h3>Recording and Analyzing</h3>
          <ol>
            <li>Open Chrome DevTools (F12)</li>
            <li>Go to the Performance tab</li>
            <li>Click the record button (circle icon)</li>
            <li>Interact with the page:
              <ul>
                <li>Click the "Run Expensive Computation" button</li>
                <li>Type in the search input field</li>
              </ul>
            </li>
            <li>Stop recording</li>
            <li>Analyze the timeline:
              <ul>
                <li>Look for red triangles (long tasks)</li>
                <li>Check the Main thread activity</li>
                <li>Click on long tasks to see call stacks</li>
                <li>Identify which functions are causing bottlenecks</li>
              </ul>
            </li>
          </ol>
        </div>

        <div className="card">
          <h3>What to Look For</h3>
          <ul>
            <li><strong>Long Tasks:</strong> Tasks longer than 50ms (marked with red triangles)</li>
            <li><strong>Main Thread Blocking:</strong> Red bars in the Main thread timeline</li>
            <li><strong>Call Stacks:</strong> Click on a long task to see which functions are called</li>
            <li><strong>Event Handlers:</strong> Find the event handlers causing delays</li>
            <li><strong>JavaScript Execution:</strong> Yellow bars showing JS execution time</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default PerformanceSimple

