import Link from 'next/link'
import { getSiteContent } from '@/lib/supabase'
import { cmsValue, getFiUi, hrefPath, isLocalizedMarket, marketPick } from '@/lib/market'

export default async function WhyChooseUsSection() {
  const content = await getSiteContent()
  const localized = isLocalizedMarket()
  const ui = localized ? getFiUi() : null
  const home = ui?.home

  // Localized markets: prefer CMS pack / UI pack — never Estonian DB leftovers.
  const title = localized
    ? cmsValue('home', 'why_choose_us_title', '') ||
      home?.whyTitle ||
      marketPick(
        '',
        'Miksi juuri me',
        'Varför välja oss',
        'Hvorfor vælge os',
        'Warum wir',
        'Pourquoi nous choisir',
        'Warum wir',
        'Waarom wij'
      )
    : content.why_choose_us_title || 'Miks just meie'

  const features = [
    {
      title: localized
        ? cmsValue('home', 'why_choose_us_1_title', '') ||
          home?.why1Title ||
          marketPick(
            '',
            'Korkea laatu ja nopea toimitus',
            'Hög kvalitet och snabb leverans',
            'Høj kvalitet og hurtig levering',
            'Hohe Qualität und schnelle Lieferung',
            'Haute qualité et livraison rapide',
            'Hohe Qualität und schnelle Lieferung',
            'Hoge kwaliteit en snelle levering'
          )
        : content.why_choose_us_1_title || 'Kõrge kvaliteet ja kiire tarne',
      description: localized
        ? cmsValue('home', 'why_choose_us_1_text', '') ||
          home?.why1Body ||
          marketPick(
            '',
            'Käytämme vain laadukkaita materiaaleja, jotta tuotteemme ovat kestäviä ja näyttävät hyviltä.',
            'Vi använder endast kvalitetsmaterial för att våra produkter ska vara hållbara och se professionella ut.',
            'Vi bruger kun kvalitetsmaterialer, så vores produkter er holdbare og ser professionelle ud.',
            'Wir verwenden ausschließlich hochwertige Materialien, damit unsere Produkte langlebig sind und professionell aussehen.',
            "Nous n'utilisons que des matières de qualité, pour que nos produits soient durables et aient un rendu professionnel.",
            'Wir verwenden ausschließlich hochwertige Materialien, damit unsere Produkte langlebig sind und professionell aussehen.',
            'Wij gebruiken uitsluitend hoogwaardige materialen, zodat onze producten duurzaam zijn en er professioneel uitzien.'
          )
        : content.why_choose_us_1_text ||
          'Kasutame ainult kvaliteetseid materjale et tagada meie toodete vastupidavus ja esteetiline välimus.',
    },
    {
      title: localized
        ? cmsValue('home', 'why_choose_us_2_title', '') ||
          home?.why2Title ||
          marketPick(
            '',
            'Kilpailukykyiset hinnat',
            'Konkurrenskraftiga priser',
            'Konkurrencedygtige priser',
            'Wettbewerbsfähige Preise',
            'Prix compétitifs',
            'Wettbewerbsfähige Preise',
            'Concurrerende prijzen'
          )
        : content.why_choose_us_2_title || 'Konkurentsivõimelised hinnad',
      description: localized
        ? cmsValue('home', 'why_choose_us_2_text', '') ||
          home?.why2Body ||
          marketPick(
            '',
            'Tarjoamme parhaat hinnat tinkimättä tuotteiden laadusta tai asiakaspalvelusta.',
            'Vi erbjuder bra priser utan att kompromissa med produktkvalitet eller kundservice.',
            'Vi tilbyder gode priser uden at gå på kompromis med produktkvalitet eller kundeservice.',
            'Wir bieten attraktive Preise, ohne bei Produktqualität oder Kundenservice Kompromisse einzugehen.',
            'Nous proposons des prix attractifs, sans compromis sur la qualité des produits ni sur le service client.',
            'Wir bieten attraktive Preise, ohne bei Produktqualität oder Kundenservice Kompromisse einzugehen.',
            'Wij bieden aantrekkelijke prijzen, zonder concessies te doen aan productkwaliteit of klantenservice.'
          )
        : content.why_choose_us_2_text ||
          'Pakume parimaid hindu säilitades samal ajal toote kõrge kvaliteedi ja klienditeeninduse.',
    },
    {
      title: localized
        ? cmsValue('home', 'why_choose_us_3_title', '') ||
          home?.why3Title ||
          marketPick(
            '',
            'Henkilökohtainen palvelu',
            'Personlig service',
            'Personlig service',
            'Persönlicher Service',
            'Service personnalisé',
            'Persönlicher Service',
            'Persoonlijke service'
          )
        : content.why_choose_us_3_title || 'Personaalne teenindus',
      description: localized
        ? cmsValue('home', 'why_choose_us_3_text', '') ||
          home?.why3Body ||
          marketPick(
            '',
            'Jokainen asiakas on meille tärkeä. Tarjoamme yksilöllistä palvelua ja ammattitaitoista neuvontaa.',
            'Varje kund är viktig för oss. Vi ger individuell service och professionell rådgivning.',
            'Hver kunde er vigtig for os. Vi giver individuel service og professionel rådgivning.',
            'Jeder Kunde ist uns wichtig. Wir bieten individuelle Betreuung und professionelle Beratung.',
            'Chaque client compte pour nous. Nous offrons un accompagnement individualisé et un conseil professionnel.',
            'Jeder Kunde ist uns wichtig. Wir bieten individuelle Betreuung und professionelle Beratung.',
            'Elke klant is belangrijk voor ons. Wij bieden individuele begeleiding en professioneel advies.'
          )
        : content.why_choose_us_3_text ||
          'Iga klient on meile oluline. Pakume personaalset lähenemist ja professionaalset nõustamist.',
    },
  ]

  return (
    <section className="section-padding border-b border-line bg-canvas">
      <div className="container-custom">
        <div className="max-w-2xl">
          <p className="section-eyebrow">
            {home?.whyEyebrow ||
              (localized
                ? marketPick(
                    '',
                    'Etumme',
                    'Våra fördelar',
                    'Vores fordele',
                    'Unsere Vorteile',
                    'Nos avantages',
                    'Unsere Vorteile',
                    'Onze voordelen'
                  )
                : 'Meie eelised')}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-[1.85rem]">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            {home?.whyIntro ||
              (localized
                ? marketPick(
                    '',
                    'Tarjoamme parasta laatua, kilpailukykyiset hinnat ja henkilökohtaista palvelua.',
                    'Vi erbjuder hög kvalitet, konkurrenskraftiga priser och personlig service.',
                    'Vi tilbyder høj kvalitet, konkurrencedygtige priser og personlig service.',
                    'Wir bieten hohe Qualität, wettbewerbsfähige Preise und persönlichen Service.',
                    'Nous offrons une haute qualité, des prix compétitifs et un service personnalisé.',
                    'Wir bieten hohe Qualität, wettbewerbsfähige Preise und persönlichen Service.',
                    'Wij bieden hoge kwaliteit, concurrerende prijzen en persoonlijke service.'
                  )
                : 'Pakume parimat kvaliteeti, konkurentsivõimelisi hindu ja personaalset teenindust.')}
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
            {ui?.common.contactUs ||
              (localized
                ? marketPick(
                    '',
                    'Ota yhteyttä →',
                    'Kontakta oss →',
                    'Kontakt os →',
                    'Kontakt aufnehmen →',
                    'Nous contacter →',
                    'Kontakt aufnehmen →',
                    'Neem contact op →'
                  )
                : 'Võta ühendust →')}
          </Link>
        </div>
      </div>
    </section>
  )
}
