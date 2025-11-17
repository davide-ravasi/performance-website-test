import { useState, useEffect } from 'react'

export function useShowHints() {
  const [showHints, setShowHints] = useState(false)

  useEffect(() => {
    // Check URL parameter
    const params = new URLSearchParams(window.location.search)
    const hintParam = params.get('hint')
    const shouldShow = hintParam === 'true'
    
    setShowHints(shouldShow)
    
    // Add class to body for CSS targeting
    if (shouldShow) {
      document.body.classList.add('show-hints')
    } else {
      document.body.classList.remove('show-hints')
    }
  }, [])

  return showHints
}

