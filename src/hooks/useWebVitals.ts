import { useEffect, useState } from 'react'

interface WebVitalsData {
  fcp: number | null
  lcp: number | null
  fid: number | null
  cls: number | null
  ttfb: number | null
}

interface WebVitalsMetrics {
  name: string
  value: number
  delta: number
  id: string
  navigationType: string
}

export function useWebVitals() {
  const [vitals, setVitals] = useState<WebVitalsData>({
    fcp: null,
    lcp: null,
    fid: null,
    cls: null,
    ttfb: null
  })

  useEffect(() => {
    // Check if PerformanceObserver is supported
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) {
      return
    }

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const metric = entry as PerformanceEntry & {
          name: string
          value: number
          delta: number
          id: string
          navigationType: string
        }

        // Update vitals based on metric name
        switch (metric.name) {
          case 'FCP':
            setVitals(prev => ({ ...prev, fcp: metric.value }))
            break
          case 'LCP':
            setVitals(prev => ({ ...prev, lcp: metric.value }))
            break
          case 'FID':
            setVitals(prev => ({ ...prev, fid: metric.value }))
            break
          case 'CLS':
            setVitals(prev => ({ ...prev, cls: metric.value }))
            break
          case 'TTFB':
            setVitals(prev => ({ ...prev, ttfb: metric.value }))
            break
        }

        // Send to analytics (Google Analytics 4)
        if (typeof gtag !== 'undefined') {
          gtag('event', metric.name, {
            event_category: 'Web Vitals',
            event_label: metric.id,
            value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
            non_interaction: true,
          })
        }

        // Log for development
        if (process.env.NODE_ENV === 'development') {
          console.log(`Web Vital - ${metric.name}:`, metric.value)
        }
      }
    })

    // Observe all web vitals
    try {
      observer.observe({ entryTypes: ['paint', 'largest-contentful-paint', 'first-input', 'layout-shift', 'navigation'] })
    } catch (error) {
      console.warn('PerformanceObserver not supported:', error)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  // Calculate overall performance score
  const getPerformanceScore = (): number => {
    const scores = []
    
    if (vitals.fcp !== null) {
      // FCP: Good < 1.8s, Needs Improvement < 3.0s
      if (vitals.fcp < 1800) scores.push(100)
      else if (vitals.fcp < 3000) scores.push(50)
      else scores.push(0)
    }
    
    if (vitals.lcp !== null) {
      // LCP: Good < 2.5s, Needs Improvement < 4.0s
      if (vitals.lcp < 2500) scores.push(100)
      else if (vitals.lcp < 4000) scores.push(50)
      else scores.push(0)
    }
    
    if (vitals.fid !== null) {
      // FID: Good < 100ms, Needs Improvement < 300ms
      if (vitals.fid < 100) scores.push(100)
      else if (vitals.fid < 300) scores.push(50)
      else scores.push(0)
    }
    
    if (vitals.cls !== null) {
      // CLS: Good < 0.1, Needs Improvement < 0.25
      if (vitals.cls < 0.1) scores.push(100)
      else if (vitals.cls < 0.25) scores.push(50)
      else scores.push(0)
    }
    
    if (vitals.ttfb !== null) {
      // TTFB: Good < 800ms, Needs Improvement < 1800ms
      if (vitals.ttfb < 800) scores.push(100)
      else if (vitals.ttfb < 1800) scores.push(50)
      else scores.push(0)
    }
    
    return scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
  }

  return {
    vitals,
    performanceScore: getPerformanceScore(),
    isLoaded: Object.values(vitals).some(value => value !== null)
  }
}
