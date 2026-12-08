import Link from 'next/link'
import { getSiteContent } from '@/lib/supabase'
import { getFiUi, hrefPath, isLocalizedMarket } from '@/lib/market'

export default async function WhyChooseUsSection() {
  const content = await getSiteContent()
  const fi = isLocalizedMarket()
  const ui = fi ? getFiUi().home : null

  const features = [
    {
      title: content.why_choose_us_1_title || (fi ? 'Korkea laatu ja nopea toimitus' : 'Kõrge kvaliteet ja kiire tarne'),
      description:
        content.why_choose_us_1_text ||
        (fi
          ? 'Käytämme vain laadukkaita materiaaleja, jotta tuotteemme ovat kestäviä ja näyttävät hyviltä.'
          : 'Kasutame ainult kvaliteetseid materjale et tagada meie toodete vastupidavus ja esteetiline välimus.'),
    },
    {
      title: content.why_choose_us_2_title || (fi ? 'Kilpailukykyiset hinnat' : 'Konkurentsivõimelised hinnad'),
      description:
        content.why_choose_us_2_text ||
        (fi
          ? 'Tarjoamme parhaat hinnat tinkimättä tuotteiden laadusta tai asiakaspalvelusta.'
          : 'Pakume parimaid hindu säilitades samal ajal toote kõrge kvaliteedi ja klienditeeninduse.'),
    },
    {
      title: content.why_choose_us_3_title || (fi ? 'Henkilökohtainen palvelu' : 'Personaalne teenindus'),
      description:
        content.why_choose_us_3_text ||
        (fi
          ? 'Jokainen asiakas on meille tärkeä. Tarjoamme yksilöllistä palvelua ja ammattitaitoista neuvontaa.'
          : 'Iga klient on meile oluline. Pakume personaalset lähenemist ja professionaalset nõustamist.'),
    },
  ]

  return (
    <section className="section-padding border-b border-line bg-canvas">
      <div className="container-custom">
        <div className="max-w-2xl">
          <p className="section-eyebrow">{ui?.whyEyebrow || 'Meie eelised'}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-[1.85rem]">
            {content.why_choose_us_title || (fi ? 'Miksi juuri me' : 'Miks just meie')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            {ui?.whyIntro || 'Pakume parimat kvaliteeti, konkurentsivõimelisi hindu ja personaalset teenindust.'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-line bg-white/70 px-5 py-5 sm:px-6 sm:py-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <span className="text-sm font-bold">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="text-base font-semibold text-ink sm:text-lg">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link href={hrefPath('/kontakt')} className="text-sm font-semibold text-accent hover:text-accent-hover">
            {fi ? getFiUi().common.contactUs : 'Võta ühendust →'}
          </Link>
        </div>
      </div>
    </section>
  )
}
