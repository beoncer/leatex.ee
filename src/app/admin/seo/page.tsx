'use client'

import { useState, useEffect } from 'react'
import { useWebVitals } from '@/hooks/useWebVitals'

interface SEOAnalytics {
  performanceScore: number
  webVitals: {
    fcp: number | null
    lcp: number | null
    fid: number | null
    cls: number | null
    ttfb: number | null
  }
  schemaValidation: {
    organization: boolean
    product: boolean
    article: boolean
    breadcrumb: boolean
  }
  sitemapStatus: {
    lastGenerated: string
    totalUrls: number
    indexedUrls: number
  }
}

export default function SEOAnalyticsDashboard() {
  const { vitals, performanceScore, isLoaded } = useWebVitals()
  const [analytics, setAnalytics] = useState<SEOAnalytics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching analytics data
    const fetchAnalytics = async () => {
      try {
        // In a real implementation, this would fetch from your analytics API
        const mockAnalytics: SEOAnalytics = {
          performanceScore,
          webVitals: vitals,
          schemaValidation: {
            organization: true,
            product: true,
            article: true,
            breadcrumb: false // Not implemented yet
          },
          sitemapStatus: {
            lastGenerated: new Date().toISOString(),
            totalUrls: 156,
            indexedUrls: 142
          }
        }
        
        setAnalytics(mockAnalytics)
      } catch (error) {
        console.error('Error fetching analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [performanceScore, vitals])

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="p-6">
        <div className="text-center text-gray-500">
          Unable to load analytics data
        </div>
      </div>
    )
  }

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getPerformanceLabel = (score: number) => {
    if (score >= 90) return 'Excellent'
    if (score >= 70) return 'Good'
    if (score >= 50) return 'Needs Improvement'
    return 'Poor'
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">SEO Analytics Dashboard</h1>
      
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Performance Score</h3>
          <div className={`text-3xl font-bold ${getPerformanceColor(analytics.performanceScore)}`}>
            {analytics.performanceScore}
          </div>
          <p className="text-sm text-gray-500">{getPerformanceLabel(analytics.performanceScore)}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Core Web Vitals</h3>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-sm">LCP:</span>
              <span className={`text-sm ${analytics.webVitals.lcp && analytics.webVitals.lcp < 2500 ? 'text-green-600' : 'text-red-600'}`}>
                {analytics.webVitals.lcp ? `${(analytics.webVitals.lcp / 1000).toFixed(1)}s` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">FID:</span>
              <span className={`text-sm ${analytics.webVitals.fid && analytics.webVitals.fid < 100 ? 'text-green-600' : 'text-red-600'}`}>
                {analytics.webVitals.fid ? `${analytics.webVitals.fid}ms` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">CLS:</span>
              <span className={`text-sm ${analytics.webVitals.cls && analytics.webVitals.cls < 0.1 ? 'text-green-600' : 'text-red-600'}`}>
                {analytics.webVitals.cls ? analytics.webVitals.cls.toFixed(3) : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Schema Validation</h3>
          <div className="space-y-1">
            {Object.entries(analytics.schemaValidation).map(([key, isValid]) => (
              <div key={key} className="flex justify-between">
                <span className="text-sm capitalize">{key}:</span>
                <span className={`text-sm ${isValid ? 'text-green-600' : 'text-red-600'}`}>
                  {isValid ? '✓' : '✗'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Sitemap Status</h3>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-sm">Total URLs:</span>
              <span className="text-sm font-semibold">{analytics.sitemapStatus.totalUrls}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Indexed:</span>
              <span className="text-sm font-semibold">{analytics.sitemapStatus.indexedUrls}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Coverage:</span>
              <span className="text-sm font-semibold">
                {Math.round((analytics.sitemapStatus.indexedUrls / analytics.sitemapStatus.totalUrls) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Web Vitals Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">First Contentful Paint (FCP)</span>
              <span className="text-sm font-mono">
                {analytics.webVitals.fcp ? `${(analytics.webVitals.fcp / 1000).toFixed(1)}s` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Largest Contentful Paint (LCP)</span>
              <span className="text-sm font-mono">
                {analytics.webVitals.lcp ? `${(analytics.webVitals.lcp / 1000).toFixed(1)}s` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">First Input Delay (FID)</span>
              <span className="text-sm font-mono">
                {analytics.webVitals.fid ? `${analytics.webVitals.fid}ms` : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Cumulative Layout Shift (CLS)</span>
              <span className="text-sm font-mono">
                {analytics.webVitals.cls ? analytics.webVitals.cls.toFixed(3) : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Time to First Byte (TTFB)</span>
              <span className="text-sm font-mono">
                {analytics.webVitals.ttfb ? `${analytics.webVitals.ttfb}ms` : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">SEO Recommendations</h3>
          <div className="space-y-3">
            {analytics.performanceScore < 90 && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm text-yellow-800">
                  <strong>Performance:</strong> Consider optimizing images and reducing JavaScript bundle size.
                </p>
              </div>
            )}
            {!analytics.schemaValidation.breadcrumb && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                <p className="text-sm text-blue-800">
                  <strong>Schema:</strong> Implement breadcrumb schema for better navigation.
                </p>
              </div>
            )}
            {analytics.sitemapStatus.indexedUrls < analytics.sitemapStatus.totalUrls && (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                <p className="text-sm text-orange-800">
                  <strong>Indexing:</strong> Some URLs are not yet indexed. Check for crawl errors.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
