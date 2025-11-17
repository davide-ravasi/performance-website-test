import { useState } from 'react'

// Generate a large list of items
const generateItems = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i + 1}`,
    description: `This is a description for item ${i + 1}`,
    category: ['Category A', 'Category B', 'Category C'][i % 3],
    value: Math.random() * 1000
  }))
}

const ALL_ITEMS = generateItems(10000)

function SlowList() {
  const [searchTerm, setSearchTerm] = useState('')
  const [items, setItems] = useState(ALL_ITEMS)

  // Expensive filtering operation - runs on every keystroke
  const handleSearch = (e) => {
    const term = e.target.value
    setSearchTerm(term)
    
    // This is intentionally inefficient - no debouncing, no memoization
    const filtered = ALL_ITEMS.filter(item => 
      item.name.toLowerCase().includes(term.toLowerCase()) ||
      item.description.toLowerCase().includes(term.toLowerCase()) ||
      item.category.toLowerCase().includes(term.toLowerCase())
    )
    
    setItems(filtered)
  }

  return (
    <div className="slow-list">
      <div className="card">
        <h3>Large List with Unoptimized Search</h3>
        <input
          type="text"
          placeholder="Search items..."
          value={searchTerm}
          onChange={handleSearch}
        />
        <p className="info-text workshop-hint">
          Found {items.length} items (out of {ALL_ITEMS.length} total)
        </p>
        <p className="warning-text workshop-hint">
          ⚠️ This search filters 10,000 items synchronously on every keystroke, causing high INP.
          Check Performance Panel while typing.
        </p>
      </div>
      
      <div className="list-container">
        {/* Rendering all items without virtualization - causes performance issues */}
        {items.slice(0, 100).map(item => (
          <div key={item.id} className="list-item">
            <h4>{item.name}</h4>
            <p>{item.description}</p>
            <span className="category">{item.category}</span>
            <span className="value">${item.value.toFixed(2)}</span>
          </div>
        ))}
        {items.length > 100 && (
          <p className="info-text workshop-hint">... and {items.length - 100} more items (not rendered)</p>
        )}
      </div>
    </div>
  )
}

export default SlowList

