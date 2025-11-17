# Performance Workshop Demo Application

A React + Vite demo application designed for performance analysis workshops. This app contains intentional performance issues for learning and analysis using Lighthouse, Chrome DevTools Performance Panel, and React DevTools.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
cd project
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

The preview server will run at `http://localhost:4173` (used by Lighthouse CI)

## 📄 Demo Pages

### Lighthouse Demo Pages

#### Lighthouse Simple (`/lighthouse-simple`)
A basic page with common performance issues perfect for your first Lighthouse audit.

**Issues to find:**
- Slow LCP (large unoptimized hero image)
- High TBT (heavy synchronous JavaScript on load)
- CLS issues (images without dimensions)
- Large bundle size (entire lodash library imported)
- Render-blocking resources

#### Lighthouse Moderate (`/lighthouse-moderate`)
A more complex page with multiple performance bottlenecks.

**Issues to find:**
- Multiple large images in gallery
- Heavy third-party scripts (lodash, moment.js)
- Render-blocking CSS
- Complex layout with layout shifts
- Large JavaScript bundle with unused code

### Performance Panel Demo Pages

#### Performance Simple (`/performance-simple`)
Simple interactions designed to demonstrate Performance Panel analysis.

**Issues to find:**
- Long tasks (expensive click handlers)
- High INP (unoptimized search input)
- Synchronous heavy computation

#### Performance Moderate (`/performance-moderate`)
Complex interactions with multiple performance bottlenecks.

**Issues to find:**
- Unnecessary React re-renders
- Expensive component rendering
- Large list without virtualization
- Layout thrashing
- Heavy animations causing jank
- Expensive form validation

## 🔍 How to Use

### Lighthouse Analysis

1. Open Chrome DevTools (F12)
2. Go to the **Lighthouse** tab
3. Select **Performance** category
4. Click **Analyze page load**
5. Review metrics and opportunities

**Key metrics to check:**
- LCP (Largest Contentful Paint) - should be < 2.5s
- TBT (Total Blocking Time) - should be < 200ms
- CLS (Cumulative Layout Shift) - should be < 0.1
- Bundle size - check in Diagnostics

### Performance Panel Analysis

1. Open Chrome DevTools (F12)
2. Go to the **Performance** tab
3. Click the **record** button (circle icon)
4. Interact with the page
5. Stop recording
6. Analyze the timeline

**What to look for:**
- Red triangles (long tasks > 50ms)
- Main thread blocking (red bars)
- Call stacks (click on long tasks)
- Event handlers causing delays
- JavaScript execution time

### React Profiler Analysis

1. Install [React DevTools](https://react.dev/learn/react-developer-tools) extension
2. Open Chrome DevTools (F12)
3. Go to the **Profiler** tab
4. Start recording
5. Interact with the page
6. Stop recording
7. Analyze component renders

**What to look for:**
- Which components re-rendered
- Why they re-rendered (props, state, parent)
- Render time for each component
- Unnecessary re-renders

### CSS Coverage Analysis

1. Open Chrome DevTools (F12)
2. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows)
3. Type "Show Coverage" and select it
4. Click the record button
5. Reload the page
6. Review unused CSS in the coverage report

**Unused CSS locations:**
- `src/styles/unused.css` - Entire file is unused
- `src/App.css` - Contains unused classes (unused-class-1, unused-class-2, etc.)

## 🧪 Lighthouse CI Setup

### Install Lighthouse CI

```bash
npm install -g @lhci/cli
```

### Run Locally

```bash
# Build the app
npm run build

# Run Lighthouse CI
lhci autorun
```

The configuration is in the root `lighthouserc.js` file. Update the URLs to match your demo pages:

```javascript
url: [
  "http://localhost:4173/lighthouse-simple",
  "http://localhost:4173/lighthouse-moderate",
]
```

### View Results

Open `.lighthouseci/index.html` in your browser to see the full report.

## 📊 Expected Performance Issues

### Lighthouse Issues

| Issue | Location | Impact |
|-------|----------|--------|
| Slow LCP | Large hero images | LCP > 2.5s |
| High TBT | HeavyComponent, synchronous JS | TBT > 200ms |
| CLS | Images without dimensions | CLS > 0.1 |
| Large Bundle | lodash, moment.js imports | Bundle > 2MB |
| Render-blocking | Synchronous CSS/JS | Delayed FCP |

### Performance Panel Issues

| Issue | Location | Impact |
|-------|----------|--------|
| Long Tasks | Expensive click handlers | Tasks > 50ms |
| High INP | Unoptimized search/forms | INP > 200ms |
| Layout Thrashing | Reading/writing layout properties | Multiple reflows |
| Jank | Heavy animations | FPS < 60 |
| Unnecessary Re-renders | Components without memoization | Extra render cycles |

## 🛠️ Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Lodash** - Large library for bundle size demo
- **Moment.js** - Large library for bundle size demo

## 📚 Learning Resources

- [Lighthouse Documentation](https://developer.chrome.com/docs/lighthouse/overview)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)
- [React DevTools Profiler](https://react.dev/learn/react-developer-tools)
- [Web Vitals](https://web.dev/vitals/)
- [Performance Best Practices](https://web.dev/learn-performance/)

## 🎯 Workshop Exercises

### Exercise 1: Lighthouse Audit
1. Run Lighthouse on `/lighthouse-simple`
2. Note your performance score and Core Web Vitals
3. Identify top 3 opportunities from Insights section
4. Screenshot your results

### Exercise 2: Performance Panel Analysis
1. Record a session on `/performance-simple`
2. Click the expensive button
3. Type in the search input
4. Identify long tasks and their call stacks
5. Find the functions causing bottlenecks

### Exercise 3: React Profiler
1. Record a session on `/performance-moderate`
2. Interact with the counter and form
3. Identify which components re-rendered
4. Find unnecessary re-renders
5. Check "Why did this render?" information

### Exercise 4: CSS Coverage
1. Open Coverage tab
2. Reload the page
3. Identify unused CSS
4. Calculate coverage percentage
5. Find unused styles in `unused.css` and `App.css`

## 📝 Notes

- This app is intentionally built with performance issues for educational purposes
- Do not use this code as a reference for production applications
- All performance issues are intentional and documented
- Use this app to practice performance analysis and optimization techniques

## 🤝 Contributing

This is a workshop demo application. If you find issues or have suggestions for improvements, please feel free to contribute!

---

**Happy Performance Analysis! 🚀**

