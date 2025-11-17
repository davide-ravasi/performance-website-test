import { useEffect, useState } from 'react'

// Simulates heavy computation that blocks the main thread
function heavyComputation(iterations = 10000000) {
  let result = 0
  for (let i = 0; i < iterations; i++) {
    result += Math.sqrt(i) * Math.sin(i) * Math.cos(i)
  }
  return result
}

function HeavyComponent({ iterations = 10000000 }) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // This blocks the main thread intentionally
    const start = performance.now()
    const computed = heavyComputation(iterations)
    const end = performance.now()
    
    setResult({
      value: computed,
      time: (end - start).toFixed(2)
    })
    setLoading(false)
  }, [iterations])

  if (loading) {
    return (
      <div className="card">
        <h3>Heavy Computation Running...</h3>
        <p className="workshop-hint">This is blocking the main thread. Check Performance Panel for long tasks.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3>Heavy Computation Complete</h3>
      <p>Result: {result.value.toFixed(2)}</p>
      <p>Time taken: {result.time}ms</p>
      <p className="warning-text workshop-hint">
        ⚠️ This computation blocked the main thread for {result.time}ms, causing high TBT.
      </p>
    </div>
  )
}

export default HeavyComponent

