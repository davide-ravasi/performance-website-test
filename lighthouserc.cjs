module.exports = {
  ci: {
    collect: {
      // URL(s) to test - adjust based on your dev server
      url: [
        "http://localhost:4173", // Home page
        "http://localhost:4173/lighthouse-simple", // Lighthouse simple demo
        "http://localhost:4173/lighthouse-moderate", // Lighthouse moderate demo
      ],
      numberOfRuns: 3, // Run 3 times and take median
      startServerCommand: "npm run preview", // Start your Vite preview server (runs from project folder)
      startServerReadyPattern: "Local:", // Wait for this pattern in logs
      startServerReadyTimeout: 30000, // 30 seconds timeout
    },
    assert: {
      preset: "lighthouse:no-pwa", // Base preset
      assertions: {
        // ===== INTERACTION TO NEXT PAINT (INP) =====
        // Note: INP is hard to measure in synthetic tests (requires user interaction)
        // Lighthouse doesn't directly measure INP in CI, but we can use TBT as a proxy

        // ===== TOTAL BLOCKING TIME (TBT) =====
        // This is your main interaction performance metric in CI
        "total-blocking-time": ["warn", { maxNumericValue: 200 }], // < 200ms

        // ===== BUNDLE SIZE & PERFORMANCE =====
        "bootup-time": ["warn", { maxNumericValue: 3000 }], // JavaScript execution time
        "mainthread-work-breakdown": ["warn", { maxNumericValue: 4000 }], // Main thread work

        // ===== RESOURCE SIZES =====
        "total-byte-weight": ["warn", { maxNumericValue: 2000000 }], // < 2MB total
        "dom-size": ["warn", { maxNumericValue: 1500 }], // < 1500 DOM nodes

        // ===== CORE WEB VITALS =====
        "largest-contentful-paint": ["warn", { maxNumericValue: 2500 }], // LCP < 2.5s
        "cumulative-layout-shift": ["warn", { maxNumericValue: 0.1 }], // CLS < 0.1
        "first-contentful-paint": ["warn", { maxNumericValue: 1800 }], // FCP < 1.8s

        // ===== BEST PRACTICES =====
        "uses-long-cache-ttl": "off", // Often fails in dev builds
        "unused-javascript": ["warn", { maxNumericValue: 200000 }], // < 200KB unused
        "modern-image-formats": "warn",
        "offscreen-images": "warn",

        // ===== DISABLE NON-PERFORMANCE CHECKS FOR DEMO =====
        // These are intentionally disabled for the workshop demo
        "color-contrast": "off", // Accessibility - not relevant for performance demo
        "csp-xss": "off", // Security - not relevant for performance demo
        "meta-description": "off", // SEO - not relevant for performance demo
        "robots-txt": "off", // SEO - not relevant for performance demo
        "prioritize-lcp-image": "off", // We want to show this as an issue in the demo
        "unsized-images": "off", // We want to show this as an issue in the demo
        "uses-rel-preconnect": "off", // We want to show this as an issue in the demo
        "max-potential-fid": "off", // Not directly actionable in CI

        // Relax some defaults that might be too strict
        "categories:performance": ["warn", { minScore: 0.5 }], // Lower threshold for demo (intentional issues)
        "categories:accessibility": "off", // Not relevant for performance workshop
        "categories:best-practices": "off", // Not relevant for performance workshop
        "categories:seo": "off", // Not relevant for performance workshop
      },
    },
    // Upload is optional - comment out to skip upload and view reports locally
    // upload: {
    //   target: "temporary-public-storage", // Free public storage for 7 days
    //   // For long-term storage, consider:
    //   // target: 'lhci',  // Self-hosted LHCI server
    //   // serverBaseUrl: 'https://your-lhci-server.com',
    //   // token: 'your-build-token',
    // },
  },
};

