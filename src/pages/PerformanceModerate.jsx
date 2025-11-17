import { useState, useEffect } from 'react'
import SlowList from '../components/SlowList'
import ExpensiveForm from '../components/ExpensiveForm'
import { useShowHints } from '../hooks/useShowHints'

// Component that causes unnecessary re-renders
function Counter({ value, onIncrement }) {
  // This component re-renders even when its props don't change
  console.log('Counter rendered', value)
  
  return (
    <div className="counter-card">
      <h4>Counter: {value}</h4>
      <button onClick={onIncrement}>Increment</button>
    </div>
  )
}

// Component with expensive render
function ExpensiveList({ items }) {
  // Expensive operation during render
  const processed = items.map(item => {
    // Simulate expensive processing
    let result = 0
    for (let i = 0; i < 100000; i++) {
      result += Math.sqrt(i) * item.id
    }
    return { ...item, processed: result }
  })

  return (
    <div className="expensive-list">
      {processed.map(item => (
        <div key={item.id} className="list-item">
          {item.name} - Processed: {item.processed.toFixed(2)}
        </div>
      ))}
    </div>
  )
}

function PerformanceModerate() {
  useShowHints() // Check for ?hint=true URL parameter
  const [count, setCount] = useState(0)
  const [items, setItems] = useState(
    Array.from({ length: 100 }, (_, i) => ({ id: i, name: `Item ${i}` }))
  )
  const [animationRunning, setAnimationRunning] = useState(false)

  // Heavy animation causing jank
  useEffect(() => {
    if (!animationRunning) return

    let frame = 0
    const animate = () => {
      frame++
      // Expensive animation calculation
      const elements = document.querySelectorAll('.animated-box')
      elements.forEach((el, i) => {
        const offset = (frame + i * 10) % 360
        const x = Math.sin(offset * Math.PI / 180) * 100
        const y = Math.cos(offset * Math.PI / 180) * 100
        el.style.transform = `translate(${x}px, ${y}px)`
      })
      
      if (animationRunning) {
        requestAnimationFrame(animate)
      }
    }
    
    animate()
  }, [animationRunning])

  // Layout thrashing - reading and writing layout properties
  const handleLayoutThrash = () => {
    const boxes = document.querySelectorAll('.layout-box')
    boxes.forEach((box, i) => {
      // Read
      const height = box.offsetHeight
      // Write
      box.style.height = (height + 10) + 'px'
      // Read
      const width = box.offsetWidth
      // Write
      box.style.width = (width + 10) + 'px'
    })
  }

  return (
    <div className="performance-moderate-page">
      <div className="page-header">
        <h1 className="page-title">Performance Panel Moderate Demo</h1>
        <p className="page-description">
          Complex interactions with multiple performance bottlenecks.
          Perfect for deep-dive Performance Panel analysis and React Profiler.
        </p>
      </div>

      <div className="section">
        <h2 className="section-title">Complex Performance Issues</h2>

        <div className="card">
          <h3>
            1. Unnecessary React Re-renders
            <span className="workshop-hint"> (Use React Profiler to see this)</span>
          </h3>
          <p className="workshop-hint">Counter component re-renders even when props don't change.</p>
          <Counter value={count} onIncrement={() => setCount(c => c + 1)} />
          <p className="warning-text workshop-hint">
            ⚠️ Open React DevTools Profiler and record while clicking the button.
            Notice unnecessary re-renders.
          </p>
        </div>

        <div className="card">
          <h3>
            2. Expensive Component Rendering
            <span className="workshop-hint"> (Expensive calculations during render)</span>
          </h3>
          <p className="workshop-hint">This list performs expensive calculations during render.</p>
          <ExpensiveList items={items} />
          <button onClick={() => setItems([...items, { id: items.length, name: `Item ${items.length}` }])}>
            Add Item
          </button>
        </div>

        <div className="card">
          <h3>
            3. Large List with Unoptimized Search
            <span className="workshop-hint"> (10,000 items filtered synchronously)</span>
          </h3>
          <p className="workshop-hint">10,000 items filtered synchronously on every keystroke.</p>
          <SlowList />
        </div>

        <div className="card">
          <h3>
            4. Expensive Form Validation
            <span className="workshop-hint"> (Heavy validation on every keystroke)</span>
          </h3>
          <p className="workshop-hint">Heavy validation runs on every keystroke, causing high INP.</p>
          <ExpensiveForm />
        </div>

        <div className="card">
          <h3>
            5. Layout Thrashing
            <span className="workshop-hint"> (Forced reflows in a loop)</span>
          </h3>
          <p className="workshop-hint">Reading and writing layout properties in a loop causes forced reflows.</p>
          <button onClick={handleLayoutThrash}>
            Trigger Layout Thrashing
          </button>
          <div className="layout-container">
            {Array.from({ length: 20 }, (_, i) => (
              <div key={i} className="layout-box">Box {i + 1}</div>
            ))}
          </div>
          <p className="warning-text workshop-hint">
            ⚠️ Record in Performance Panel and click the button.
            Look for multiple Layout operations in the timeline.
          </p>
        </div>

        <div className="card">
          <h3>
            6. Heavy Animations Causing Jank
            <span className="workshop-hint"> (Dropped frames during animation)</span>
          </h3>
          <p className="workshop-hint">Expensive animations running every frame cause dropped frames.</p>
          <button onClick={() => setAnimationRunning(!animationRunning)}>
            {animationRunning ? 'Stop' : 'Start'} Animation
          </button>
          <div className="animation-container">
            {Array.from({ length: 50 }, (_, i) => (
              <div key={i} className="animated-box">Box {i + 1}</div>
            ))}
          </div>
          <p className="warning-text workshop-hint">
            ⚠️ Start the animation and record in Performance Panel.
            Check the FPS meter and look for dropped frames.
          </p>
        </div>
      </div>

      <div className="section workshop-hint">
        <h2 className="section-title">Advanced Analysis Exercise</h2>
        <div className="card">
          <h3>Performance Panel Analysis</h3>
          <ol>
            <li>Record a session with multiple interactions</li>
            <li>Identify long tasks and their call stacks</li>
            <li>Check for layout thrashing (multiple Layout operations)</li>
            <li>Analyze frame rate during animations</li>
            <li>Find the root cause of each performance issue</li>
          </ol>
        </div>

        <div className="card">
          <h3>React Profiler Analysis</h3>
          <ol>
            <li>Open React DevTools Profiler tab</li>
            <li>Start recording</li>
            <li>Interact with the page (click buttons, type in forms)</li>
            <li>Stop recording</li>
            <li>Analyze:
              <ul>
                <li>Which components re-rendered</li>
                <li>Why they re-rendered (props, state, parent)</li>
                <li>Render time for each component</li>
                <li>Unnecessary re-renders</li>
              </ul>
            </li>
          </ol>
        </div>

        <div className="card">
          <h3>What to Look For</h3>
          <ul>
            <li><strong>Long Tasks:</strong> Tasks &gt; 50ms blocking main thread</li>
            <li><strong>Layout Thrashing:</strong> Multiple forced reflows</li>
            <li><strong>Dropped Frames:</strong> FPS below 60 during animations</li>
            <li><strong>Unnecessary Re-renders:</strong> Components rendering without prop/state changes</li>
            <li><strong>Expensive Renders:</strong> Components taking &gt; 16ms to render</li>
            <li><strong>High INP:</strong> Interactions taking &gt; 200ms</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default PerformanceModerate

