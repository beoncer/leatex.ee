import Link from 'next/link'
import { getSiteContent } from '@/lib/supabase'
import SmartImage from '@/components/ui/SmartImage'
import { CATEGORY_IMAGES, categoryImageForLink } from '@/lib/categoryImages'
import { cmsValue, getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

export default async function ProductCategoriesSection() {
  const content = await getSiteContent()
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null

  const pick = (cmsKey: string, uiVal: string | undefined, etFallback: string) => {
    if (localized) return cmsValue('home', cmsKey, '') || uiVal || ''
    return content[cmsKey] || uiVal || etFallback
  }

  const categories = [
    {
      name: pick('product_category_1_name', ui?.catalog.cottonFallback, 'Riidest kotid'),
      image: CATEGORY_IMAGES.riidest,
      link: hrefPath(content.product_category_1_link || '/riidest-kotid'),
      buttonText: pick('product_category_1_button', ui?.common.viewProducts, 'Vaata tooteid'),
    },
    {
      name: pick('product_category_2_name', ui?.catalog.paperFallback, 'Paberkotid'),
      image: CATEGORY_IMAGES.paber,
      link: hrefPath(content.product_category_2_link || '/paberkotid'),
      buttonText: pick('product_category_2_button', ui?.common.viewProducts, 'Vaata tooteid'),
    },
    {
      name: pick('product_category_3_name', ui?.catalog.drawstringFallback, 'Nööriga kotid'),
      image: CATEGORY_IMAGES.nooriga,
      link: hrefPath(content.product_category_3_link || '/nooriga-kotid'),
      buttonText: pick('product_category_3_button', ui?.common.viewProducts, 'Vaata tooteid'),
    },
    {
      name: pick('product_category_4_name', ui?.catalog.shoeFallback, 'Sussikotid'),
      image: CATEGORY_IMAGES.sussi,
      link: hrefPath(content.product_category_4_link || '/sussikotid'),
      buttonText: pick('product_category_4_button', ui?.common.viewProducts, 'Vaata tooteid'),
    },
  ].map((category) => ({
    ...category,
    // Keep correct asset even when link is a localized path (/tygpasar, etc.)
    image: categoryImageForLink(category.link, category.image),
  }))

  return (
    <section className="section-padding border-b border-line bg-white">
      <div className="container-custom">
        <div className="max-w-2xl">
          <p className="section-eyebrow">{ui?.home.categoriesEyebrow || (localized ? '' : 'Tootekategooriad')}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {pick('product_categories_title', ui?.catalog.categoriesHeading, 'Meie tooted')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            {ui?.home.categoriesIntro ||
              (localized ? '' : 'Avasta meie valik kotte ja pakendeid kohandatud trükiga.')}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
          {categories.map((category) => (
            <Link
              key={category.link}
              href={category.link}
              className="card-lift group overflow-hidden rounded-2xl border border-line bg-canvas"
            >
              <div className="relative aspect-square overflow-hidden bg-[#f4f1ec]">
                <SmartImage
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  quality={70}
                  objectFit="contain"
                  className="p-5 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-line px-4 py-4">
                <h3 className="text-base font-semibold text-ink">{category.name}</h3>
                <span className="mt-2 inline-block text-sm font-semibold text-accent group-hover:text-accent-hover">
                  {category.buttonText} →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link href={hrefPath('/tooted')} className="text-sm font-semibold text-accent hover:text-accent-hover">
            {ui?.common.viewAllProducts || (localized ? '' : 'Vaata kõiki tooteid →')}
          </Link>
        </div>
      </div>
    </section>
  )
}
