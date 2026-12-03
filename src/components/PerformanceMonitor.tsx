'use client'

import { useEffect, useState } from 'react'
import { useWebVitals } from '@/hooks/useWebVitals'

interface PerformanceMetrics {
  bundleSize: number
  loadTime: number
  renderTime: number
  memoryUsage: number
}

export default function PerformanceMonitor() {
  const { vitals, performanceScore, isLoaded } = useWebVitals()
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Measure bundle size (approximate)
    const measureBundleSize = () => {
      const scripts = Array.from(document.querySelectorAll('script[src]'))
      let totalSize = 0
      
      scripts.forEach(script => {
        const src = script.getAttribute('src')
        if (src && !src.includes('chrome-extension')) {
          // Estimate size based on URL patterns
          if (src.includes('_next/static')) {
            totalSize += 50000 // Approximate Next.js bundle size
          }
        }
      })
      
      return totalSize
    }

    // Measure load time
    const measureLoadTime = () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      return navigation ? navigation.loadEventEnd - navigation.fetchStart : 0
    }

    // Measure render time
    const measureRenderTime = () => {
      const paintEntries = performance.getEntriesByType('paint')
      const fcp = paintEntries.find(entry => entry.name === 'first-contentful-paint')
      return fcp ? fcp.startTime : 0
    }

    // Measure memory usage
    const measureMemoryUsage = () => {
      if ('memory' in performance) {
        const memory = (performance as any).memory
        return memory.usedJSHeapSize
      }
      return 0
    }

    // Update metrics
    const updateMetrics = () => {
      setMetrics({
        bundleSize: measureBundleSize(),
        loadTime: measureLoadTime(),
        renderTime: measureRenderTime(),
        memoryUsage: measureMemoryUsage(),
      })
    }

    // Initial measurement
    updateMetrics()

    // Update on performance changes
    const observer = new PerformanceObserver((list) => {
      updateMetrics()
    })

    observer.observe({ entryTypes: ['navigation', 'paint', 'measure'] })

    return () => observer.disconnect()
  }, [])

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-sm z-50">
      <h3 className="font-semibold text-sm mb-2">Performance Monitor</h3>
      
      {/* Web Vitals */}
      <div className="mb-3">
        <div className="text-xs text-gray-600 mb-1">Core Web Vitals</div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>LCP: {vitals.lcp ? `${Math.round(vitals.lcp)}ms` : 'N/A'}</div>
          <div>FID: {vitals.fid ? `${Math.round(vitals.fid)}ms` : 'N/A'}</div>
          <div>CLS: {vitals.cls ? vitals.cls.toFixed(3) : 'N/A'}</div>
          <div>FCP: {vitals.fcp ? `${Math.round(vitals.fcp)}ms` : 'N/A'}</div>
        </div>
        <div className="mt-1">
          <span className="text-xs">Score: </span>
          <span className={`text-xs font-semibold ${
            performanceScore >= 90 ? 'text-green-600' :
            performanceScore >= 70 ? 'text-yellow-600' : 'text-red-600'
          }`}>
            {performanceScore}/100
          </span>
        </div>
      </div>

      {/* Performance Metrics */}
      {metrics && (
        <div className="mb-3">
          <div className="text-xs text-gray-600 mb-1">Performance Metrics</div>
          <div className="text-xs space-y-1">
            <div>Load Time: {Math.round(metrics.loadTime)}ms</div>
            <div>Render Time: {Math.round(metrics.renderTime)}ms</div>
            <div>Memory: {Math.round(metrics.memoryUsage / 1024 / 1024)}MB</div>
            <div>Bundle Size: ~{Math.round(metrics.bundleSize / 1024)}KB</div>
          </div>
        </div>
      )}

      {/* Optimization Status */}
      <div className="text-xs">
        <div className="text-gray-600 mb-1">Optimizations</div>
        <div className="space-y-1">
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            <span>Font Preloading</span>
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            <span>Image Optimization</span>
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            <span>Bundle Splitting</span>
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            <span>DNS Prefetch</span>
          </div>
        </div>
      </div>
    </div>
  )
}
