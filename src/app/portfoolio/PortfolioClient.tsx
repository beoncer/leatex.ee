'use client'

import { useState, useEffect } from 'react'
import { SITE_URL, absolutePageUrl } from '@/lib/site'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import WorkingBreadcrumb from '@/components/ui/WorkingBreadcrumb'
import PageShell, { PageHero } from '@/components/ui/PageShell'
import SmartImage from '@/components/ui/SmartImage'
import {
  cmsValue,
  getFiUi,
  hrefPath,
  isLocalizedMarket,
  localizeContentRows,
  localizePortfolioCategory,
  localizePortfolioItems,
  marketPick,
} from '@/lib/market'

interface PortfolioItem {
  id: string
  title: string
  category: string
  image_url: string
  description?: string
  tags?: string
  created_at: string
}

interface PageContent {
  header: string
  headerHighlight: string
  description: string
  achievementsTitle: string
  achievementsDescription: string
  achievements: Array<{value: string, label: string}>
  ctaTitle: string
  ctaSubtitle: string
  ctaButton: string
}

type PortfolioClientProps = {
  initialItems?: PortfolioItem[]
  initialPageContent?: PageContent
}

export default function PortfolioClient({
  initialItems = [],
  initialPageContent,
}: PortfolioClientProps) {
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [filteredItems, setFilteredItems] = useState<PortfolioItem[]>(initialItems)
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null)
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(initialItems)
  const [pageContent, setPageContent] = useState<PageContent | null>(initialPageContent || null)
  const [loading, setLoading] = useState(!initialPageContent)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedImage) {
        setSelectedImage(null)
      }
    }

    if (selectedImage) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage])

  useEffect(() => {
    if (initialPageContent) {
      setLoading(false)
      return
    }

    async function fetchPortfolioData() {
      try {
        const { data: portfolioData, error: portfolioError } = await supabase
          .from('portfolio')
          .select('*')
          .eq('visible', true)
          .order('order', { ascending: true })

        if (portfolioError) throw portfolioError
        if (portfolioData) setPortfolioItems(localizePortfolioItems(portfolioData) as PortfolioItem[])

        const { data: contentData, error: contentError } = await supabase
          .from('website_content')
          .select('*')
          .eq('page', 'portfolio')

        if (contentError) throw contentError

        if (contentData) {
          const localized = isLocalizedMarket()
          const ui = localized ? getFiUi() : null
          const rows = localizeContentRows(
            contentData.map((row: { key: string; value?: string; link?: string; page?: string }) => ({
              ...row,
              page: row.page || 'portfolio',
            }))
          )
          const contentObj: Record<string, string> = {}
          rows.forEach((row) => {
            contentObj[row.key] = row.value || row.link || ''
          })

          const pick = (key: string, marketFallback: string) =>
            (localized ? cmsValue('portfolio', key, '') : contentObj[key]) || marketFallback

          const achievements = []
          for (let i = 1; i <= 6; i++) {
            const value = pick(`portfolio_achievement_${i}_value`, '')
            const label = pick(`portfolio_achievement_${i}_label`, '')
            if (value || label) achievements.push({ value, label })
          }

          setPageContent({
            header: pick(
              'portfolio_header',
              ui?.portfolioPage.headerFallback ||
                marketPick('Meie portfoolio', 'Portfolio', 'Portfolio', 'Portfolio', 'Portfolio', 'Portfolio', 'Portfolio', 'Portfolio')
            ),
            headerHighlight: pick(
              'portfolio_header_highlight',
              marketPick('portfoolio', 'portfolio', 'portfolio', 'portfolio', 'Portfolio', 'portfolio', 'Portfolio', 'portfolio')
            ),
            description: pick(
              'portfolio_description',
              marketPick(
                'Vaadake meie tehtud töid ja projekte',
                'Tutustu valmistamiimme töihin ja projekteihin',
                'Se våra utförda arbeten och projekt',
                'Se vores udførte arbejder og projekter',
                'Sehen Sie unsere ausgeführten Arbeiten und Projekte',
                'Découvrez nos réalisations et projets',
                'Sehen Sie unsere ausgeführten Arbeiten und Projekte',
                'Bekijk onze uitgevoerde werken en projecten'
              )
            ),
            achievementsTitle: pick(
              'portfolio_achievements_title',
              marketPick(
                'Meie saavutused',
                'Saavutuksemme',
                'Våra resultat',
                'Vores resultater',
                'Unsere Ergebnisse',
                'Nos résultats',
                'Unsere Ergebnisse',
                'Onze resultaten'
              )
            ),
            achievementsDescription: pick(
              'portfolio_achievements_description',
              marketPick(
                'Numbrid, mis räägivad meie edukusest',
                'Numerot, jotka kertovat menestyksestämme',
                'Siffror som visar vår framgång',
                'Tal der viser vores succes',
                'Zahlen, die von unserem Erfolg sprechen',
                'Des chiffres qui parlent de notre réussite',
                'Zahlen, die von unserem Erfolg sprechen',
                'Cijfers die ons succes laten zien'
              )
            ),
            achievements,
            ctaTitle: pick(
              'portfolio_cta_title',
              marketPick(
                'Kas soovid oma projekti näha siin?',
                'Haluatko nähdä projektisi täällä?',
                'Vill du se ditt projekt här?',
                'Vil du se dit projekt her?',
                'Möchten Sie Ihr Projekt hier sehen?',
                'Envie de voir votre projet ici ?',
                'Möchten Sie Ihr Projekt hier sehen?',
                'Wilt u hier uw project zien?'
              )
            ),
            ctaSubtitle: pick(
              'portfolio_cta_text',
              marketPick(
                'Võta meiega ühendust ja räägime sinu projektist',
                'Ota meihin yhteyttä, niin keskustellaan projektistasi',
                'Kontakta oss så pratar vi om ditt projekt',
                'Kontakt os, så taler vi om dit projekt',
                'Kontaktieren Sie uns und sprechen wir über Ihr Projekt',
                'Contactez-nous et parlons de votre projet',
                'Kontaktieren Sie uns und sprechen wir über Ihr Projekt',
                'Neem contact met ons op en bespreek uw project'
              )
            ),
            ctaButton: pick(
              'portfolio_cta_button',
              marketPick(
                'Alusta projektiga',
                'Aloita projekti',
                'Starta projektet',
                'Start projektet',
                'Projekt starten',
                'Démarrer le projet',
                'Projekt starten',
                'Project starten'
              )
            ),
          })
        }
      } catch (error) {
        console.error('Error fetching portfolio data:', error)
        setError(
          isLocalizedMarket()
            ? getFiUi().portfolioPage.loadError
            : 'Portfoolio andmeid ei õnnestunud laadida. Palun proovige hiljem uuesti.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchPortfolioData()
  }, [initialPageContent])

  useEffect(() => {
    if (categoryFilter === "all") {
      setFilteredItems(portfolioItems)
    } else {
      const filtered = portfolioItems.filter(item => item.category === categoryFilter)
      setFilteredItems(filtered)
    }
  }, [categoryFilter, portfolioItems])

  const handleCategoryFilter = (category: string) => {
    setCategoryFilter(category)
  }

  const titleNode =
    pageContent?.headerHighlight && pageContent?.header.includes(pageContent.headerHighlight) ? (
      <>
        {pageContent.header.split(pageContent.headerHighlight)[0]}
        <span className="text-accent">{pageContent.headerHighlight}</span>
        {pageContent.header.split(pageContent.headerHighlight)[1]}
      </>
    ) : (
      pageContent?.header || (isLocalizedMarket() ? getFiUi().portfolioPage.headerFallback : 'Portfoolio')
    )

  if (loading) {
    return (
      <PageShell>
        <div className="animate-pulse">
          <div className="mb-6 h-8 w-1/3 rounded bg-canvas" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 rounded-2xl bg-canvas" />
            ))}
          </div>
        </div>
      </PageShell>
    )
  }

  if (error) {
    return (
      <PageShell>
        <div className="py-16 text-center">
          <h2 className="text-2xl font-semibold text-ink">
            {isLocalizedMarket() ? getFiUi().portfolioPage.error : 'Viga'}
          </h2>
          <p className="mt-3 text-sm text-red-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary mt-6"
          >
            {isLocalizedMarket() ? getFiUi().portfolioPage.tryAgain : 'Proovi uuesti'}
          </button>
        </div>
      </PageShell>
    )
  }

  const categories = [...new Set(portfolioItems.map(item => item.category).filter(Boolean))]

  return (
    <PageShell>
      <WorkingBreadcrumb
        items={[
          { name: isLocalizedMarket() ? getFiUi().common.breadcrumbHome : 'Avaleht', url: SITE_URL },
          { name: isLocalizedMarket() ? getFiUi().portfolioPage.breadcrumb : 'Portfoolio', url: absolutePageUrl('/portfoolio') },
        ]}
      />

      <PageHero
        eyebrow={isLocalizedMarket() ? getFiUi().portfolioPage.eyebrow : 'Tööd'}
        title={titleNode}
        description={
          pageContent?.description ||
          (isLocalizedMarket()
            ? marketPick(
                '',
                'Tutustu valmistamiimme töihin ja projekteihin',
                'Se våra utförda arbeten och projekt',
                'Se vores udførte arbejder og projekter',
                'Sehen Sie unsere ausgeführten Arbeiten und Projekte',
                'Découvrez nos réalisations et projets',
                'Sehen Sie unsere ausgeführten Arbeiten und Projekte',
                'Bekijk onze uitgevoerde werken en projecten'
              )
            : 'Vaadake meie tehtud töid ja projekte')
        }
      />

      <div className="mb-8 flex flex-wrap gap-2 md:mb-10">
        <button
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            categoryFilter === 'all'
              ? 'border-accent bg-accent text-white'
              : 'border-line bg-white text-ink hover:border-accent hover:text-accent'
          }`}
          onClick={() => handleCategoryFilter('all')}
        >
          {isLocalizedMarket() ? getFiUi().portfolioPage.all : 'Kõik'}
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              categoryFilter === category
                ? 'border-accent bg-accent text-white'
                : 'border-line bg-white text-ink hover:border-accent hover:text-accent'
            }`}
            onClick={() => handleCategoryFilter(category)}
          >
            {localizePortfolioCategory(category)}
          </button>
        ))}
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="card-lift overflow-hidden rounded-2xl border border-line bg-white"
            >
              <button
                type="button"
                className="relative block w-full cursor-pointer text-left"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative aspect-[4/3] bg-canvas">
                  <SmartImage
                    src={item.image_url || ''}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={60}
                    objectFit="contain"
                    className="p-3"
                  />
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                  {localizePortfolioCategory(item.category) ||
                    (isLocalizedMarket() ? getFiUi().portfolioPage.general : 'Üldine')}
                </span>
              </button>
              <div className="border-t border-line p-5">
                <h2 className="text-base font-semibold text-ink">{item.title}</h2>
                {item.tags && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.split(',').map((tag, index) => (
                      <span
                        key={index}
                        className="rounded-full border border-line bg-canvas px-2.5 py-0.5 text-xs text-muted"
                      >
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  className="btn-secondary mt-4 w-full text-sm"
                >
                  {isLocalizedMarket() ? getFiUi().portfolioPage.viewImage : 'Vaata pilti'}
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-canvas py-16 text-center">
          <h3 className="text-lg font-semibold text-ink">
            {isLocalizedMarket() ? getFiUi().portfolioPage.emptyTitle : 'Portfoolio elemente ei leitud'}
          </h3>
          <p className="mt-2 text-sm text-ink-soft">
            {isLocalizedMarket() ? getFiUi().portfolioPage.emptyBody : 'Proovige muuta filtrit'}
          </p>
          <button
            onClick={() => setCategoryFilter('all')}
            className="btn-primary mt-6"
          >
            {isLocalizedMarket() ? getFiUi().portfolioPage.showAll : 'Näita kõiki'}
          </button>
        </div>
      )}

      {pageContent?.achievementsTitle && pageContent?.achievements.length > 0 && (
        <section className="mt-12 rounded-3xl border border-line bg-canvas px-5 py-8 md:mt-14 md:px-8 md:py-10">
          <p className="section-eyebrow">
            {isLocalizedMarket() ? getFiUi().portfolioPage.achievements : 'Saavutused'}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {pageContent.achievementsTitle}
          </h2>
          {pageContent.achievementsDescription && (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {pageContent.achievementsDescription}
            </p>
          )}
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 md:gap-5">
            {pageContent.achievements.map((achievement, index) => (
              <div key={index} className="rounded-2xl border border-line bg-white/70 px-4 py-5 text-center">
                <div className="text-2xl font-semibold text-accent md:text-3xl">{achievement.value}</div>
                <div className="mt-1 text-sm font-medium text-ink-soft">{achievement.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {pageContent?.ctaTitle && (
        <section className="mt-12 rounded-3xl border border-line bg-canvas px-6 py-10 text-center text-ink md:mt-14 md:px-8 md:py-12">
          <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            {pageContent.ctaTitle}
          </h2>
          {pageContent.ctaSubtitle && (
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {pageContent.ctaSubtitle}
            </p>
          )}
          {pageContent.ctaButton && (
            <Link href={hrefPath('/kontakt')} className="btn-primary mt-6 inline-flex">
              {pageContent.ctaButton}
            </Link>
          )}
        </section>
      )}

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="max-h-[95vh] w-full max-w-4xl overflow-auto rounded-2xl border border-line bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink hover:border-accent hover:text-accent"
                aria-label={isLocalizedMarket() ? getFiUi().portfolioPage.close : 'Sulge'}
              >
                ×
              </button>
              <div className="flex items-center justify-center bg-canvas p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedImage.image_url || '/placeholder.svg'}
                  alt={selectedImage.title}
                  className="max-h-[70vh] max-w-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    if (target.src !== '/placeholder.svg') {
                      target.src = '/placeholder.svg'
                    }
                  }}
                />
              </div>
              <div className="border-t border-line p-5 md:p-6">
                <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                  {localizePortfolioCategory(selectedImage.category) ||
                    (isLocalizedMarket() ? getFiUi().portfolioPage.general : 'Üldine')}
                </span>
                <h2 className="mt-3 text-xl font-semibold text-ink md:text-2xl">{selectedImage.title}</h2>
                {selectedImage.tags && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {selectedImage.tags.split(',').map((tag, index) => (
                      <span
                        key={index}
                        className="rounded-full border border-line bg-canvas px-2.5 py-0.5 text-xs text-muted"
                      >
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  )
}
