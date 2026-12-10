import Link from 'next/link'
import { getSiteContent } from '@/lib/supabase'
import SmartImage from '@/components/ui/SmartImage'
import { CATEGORY_IMAGES, categoryImageForLink } from '@/lib/categoryImages'
import { getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

export default async function ProductCategoriesSection() {
  const content = await getSiteContent()
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null

  const categories = [
    {
      name: content.product_category_1_name || ui?.catalog.cottonFallback || 'Riidest kotid',
      image: categoryImageForLink('/riidest-kotid', CATEGORY_IMAGES.riidest),
      link: hrefPath(content.product_category_1_link || '/riidest-kotid'),
      buttonText: content.product_category_1_button || ui?.common.viewProducts || 'Vaata tooteid',
    },
    {
      name: content.product_category_2_name || ui?.catalog.paperFallback || 'Paberkotid',
      image: categoryImageForLink('/paberkotid', CATEGORY_IMAGES.paber),
      link: hrefPath(content.product_category_2_link || '/paberkotid'),
      buttonText: content.product_category_2_button || ui?.common.viewProducts || 'Vaata tooteid',
    },
    {
      name: content.product_category_3_name || ui?.catalog.drawstringFallback || 'Nööriga kotid',
      image: categoryImageForLink('/nooriga-kotid', CATEGORY_IMAGES.nooriga),
      link: hrefPath(content.product_category_3_link || '/nooriga-kotid'),
      buttonText: content.product_category_3_button || ui?.common.viewProducts || 'Vaata tooteid',
    },
    {
      name: content.product_category_4_name || ui?.catalog.shoeFallback || 'Sussikotid',
      image: categoryImageForLink('/sussikotid', CATEGORY_IMAGES.sussi),
      link: hrefPath(content.product_category_4_link || '/sussikotid'),
      buttonText: content.product_category_4_button || ui?.common.viewProducts || 'Vaata tooteid',
    },
  ].map((category) => ({
    ...category,
    image: categoryImageForLink(category.link, category.image),
  }))

  return (
    <section className="section-padding border-b border-line bg-white">
      <div className="container-custom">
        <div className="max-w-2xl">
          <p className="section-eyebrow">{ui?.home.categoriesEyebrow || 'Tootekategooriad'}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {content.product_categories_title || ui?.catalog.categoriesHeading || 'Meie tooted'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            {ui?.home.categoriesIntro || 'Avasta meie valik kotte ja pakendeid kohandatud trükiga.'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
          {categories.map((category, index) => (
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
                  sizes="(max-width: 640px) 50vw, 25vw"
                  quality={70}
                  priority={index < 4}
                  objectFit="contain"
                  className="p-5"
                />
              </div>
              <div className="border-t border-line px-4 py-4">
                <h3 className="text-base font-semibold text-ink">{category.name}</h3>
                <span className="mt-1 inline-block text-sm font-semibold text-accent">
                  {category.buttonText} →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link href={hrefPath('/tooted')} className="text-sm font-semibold text-accent hover:text-accent-hover">
            {ui?.common.viewAllProducts || 'Vaata kõiki tooteid →'}
          </Link>
        </div>
      </div>
    </section>
  )
}
