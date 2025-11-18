# Performance Workshop Demo Application

A React + Vite demo application designed for performance analysis workshops. This app contains intentional performance issues for learning and analysis using Lighthouse, Chrome DevTools Performance Panel, and React DevTools.

## 🚀 Quick Start

### Clone the Repository

```bash
git clone https://github.com/davide-ravasi/performance-website-test.git
cd performance-website-test
```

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

The preview server will run at `http://localhost:4173`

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

## 🧪 Lighthouse CI Setup

### Install Lighthouse CI

**Option 1: Install as dev dependency (Recommended)**
```bash
# From the project directory
npm install
```

**Option 2: Use npx (No installation needed)**
```bash
# Just use npx - no installation required
npx @lhci/cli autorun
```

### Run Locally

```bash
# From the project directory

# 1. Build the app first
npm run build

# 2. Run Lighthouse CI (choose one method):

# Method 1: Using npm script (if installed as dev dependency)
npm run lighthouse:ci

# Method 2: Using npx (no installation needed)
npx @lhci/cli autorun

# Method 3: If installed globally
lhci autorun
```

The configuration is in `lighthouserc.cjs` in the project root. Update the URLs to match your demo pages:

```javascript
url: [
  "http://localhost:4173", // Home page
  "http://localhost:4173/lighthouse-simple",
  "http://localhost:4173/lighthouse-moderate",
]
```

### View Results

**Local Reports:**
After running Lighthouse CI, reports are saved in `.lighthouseci/` directory:
- HTML reports: `.lighthouseci/lhr-*.html` (one for each run)
- JSON reports: `.lighthouseci/lhr-*.json` (raw data)
- Links file: `.lighthouseci/links.json` (contains links to all reports)

To view the reports:
```bash
# From the root directory
# Open the most recent report (PowerShell)
Start-Process .lighthouseci\*.html | Select-Object -First 1

# Or manually open any .html file in the .lighthouseci folder
```

**Online Reports (Optional):**
If you enable upload in `lighthouserc.js`, reports will be uploaded to temporary public storage and URLs will be displayed in the console.

## 📝 Notes

- This app is intentionally built with performance issues for educational purposes
- Do not use this code as a reference for production applications
- All performance issues are intentional and documented
- Use this app to practice performance analysis and optimization techniques

## 🤝 Contributing

This is a workshop demo application. If you find issues or have suggestions for improvements, please feel free to contribute!

