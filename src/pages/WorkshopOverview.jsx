import { Link } from 'react-router-dom'
import { useShowHints } from '../hooks/useShowHints'

function WorkshopOverview() {
  useShowHints() // Check for ?hint=true URL parameter

  return (
    <div className="workshop-overview-page">
      <div className="page-header">
        <h1 className="page-title">Frontend Performance Workshop</h1>
        <p className="page-description">
          Essential tools and techniques for measuring and analyzing frontend performance.
        </p>
        <p className="page-description workshop-hint">
          This workshop covers three main areas that mirror a real performance analysis workflow.
        </p>
      </div>

      <div className="section">
        <div className="workshop-summary-card">
          <h2>Workshop Summary</h2>
          <p>This workshop covers three main areas that mirror a real performance analysis workflow:</p>
          <ol>
            <li>
              <a href="#part-1-measuring" className="summary-anchor-link">
                <strong>Measuring Performances</strong> - Use Lighthouse to get an overview of performance metrics
              </a>
            </li>
            <li>
              <a href="#part-2-analyzing" className="summary-anchor-link">
                <strong>Analyzing Performances</strong> - Use Chrome DevTools to dive deep into specific issues
              </a>
            </li>
            <li>
              <a href="#part-3-framework" className="summary-anchor-link">
                <strong>Framework-Specific Performance Analysis</strong> - Use React DevTools to optimize component-level performance
              </a>
            </li>
          </ol>
          <p className="workshop-hint">Remember: Measure → Analyze → Fix → Verify</p>
        </div>
      </div>


      {/* Part 1: Lighthouse */}
      <div id="part-1-measuring" className="section">
        <div className="workshop-part-card">
          <div className="part-header">
            <h2 className="part-number">Part 1</h2>
            <h2 className="part-title">Measuring Performances</h2>
          </div>
          <p className="part-subtitle">Lighthouse metrics and Core Web Vitals</p>
          
          <div className="part-content">
            <div className="content-block">
              <h3>What is Lighthouse?</h3>
              <p>An open-source, automated tool that audits web pages for:</p>
              <ul>
                <li>Performance</li>
                <li>Accessibility</li>
                <li>Best Practices</li>
                <li>SEO</li>
              </ul>
              <p className="workshop-hint">For this workshop, we focus on the performance audit.</p>
            </div>

            <div className="content-block">
              <h3>Essential Metrics</h3>
              <p>Understanding the key performance metrics you'll be measuring:</p>
              
              <div className="metrics-grid">
                <div className="metric-card core-web-vital">
                  <div className="core-web-vital-badge">Core Web Vital</div>
                  <h3>
                    <a href="https://developer.chrome.com/docs/lighthouse/performance/lighthouse-largest-contentful-paint" target="_blank" rel="noopener noreferrer">
                      LCP
                    </a>
                  </h3>
                  <p className="metric-full-name">Largest Contentful Paint</p>
                  <p>LCP measures when the largest content element in the viewport is rendered to the screen.</p>
                  <div className="metric-thresholds">
                    <div className="threshold-item threshold-good">
                      <span className="threshold-label">0–2.5s</span>
                      <span className="threshold-status">Green (fast)</span>
                    </div>
                    <div className="threshold-item threshold-moderate">
                      <span className="threshold-label">2.5–4.0s</span>
                      <span className="threshold-status">Orange (moderate)</span>
                    </div>
                    <div className="threshold-item threshold-slow">
                      <span className="threshold-label">Over 4.0s</span>
                      <span className="threshold-status">Red (slow)</span>
                    </div>
                  </div>
                  <a href="https://developer.chrome.com/docs/lighthouse/performance/lighthouse-largest-contentful-paint" target="_blank" rel="noopener noreferrer" className="metric-link">
                    Learn more →
                  </a>
                </div>

                <div className="metric-card core-web-vital">
                  <div className="core-web-vital-badge">Core Web Vital</div>
                  <h3>
                    <a href="https://web.dev/articles/inp" target="_blank" rel="noopener noreferrer">
                      INP
                    </a>
                  </h3>
                  <p className="metric-full-name">Interaction to Next Paint</p>
                  <p>INP measures responsiveness to user interactions.</p>
                  <div className="metric-thresholds">
                    <div className="threshold-item threshold-good">
                      <span className="threshold-label">0–200ms</span>
                      <span className="threshold-status">Green (fast)</span>
                    </div>
                    <div className="threshold-item threshold-moderate">
                      <span className="threshold-label">200–500ms</span>
                      <span className="threshold-status">Orange (moderate)</span>
                    </div>
                    <div className="threshold-item threshold-slow">
                      <span className="threshold-label">Over 500ms</span>
                      <span className="threshold-status">Red (slow)</span>
                    </div>
                  </div>
                  <a href="https://web.dev/articles/inp" target="_blank" rel="noopener noreferrer" className="metric-link">
                    Learn more →
                  </a>
                </div>

                <div className="metric-card core-web-vital">
                  <div className="core-web-vital-badge">Core Web Vital</div>
                  <h3>
                    <a href="https://web.dev/articles/cls" target="_blank" rel="noopener noreferrer">
                      CLS
                    </a>
                  </h3>
                  <p className="metric-full-name">Cumulative Layout Shift</p>
                  <p>CLS measures how much content shifts unexpectedly.</p>
                  <div className="metric-thresholds">
                    <div className="threshold-item threshold-good">
                      <span className="threshold-label">0–0.1</span>
                      <span className="threshold-status">Green (fast)</span>
                    </div>
                    <div className="threshold-item threshold-moderate">
                      <span className="threshold-label">0.1–0.25</span>
                      <span className="threshold-status">Orange (moderate)</span>
                    </div>
                    <div className="threshold-item threshold-slow">
                      <span className="threshold-label">Over 0.25</span>
                      <span className="threshold-status">Red (slow)</span>
                    </div>
                  </div>
                  <a href="https://web.dev/articles/cls" target="_blank" rel="noopener noreferrer" className="metric-link">
                    Learn more →
                  </a>
                </div>

                <div className="metric-card">
                  <h3>
                    <a href="https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint" target="_blank" rel="noopener noreferrer">
                      FCP
                    </a>
                  </h3>
                  <p className="metric-full-name">First Contentful Paint</p>
                  <p>FCP measures how long it takes the browser to render the first piece of DOM content after a user navigates to your page.</p>
                  <div className="metric-thresholds">
                    <div className="threshold-item threshold-good">
                      <span className="threshold-label">0–1.8s</span>
                      <span className="threshold-status">Green (fast)</span>
                    </div>
                    <div className="threshold-item threshold-moderate">
                      <span className="threshold-label">1.8–3.0s</span>
                      <span className="threshold-status">Orange (moderate)</span>
                    </div>
                    <div className="threshold-item threshold-slow">
                      <span className="threshold-label">Over 3.0s</span>
                      <span className="threshold-status">Red (slow)</span>
                    </div>
                  </div>
                  <a href="https://developer.chrome.com/docs/lighthouse/performance/first-contentful-paint" target="_blank" rel="noopener noreferrer" className="metric-link">
                    Learn more →
                  </a>
                </div>

                <div className="metric-card">
                  <h3>
                    <a href="https://developer.chrome.com/docs/lighthouse/performance/speed-index" target="_blank" rel="noopener noreferrer">
                      Speed Index
                    </a>
                  </h3>
                  <p className="metric-full-name">Speed Index</p>
                  <p>Speed Index measures how quickly content is visually displayed during page load.</p>
                  <div className="metric-thresholds">
                    <div className="threshold-item threshold-good">
                      <span className="threshold-label">0–3.4s</span>
                      <span className="threshold-status">Green (fast)</span>
                    </div>
                    <div className="threshold-item threshold-moderate">
                      <span className="threshold-label">3.4–5.8s</span>
                      <span className="threshold-status">Orange (moderate)</span>
                    </div>
                    <div className="threshold-item threshold-slow">
                      <span className="threshold-label">Over 5.8s</span>
                      <span className="threshold-status">Red (slow)</span>
                    </div>
                  </div>
                  <a href="https://developer.chrome.com/docs/lighthouse/performance/speed-index" target="_blank" rel="noopener noreferrer" className="metric-link">
                    Learn more →
                  </a>
                </div>

                <div className="metric-card">
                  <h3>
                    <a href="https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time" target="_blank" rel="noopener noreferrer">
                      TBT
                    </a>
                  </h3>
                  <p className="metric-full-name">Total Blocking Time</p>
                  <p>TBT measures the total amount of time that a page is blocked from responding to user input.</p>
                  <div className="metric-thresholds">
                    <div className="threshold-item threshold-good">
                      <span className="threshold-label">0–200ms</span>
                      <span className="threshold-status">Green (fast)</span>
                    </div>
                    <div className="threshold-item threshold-moderate">
                      <span className="threshold-label">200–600ms</span>
                      <span className="threshold-status">Orange (moderate)</span>
                    </div>
                    <div className="threshold-item threshold-slow">
                      <span className="threshold-label">Over 600ms</span>
                      <span className="threshold-status">Red (slow)</span>
                    </div>
                  </div>
                  <a href="https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time" target="_blank" rel="noopener noreferrer" className="metric-link">
                    Learn more →
                  </a>
                </div>
              </div>

              <div className="metrics-resources workshop-hint">
                <h3>Additional Resources</h3>
                <ul>
                  <li>
                    <a href="https://web.dev/vitals/" target="_blank" rel="noopener noreferrer">
                      Core Web Vitals Overview
                    </a>
                  </li>
                  <li>
                    <a href="https://developer.chrome.com/docs/lighthouse/performance/" target="_blank" rel="noopener noreferrer">
                      Lighthouse Performance Metrics
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="content-block workshop-hint">
              <h3>What to Look For</h3>
              <ul>
                <li>Performance score (aim for 90+)</li>
                <li>Color codes: green (good), orange (needs improvement), red (poor)</li>
                <li>Opportunities section - strategic recommendations with impact estimates</li>
                <li>Diagnostics section - detailed technical inefficiencies</li>
              </ul>
            </div>

            <div className="demo-links">
              <h3>Try It Out</h3>
              <div className="link-buttons">
                <Link to="/lighthouse-simple" className="demo-link-button">
                  Lighthouse Simple Demo
                </Link>
                <Link to="/lighthouse-moderate" className="demo-link-button">
                  Lighthouse Moderate Demo
                </Link>
              </div>
            </div>

            <div className="exercise-block workshop-hint">
              <h3>Exercise: Lighthouse Audit</h3>
              <ol>
                <li>Run Lighthouse on a demo page</li>
                <li>Note your performance score and Core Web Vitals</li>
                <li>Identify top opportunity from Insights section</li>
                <li>Screenshot your results for comparison</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Chrome DevTools Performance */}
      <div id="part-2-analyzing" className="section">
        <div className="workshop-part-card">
          <div className="part-header">
            <h2 className="part-number">Part 2</h2>
            <h2 className="part-title">Analyzing Performance</h2>
          </div>
          <p className="part-subtitle">Chrome Developer Tools for deep-dive investigation</p>
          
          <div className="part-content">
            <div className="content-block">
              <h3>Two Approaches</h3>
              <div className="approaches-grid">
                <div className="approach-card">
                  <h4>Performance Insights</h4>
                  <p>Focused analysis on specific problems with automatic detection</p>
                  <p className="workshop-hint">Use when you know there's a problem but need to pinpoint it</p>
                </div>
                <div className="approach-card">
                  <h4>Performance Panel</h4>
                  <p>Fine-grained, scoped deep-dive into exact bottlenecks and root causes</p>
                  <p className="workshop-hint">Use when you need to understand exactly what's happening and why</p>
                </div>
              </div>
            </div>

            <div className="content-block">
              <h3>Performance Insights</h3>
              <p>Provides actionable analysis with live Core Web Vitals metrics.</p>
              <p className="workshop-hint">Focus on <strong>INP (Interaction to Next Paint)</strong> for real interaction performance.</p>
              <ul className="workshop-hint">
                <li><strong>Input delay</strong> - Time between user action and processing starts</li>
                <li><strong>Processing duration</strong> - Time spent executing the interaction</li>
                <li><strong>Presentation delay</strong> - Time to update the display</li>
              </ul>
            </div>

            <div className="content-block">
              <h3>Performance Panel</h3>
              <p>Records detailed timeline of page load and interactions with millisecond precision.</p>
              <div className="workshop-hint">
                <p><strong>Why use it:</strong></p>
                <ul>
                  <li>Find root causes with call stacks</li>
                  <li>See main-thread blocking (long tasks), layout/paint work</li>
                  <li>Correlate visual progress with JS/rendering</li>
                  <li>Quantify impact of changes</li>
                </ul>
                <p><strong>When to use it:</strong></p>
                <ul>
                  <li>Lighthouse/Insights show a problem but not the exact cause</li>
                  <li>Slow page load; need to identify LCP blockers</li>
                  <li>Janky interactions (clicks/typing/scrolling)</li>
                  <li>Layout thrashing or expensive paints</li>
                </ul>
              </div>
            </div>

            <div className="demo-links">
              <h3>Try It Out</h3>
              <div className="link-buttons">
                <Link to="/performance-simple" className="demo-link-button">
                  Performance Simple Demo
                </Link>
                <Link to="/performance-moderate" className="demo-link-button">
                  Performance Moderate Demo
                </Link>
              </div>
            </div>

            <div className="exercise-block workshop-hint">
              <h3>Exercise: Performance Panel Deep Dive</h3>
              <ol>
                <li>Switch to Performance Panel and record page load</li>
                <li>Identify any long tasks (red triangles)</li>
                <li>Note what's blocking your LCP element</li>
                <li>Click on a long task to see the call stack</li>
                <li>Find the function causing the bottleneck</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Part 3: React DevTools */}
      <div id="part-3-framework" className="section">
        <div className="workshop-part-card">
          <div className="part-header">
            <h2 className="part-number">Part 3</h2>
            <h2 className="part-title">Framework-Specific Analysis</h2>
          </div>
          <p className="part-subtitle">React DevTools for component-level performance analysis</p>
          
          <div className="part-content">
            <div className="content-block">
              <h3>React Developer Tools</h3>
              <p>A browser extension that provides debugging tools for React apps.</p>
              <p className="workshop-hint">Provides component-level analysis that Chrome DevTools or Lighthouse can't provide.</p>
              <ul className="workshop-hint">
                <li>Verify component's props and state</li>
                <li>Address performance issues</li>
                <li>Inspect context values</li>
              </ul>
            </div>

            <div className="content-block">
              <h3>Two Main Tabs</h3>
              <div className="approaches-grid">
                <div className="approach-card">
                  <h4>Components Tab</h4>
                  <p>Inspect and debug component hierarchy, props, state, and hooks</p>
                  <ul className="workshop-hint">
                    <li>Inspect React component tree</li>
                    <li>View and edit props and state in real-time</li>
                    <li>Debug hooks (useState, useEffect, useContext, etc.)</li>
                    <li>See component hierarchy and relationships</li>
                  </ul>
                </div>
                <div className="approach-card">
                  <h4>Profiler Tab</h4>
                  <p>Analyze component rendering performance and identify bottlenecks</p>
                  <ul className="workshop-hint">
                    <li>Which components rendered during interactions</li>
                    <li>How long each component took to render</li>
                    <li>Why a component rendered (props, state, parent)</li>
                    <li>Render frequency and patterns</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="content-block workshop-hint">
              <h3>Profiler Visualization</h3>
              <p>Renders are visualized as a flame graph: each component appears as a bar, and the bar's width shows how long that component's render took.</p>
              <p>Color coding: yellow = longer, blue = shorter; gray = not rendered</p>
            </div>

            <div className="demo-links">
              <h3>Try It Out</h3>
              <p className="workshop-hint">The Performance Moderate page is best for React Profiler analysis.</p>
              <div className="link-buttons">
                <Link to="/performance-moderate" className="demo-link-button">
                  Performance Moderate Demo
                </Link>
              </div>
            </div>

            <div className="exercise-block workshop-hint">
              <h3>Exercise: React Profiler Analysis</h3>
              <ol>
                <li>Record a component interaction (click, type, navigate)</li>
                <li>Analyze which components are re-rendering (gray → colored bars)</li>
                <li>Note why each component rendered (props changed, state changed, parent rendered)</li>
                <li>Identify components that rendered unnecessarily</li>
                <li>Check the "Why did this render?" information</li>
                <li>Find the origin of re-render in your code</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default WorkshopOverview

