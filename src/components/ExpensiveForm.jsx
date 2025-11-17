import { useState } from 'react'

// Expensive validation function
function validateEmail(email) {
  // Intentionally complex validation
  const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
  
  // Simulate expensive operation
  let result = false
  for (let i = 0; i < 1000000; i++) {
    result = regex.test(email)
  }
  return result
}

// Expensive password strength check
function checkPasswordStrength(password) {
  let strength = 0
  const checks = [
    /[a-z]/,      // lowercase
    /[A-Z]/,      // uppercase
    /[0-9]/,      // numbers
    /[^a-zA-Z0-9]/, // special chars
  ]
  
  // Intentionally inefficient - runs multiple times
  for (let i = 0; i < 1000; i++) {
    strength = checks.reduce((acc, regex) => {
      return acc + (regex.test(password) ? 1 : 0)
    }, 0)
  }
  
  return strength
}

function ExpensiveForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  })
  const [errors, setErrors] = useState({})
  const [passwordStrength, setPasswordStrength] = useState(0)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))

    // Expensive validation on every keystroke - no debouncing
    if (name === 'email' && value) {
      const isValid = validateEmail(value)
      setErrors(prev => ({
        ...prev,
        email: isValid ? '' : 'Invalid email format'
      }))
    }

    if (name === 'password' && value) {
      const strength = checkPasswordStrength(value)
      setPasswordStrength(strength)
    }

    if (name === 'confirmPassword' && value) {
      setErrors(prev => ({
        ...prev,
        confirmPassword: value === formData.password ? '' : 'Passwords do not match'
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Expensive synchronous operation on submit
    const start = performance.now()
    let result = 0
    for (let i = 0; i < 50000000; i++) {
      result += Math.sqrt(i)
    }
    const end = performance.now()
    
    alert(`Form submitted! (Processing took ${(end - start).toFixed(2)}ms)`)
  }

  const getStrengthColor = () => {
    if (passwordStrength === 0) return '#ccc'
    if (passwordStrength <= 2) return '#e74c3c'
    if (passwordStrength === 3) return '#f39c12'
    return '#27ae60'
  }

  return (
    <div className="expensive-form">
      <div className="card">
        <h3>Expensive Form Validation</h3>
        <p className="warning-text workshop-hint">
          ⚠️ This form runs expensive validation on every keystroke, causing high INP.
          Record in Performance Panel while typing.
        </p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            {formData.password && (
              <div className="strength-indicator">
                <div 
                  className="strength-bar"
                  style={{ 
                    width: `${(passwordStrength / 4) * 100}%`,
                    backgroundColor: getStrengthColor()
                  }}
                />
                <span>Strength: {passwordStrength}/4</span>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <span className="error">{errors.confirmPassword}</span>
            )}
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default ExpensiveForm

