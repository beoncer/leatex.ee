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
  const [notes, setNotes] = useState('')

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const mockAnalytics: SEOAnalytics = {
          performanceScore,
          webVitals: vitals,
          schemaValidation: {
            organization: true,
            product: true,
            article: true,
            breadcrumb: false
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
      <div className="container-custom py-8">
        <div className="animate-pulse">
          <div className="mb-6 h-8 w-1/4 rounded bg-canvas" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 rounded-2xl bg-canvas" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!analytics) {
    return (
      <div className="container-custom py-8">
        <div className="text-center text-muted">Unable to load analytics data</div>
      </div>
    )
  }

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600'
    if (score >= 70) return 'text-amber-600'
    return 'text-red-600'
  }

  const getPerformanceLabel = (score: number) => {
    if (score >= 90) return 'Excellent'
    if (score >= 70) return 'Good'
    if (score >= 50) return 'Needs Improvement'
    return 'Poor'
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">
        <header className="mb-8 max-w-3xl md:mb-10">
          <p className="section-eyebrow">Admin</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            SEO Analytics Dashboard
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            Performance overview, schema checks and sitemap coverage.
          </p>
        </header>

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 md:gap-5">
          <div className="rounded-2xl border border-line bg-canvas p-5">
            <h3 className="text-sm font-semibold text-ink-soft">Performance Score</h3>
            <div className={`mt-2 text-3xl font-semibold ${getPerformanceColor(analytics.performanceScore)}`}>
              {analytics.performanceScore}
            </div>
            <p className="mt-1 text-sm text-muted">{getPerformanceLabel(analytics.performanceScore)}</p>
          </div>

          <div className="rounded-2xl border border-line bg-canvas p-5">
            <h3 className="text-sm font-semibold text-ink-soft">Core Web Vitals</h3>
            <div className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-muted">LCP</span>
                <span className={analytics.webVitals.lcp && analytics.webVitals.lcp < 2500 ? 'text-emerald-600' : 'text-red-600'}>
                  {analytics.webVitals.lcp ? `${(analytics.webVitals.lcp / 1000).toFixed(1)}s` : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">FID</span>
                <span className={analytics.webVitals.fid && analytics.webVitals.fid < 100 ? 'text-emerald-600' : 'text-red-600'}>
                  {analytics.webVitals.fid ? `${analytics.webVitals.fid}ms` : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">CLS</span>
                <span className={analytics.webVitals.cls && analytics.webVitals.cls < 0.1 ? 'text-emerald-600' : 'text-red-600'}>
                  {analytics.webVitals.cls ? analytics.webVitals.cls.toFixed(3) : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-canvas p-5">
            <h3 className="text-sm font-semibold text-ink-soft">Schema Validation</h3>
            <div className="mt-3 space-y-1.5 text-sm">
              {Object.entries(analytics.schemaValidation).map(([key, isValid]) => (
                <div key={key} className="flex justify-between gap-3">
                  <span className="capitalize text-muted">{key}</span>
                  <span className={isValid ? 'text-emerald-600' : 'text-red-600'}>
                    {isValid ? '✓' : '✗'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-canvas p-5">
            <h3 className="text-sm font-semibold text-ink-soft">Sitemap Status</h3>
            <div className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-muted">Total URLs</span>
                <span className="font-semibold text-ink">{analytics.sitemapStatus.totalUrls}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">Indexed</span>
                <span className="font-semibold text-ink">{analytics.sitemapStatus.indexedUrls}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted">Coverage</span>
                <span className="font-semibold text-ink">
                  {Math.round((analytics.sitemapStatus.indexedUrls / analytics.sitemapStatus.totalUrls) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 md:gap-5">
          <div className="rounded-2xl border border-line bg-white p-5 md:p-6">
            <h3 className="text-base font-semibold text-ink">Web Vitals Details</h3>
            <div className="mt-4 space-y-3 text-sm">
              {[
                ['First Contentful Paint (FCP)', analytics.webVitals.fcp ? `${(analytics.webVitals.fcp / 1000).toFixed(1)}s` : 'N/A'],
                ['Largest Contentful Paint (LCP)', analytics.webVitals.lcp ? `${(analytics.webVitals.lcp / 1000).toFixed(1)}s` : 'N/A'],
                ['First Input Delay (FID)', analytics.webVitals.fid ? `${analytics.webVitals.fid}ms` : 'N/A'],
                ['Cumulative Layout Shift (CLS)', analytics.webVitals.cls ? analytics.webVitals.cls.toFixed(3) : 'N/A'],
                ['Time to First Byte (TTFB)', analytics.webVitals.ttfb ? `${analytics.webVitals.ttfb}ms` : 'N/A'],
              ].map(([label, value]) => (
                <div key={label as string} className="flex items-center justify-between gap-3 border-b border-line pb-2 last:border-0 last:pb-0">
                  <span className="text-ink-soft">{label}</span>
                  <span className="font-mono text-ink">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5 md:p-6">
            <h3 className="text-base font-semibold text-ink">SEO Recommendations</h3>
            <div className="mt-4 space-y-3">
              {analytics.performanceScore < 90 && (
                <div className="rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink-soft">
                  <strong className="text-ink">Performance:</strong> Consider optimizing images and reducing JavaScript bundle size.
                </div>
              )}
              {!analytics.schemaValidation.breadcrumb && (
                <div className="rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink-soft">
                  <strong className="text-ink">Schema:</strong> Implement breadcrumb schema for better navigation.
                </div>
              )}
              {analytics.sitemapStatus.indexedUrls < analytics.sitemapStatus.totalUrls && (
                <div className="rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink-soft">
                  <strong className="text-ink">Indexing:</strong> Some URLs are not yet indexed. Check for crawl errors.
                </div>
              )}
            </div>

            <div className="mt-6">
              <label htmlFor="seo-notes" className="field-label">Notes</label>
              <textarea
                id="seo-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Internal SEO notes..."
                rows={4}
                className="field-input min-h-[6rem] resize-y"
              />
              <button type="button" className="btn-primary mt-3">
                Save notes
              </button>
            </div>
          </div>
        </div>

        {!isLoaded && (
          <p className="mt-6 text-sm text-muted">Waiting for live Web Vitals…</p>
        )}
      </div>
    </div>
  )
}
