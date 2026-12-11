/**
 * Build runtime market overlays + KB articles from translation packs.
 * Usage: node scripts/wire-market-overlays.mjs da|de|fr|at|nl|all
 */
import fs from 'fs'
import path from 'path'

const ROOT = process.cwd()
const arg = (process.argv[2] || 'all').toLowerCase()

const MARKETS = {
  da: {
    packDir: 'i18n/translations/da',
    routesFile: 'i18n/translations/dk-routes.json',
    outPrefix: 'dk',
    locale: 'da',
    marketEnv: 'dk',
    kbOut: 'content/teadmistebaas/da',
    defaultCta: '"Bed om tilbud"',
    uiExtras: {
      aboutPage: {
        headerFallback: 'Om os',
        breadcrumb: 'Om os',
        eyebrow: 'Om os',
        promisesEyebrow: 'Løfter',
      },
      portfolioPage: {
        loadError: 'Kunne ikke indlæse referencer',
        headerFallback: 'Referencer',
        error: 'Fejl',
        tryAgain: 'Prøv igen',
        breadcrumb: 'Referencer',
        eyebrow: 'Arbejder',
        all: 'Alle',
        general: 'Generelt',
        viewImage: 'Se billede',
        emptyTitle: 'Ingen referencer fundet',
        emptyBody: 'Prøv at ændre filteret',
        showAll: 'Vis alle',
        achievements: 'Resultater',
        close: 'Luk',
      },
      productDetail: {
        sending: 'Sender…',
        relatedProducts: 'Relaterede produkter',
        validationName: 'Udfyld venligst alle felter.',
        validationEmail: 'Indtast en gyldig e-mailadresse.',
        validationPhone: 'Indtast et gyldigt telefonnummer.',
        validationMessage: 'Udfyld venligst alle felter.',
      },
    },
  },
  de: {
    packDir: 'i18n/translations/de',
    routesFile: 'i18n/translations/de-routes.json',
    outPrefix: 'de',
    locale: 'de',
    marketEnv: 'de',
    kbOut: 'content/teadmistebaas/de',
    defaultCta: '"Angebot anfordern"',
    uiExtras: {
      benefits: {
        title: 'Schneller und einfacher Service',
        fastDelivery: 'Schnelle Lieferung in 3–4 Tagen',
        bestPrice: 'Bestpreisgarantie',
      },
      home: {
        categoriesEyebrow: 'Produktkategorien',
        categoriesIntro: 'Entdecken Sie unser Sortiment: Taschen und Verpackungen mit Logodruck.',
        whyEyebrow: 'Unsere Vorteile',
        whyIntro: 'Wir bieten hohe Qualität, wettbewerbsfähige Preise und persönlichen Service.',
        featuredEyebrow: 'Beliebte Produkte',
        featuredTitle: 'Beliebte Produkte',
        featuredIntro: 'Eine Auswahl der Favoriten unserer Kunden.',
        featuredEmpty: 'Derzeit keine beliebten Produkte.',
        knowledgeEyebrow: 'Tipps und Guides',
        knowledgeTitle: 'Nützliche Lektüre',
        knowledgeDescription:
          'Praktische Tipps, die Ihnen helfen, die richtigen Taschen und den richtigen Druck für Ihr Unternehmen zu wählen.',
        knowledgeCta: 'Wissensdatenbank entdecken →',
        ctaEyebrow: 'Schnelle Antwort',
        ctaTitle: 'Angebot innerhalb eines Werktags!',
        ctaDescription: 'Füllen Sie eine kurze Anfrage aus und erhalten Sie schnell ein persönliches Angebot.',
        ctaButton: 'Angebot anfordern',
        heroTitle: 'Papiertaschen und Baumwolltaschen für Ihre Marke!',
        heroSubtitle: 'Umweltfreundliche Taschen mit Logodruck — Firmengeschenke, Shoppingtaschen und Werbung.',
        heroPrimary: 'Angebot anfordern',
        heroSecondary: 'Produkte ansehen',
        ecoBadge: 'Umweltfreundliche Produkte',
      },
      aboutPage: {
        headerFallback: 'Über uns',
        breadcrumb: 'Über uns',
        eyebrow: 'Über uns',
        promisesEyebrow: 'Versprechen',
      },
      portfolioPage: {
        loadError: 'Referenzen konnten nicht geladen werden',
        headerFallback: 'Referenzen',
        error: 'Fehler',
        tryAgain: 'Erneut versuchen',
        breadcrumb: 'Referenzen',
        eyebrow: 'Arbeiten',
        all: 'Alle',
        general: 'Allgemein',
        viewImage: 'Bild anzeigen',
        emptyTitle: 'Keine Referenzen gefunden',
        emptyBody: 'Versuchen Sie, den Filter zu ändern',
        showAll: 'Alle anzeigen',
        achievements: 'Ergebnisse',
        close: 'Schließen',
      },
      productDetail: {
        sending: 'Wird gesendet…',
        relatedProducts: 'Verwandte Produkte',
        validationName: 'Bitte füllen Sie alle Felder aus.',
        validationEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        validationPhone: 'Bitte geben Sie eine gültige Telefonnummer ein.',
        validationMessage: 'Bitte füllen Sie alle Felder aus.',
      },
      articleCta: {
        '/riidest-kotid': {
          title: 'Suchen Sie Baumwolltaschen mit Logo für Ihr Unternehmen?',
          body: 'Entdecken Sie unser Sortiment an Stofftaschen und fordern Sie ein maßgeschneidertes Angebot an.',
        },
        '/paberkotid': {
          title: 'Brauchen Sie Papiertaschen mit Logo?',
          body: 'Sehen Sie das Sortiment an Papiertaschen oder fordern Sie schnell einen Preis für Ihre Auflage an.',
        },
        '/nooriga-kotid': {
          title: 'Passen Kordelzugbeutel zu Ihnen?',
          body: 'Finden Sie bedruckbare Kordelzugbeutel für Geschenke, Events und Verpackung.',
        },
        '/sussikotid': {
          title: 'Turnbeutel mit Logo für Events oder Schulen?',
          body: 'Sehen Sie das Sortiment an Turnbeuteln und fordern Sie ein Angebot für Ihre Marke an.',
        },
      },
    },
  },
  fr: {
    packDir: 'i18n/translations/fr',
    routesFile: 'i18n/translations/fr-routes.json',
    outPrefix: 'fr',
    locale: 'fr',
    marketEnv: 'fr',
    kbOut: 'content/teadmistebaas/fr',
    defaultCta: '"Demander un devis"',
    uiExtras: {
      benefits: {
        title: 'Service rapide et simple',
        fastDelivery: 'Livraison rapide en 3–4 jours',
        bestPrice: 'Garantie du meilleur prix',
      },
      home: {
        categoriesEyebrow: 'Catégories de produits',
        categoriesIntro:
          'Découvrez notre gamme : sacs et emballages avec impression de logo.',
        whyEyebrow: 'Nos avantages',
        whyIntro: 'Nous offrons une haute qualité, des prix compétitifs et un service personnalisé.',
        featuredEyebrow: 'Produits populaires',
        featuredTitle: 'Produits populaires',
        featuredIntro: 'Une sélection des favoris de nos clients.',
        featuredEmpty: 'Aucun produit populaire pour le moment.',
        knowledgeEyebrow: 'Conseils et guides',
        knowledgeTitle: 'Lectures utiles',
        knowledgeDescription:
          'Des conseils pratiques pour choisir les bons sacs et la bonne impression pour votre entreprise.',
        knowledgeCta: 'Découvrir la base de connaissances →',
        ctaEyebrow: 'Réponse rapide',
        ctaTitle: 'Devis sous un jour ouvré !',
        ctaDescription:
          'Remplissez une courte demande et recevez rapidement un devis personnalisé.',
        ctaButton: 'Demander un devis',
        heroTitle: 'Sacs en papier et sacs en coton pour votre marque !',
        heroSubtitle:
          'Sacs écologiques avec impression de logo — cadeaux d’entreprise, sacs shopping et publicité.',
        heroPrimary: 'Demander un devis',
        heroSecondary: 'Voir les produits',
        ecoBadge: 'Produits écologiques',
      },
      product: {
        sort: 'Trier',
        sortPopular: 'Populaires',
        sortNewest: 'Plus récents',
        sortOldest: 'Plus anciens',
        sortName: 'Nom',
        noProductsFilters: 'Aucun produit trouvé avec ces filtres',
        noProducts: 'Aucun produit disponible pour le moment',
        qtyPlaceholder: 'ex. 100',
        colorsCountOne: '{n} couleur',
        colorsCountMany: '{n} couleurs',
        quantityDiscount: 'Remise quantité',
        printCost: 'Coût d’impression',
        badgeLabels: {
          eco: 'Produit éco',
          organic: 'Produit bio',
          reusable: 'Produit réutilisable',
          recycled: 'Produit recyclé',
        },
        faqEyebrow: 'FAQ',
        faqHeading: 'Questions fréquentes',
        orderingFaqEmpty: 'Les questions fréquentes sur la commande n’ont pas encore été ajoutées.',
      },
      contactForm: {
        sending: 'Envoi…',
        eyebrow: 'Contact',
        formTitle: 'Envoyer un message',
        namePlaceholder: 'Votre nom',
        emailPlaceholder: 'vous@email.fr',
        phonePlaceholder: '+33 …',
        messagePlaceholder: 'Comment pouvons-nous vous aider ?',
        success: 'Message envoyé ! Merci pour votre demande. Nous vous répondrons sous peu.',
        error: 'Impossible d’envoyer le message. Veuillez réessayer.',
        nameError: 'Le nom doit comporter au moins 2 caractères.',
        messageError: 'Le message doit comporter au moins 10 caractères.',
        emailError: 'Veuillez saisir une adresse e-mail valide.',
        phoneError: 'Veuillez saisir un numéro de téléphone valide.',
        detailsEyebrow: 'Coordonnées',
        detailsTitle: 'Contactez-nous',
        detailsBody: 'En jours ouvrés, nous répondons généralement sous un jour ouvré.',
        labelEmail: 'E-mail',
        labelPhone: 'Téléphone',
        labelAddress: 'Adresse',
      },
      catalog: {
        cottonFallback: 'Sacs en tissu',
        paperFallback: 'Sacs en papier',
        drawstringFallback: 'Sacs à cordon',
        shoeFallback: 'Sacs de sport',
        guaranteesHeading: 'Nos garanties',
        guaranteesDescription: 'Nous offrons une haute qualité et un service fiable pour chaque client',
        catalogEyebrow: 'Catalogue',
        sortName: 'Nom A–Z',
        eyebrow: 'Produits',
        guaranteesEyebrow: 'Confiance',
        guaranteesEmpty: 'Les données de garantie n’ont pas encore été ajoutées.',
        categoriesHeading: 'Catégories de produits',
        schemaProductsSuffix: '– Produits',
        allMaterials: 'Toutes les matières',
        allColors: 'Toutes les couleurs',
        allSizes: 'Toutes les tailles',
      },
      aboutPage: {
        headerFallback: 'À propos',
        breadcrumb: 'À propos',
        eyebrow: 'À propos',
        promisesEyebrow: 'Engagements',
        descriptionFallback:
          'Leatex est une entreprise estonienne qui propose des solutions d’emballage personnalisables et écologiques.',
        promisesTitleFallback: 'Nos engagements',
        ctaButtonFallback: 'Nous contacter',
      },
      portfolioPage: {
        loadError: 'Impossible de charger les références',
        headerFallback: 'Références',
        error: 'Erreur',
        tryAgain: 'Réessayer',
        breadcrumb: 'Références',
        eyebrow: 'Travaux',
        all: 'Tous',
        general: 'Général',
        viewImage: 'Voir l’image',
        emptyTitle: 'Aucune référence trouvée',
        emptyBody: 'Essayez de modifier le filtre',
        showAll: 'Tout afficher',
        achievements: 'Résultats',
        close: 'Fermer',
      },
      productDetail: {
        sending: 'Envoi…',
        relatedProducts: 'Produits associés',
        validationName: 'Veuillez remplir tous les champs.',
        validationEmail: 'Veuillez saisir une adresse e-mail valide.',
        validationPhone: 'Veuillez saisir un numéro de téléphone valide.',
        validationMessage: 'Veuillez remplir tous les champs.',
      },
      articleCta: {
        '/riidest-kotid': {
          title: 'Vous cherchez des sacs en coton avec logo pour votre entreprise ?',
          body: 'Découvrez notre gamme de sacs en tissu et demandez un devis sur mesure.',
        },
        '/paberkotid': {
          title: 'Besoin de sacs en papier avec logo ?',
          body: 'Consultez la gamme de sacs en papier ou demandez rapidement un prix pour votre tirage.',
        },
        '/nooriga-kotid': {
          title: 'Les sacs à cordon vous conviennent-ils ?',
          body: 'Trouvez des sacs à cordon imprimables pour cadeaux, événements et emballage.',
        },
        '/sussikotid': {
          title: 'Sacs de sport avec logo pour événements ou écoles ?',
          body: 'Consultez la gamme de sacs de sport et demandez un devis pour votre marque.',
        },
      },
    },
  },
  at: {
    packDir: 'i18n/translations/at',
    routesFile: 'i18n/translations/at-routes.json',
    outPrefix: 'at',
    locale: 'at',
    marketEnv: 'at',
    kbOut: 'content/teadmistebaas/at',
    defaultCta: '"Angebot anfordern"',
    uiExtras: {
      benefits: {
        title: 'Schneller und einfacher Service',
        fastDelivery: 'Schnelle Lieferung in 3–4 Tagen',
        bestPrice: 'Bestpreisgarantie',
      },
      home: {
        categoriesEyebrow: 'Produktkategorien',
        categoriesIntro: 'Entdecken Sie unser Sortiment: Taschen und Verpackungen mit Logodruck.',
        whyEyebrow: 'Unsere Vorteile',
        whyIntro: 'Wir bieten hohe Qualität, wettbewerbsfähige Preise und persönlichen Service.',
        featuredEyebrow: 'Beliebte Produkte',
        featuredTitle: 'Beliebte Produkte',
        featuredIntro: 'Eine Auswahl der Favoriten unserer Kunden.',
        featuredEmpty: 'Derzeit keine beliebten Produkte.',
        knowledgeEyebrow: 'Tipps und Guides',
        knowledgeTitle: 'Nützliche Lektüre',
        knowledgeDescription:
          'Praktische Tipps, die Ihnen helfen, die richtigen Taschen und den richtigen Druck für Ihr Unternehmen zu wählen.',
        knowledgeCta: 'Wissensdatenbank entdecken →',
        ctaEyebrow: 'Schnelle Antwort',
        ctaTitle: 'Angebot innerhalb eines Werktags!',
        ctaDescription: 'Füllen Sie eine kurze Anfrage aus und erhalten Sie schnell ein persönliches Angebot.',
        ctaButton: 'Angebot anfordern',
        heroTitle: 'Papiertaschen und Baumwolltaschen für Ihre Marke!',
        heroSubtitle:
          'Umweltfreundliche Taschen mit Logodruck — Firmengeschenke, Shoppingtaschen und Werbung.',
        heroPrimary: 'Angebot anfordern',
        heroSecondary: 'Produkte ansehen',
        ecoBadge: 'Umweltfreundliche Produkte',
      },
      aboutPage: {
        headerFallback: 'Über uns',
        breadcrumb: 'Über uns',
        eyebrow: 'Über uns',
        promisesEyebrow: 'Versprechen',
        descriptionFallback:
          'Leatex ist ein estnisches Unternehmen, das brandfähige und umweltfreundliche Verpackungslösungen anbietet.',
        promisesTitleFallback: 'Unsere Versprechen',
        ctaButtonFallback: 'Kontakt aufnehmen',
      },
      portfolioPage: {
        loadError: 'Referenzen konnten nicht geladen werden',
        headerFallback: 'Referenzen',
        error: 'Fehler',
        tryAgain: 'Erneut versuchen',
        breadcrumb: 'Referenzen',
        eyebrow: 'Arbeiten',
        all: 'Alle',
        general: 'Allgemein',
        viewImage: 'Bild anzeigen',
        emptyTitle: 'Keine Referenzen gefunden',
        emptyBody: 'Versuchen Sie, den Filter zu ändern',
        showAll: 'Alle anzeigen',
        achievements: 'Ergebnisse',
        close: 'Schließen',
      },
      productDetail: {
        sending: 'Wird gesendet…',
        relatedProducts: 'Verwandte Produkte',
        validationName: 'Bitte füllen Sie alle Felder aus.',
        validationEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        validationPhone: 'Bitte geben Sie eine gültige Telefonnummer ein.',
        validationMessage: 'Bitte füllen Sie alle Felder aus.',
      },
      articleCta: {
        '/riidest-kotid': {
          title: 'Suchen Sie Baumwolltaschen mit Logo für Ihr Unternehmen?',
          body: 'Entdecken Sie unser Sortiment an Stofftaschen und fordern Sie ein maßgeschneidertes Angebot an.',
        },
        '/paberkotid': {
          title: 'Brauchen Sie Papiertaschen mit Logo?',
          body: 'Sehen Sie das Sortiment an Papiertaschen oder fordern Sie schnell einen Preis für Ihre Auflage an.',
        },
        '/nooriga-kotid': {
          title: 'Passen Kordelzugbeutel zu Ihnen?',
          body: 'Finden Sie bedruckbare Kordelzugbeutel für Geschenke, Events und Verpackung.',
        },
        '/sussikotid': {
          title: 'Turnbeutel mit Logo für Events oder Schulen?',
          body: 'Sehen Sie das Sortiment an Turnbeuteln und fordern Sie ein Angebot für Ihre Marke an.',
        },
      },
    },
  },
  nl: {
    packDir: 'i18n/translations/nl',
    routesFile: 'i18n/translations/nl-routes.json',
    outPrefix: 'nl',
    locale: 'nl',
    marketEnv: 'nl',
    kbOut: 'content/teadmistebaas/nl',
    defaultCta: '"Offerte aanvragen"',
    uiExtras: {
      benefits: {
        title: 'Snelle en eenvoudige service',
        fastDelivery: 'Snelle levering in 3–4 dagen',
        bestPrice: 'Beste-prijsgarantie',
      },
      home: {
        categoriesEyebrow: 'Productcategorieën',
        categoriesIntro:
          'Ontdek ons assortiment: tassen en verpakkingen met logodruk.',
        whyEyebrow: 'Onze voordelen',
        whyIntro: 'Wij bieden hoge kwaliteit, concurrerende prijzen en persoonlijke service.',
        featuredEyebrow: 'Populaire producten',
        featuredTitle: 'Populaire producten',
        featuredIntro: 'Een selectie van de favorieten van onze klanten.',
        featuredEmpty: 'Momenteel geen populaire producten.',
        knowledgeEyebrow: 'Tips en gidsen',
        knowledgeTitle: 'Nuttige lectuur',
        knowledgeDescription:
          'Praktische tips die u helpen de juiste tassen en de juiste druk voor uw bedrijf te kiezen.',
        knowledgeCta: 'Ontdek de kennisbank →',
        ctaEyebrow: 'Snelle reactie',
        ctaTitle: 'Offerte binnen één werkdag!',
        ctaDescription:
          'Vul een korte aanvraag in en ontvang snel een persoonlijke offerte.',
        ctaButton: 'Offerte aanvragen',
        heroTitle: 'Papieren tassen en katoenen tassen voor uw merk!',
        heroSubtitle:
          'Milieuvriendelijke tassen met logodruk — relatiegeschenken, shoppingtassen en reclame.',
        heroPrimary: 'Offerte aanvragen',
        heroSecondary: 'Producten bekijken',
        ecoBadge: 'Milieuvriendelijke producten',
      },
      product: {
        sort: 'Sorteren',
        sortPopular: 'Populair',
        sortNewest: 'Nieuwste',
        sortOldest: 'Oudste',
        sortName: 'Naam',
        noProductsFilters: 'Geen producten gevonden met deze filters',
        noProducts: 'Momenteel geen producten beschikbaar',
        qtyPlaceholder: 'bijv. 100',
        colorsCountOne: '{n} kleur',
        colorsCountMany: '{n} kleuren',
        quantityDiscount: 'Staffelkorting',
        printCost: 'Drukkosten',
        badgeLabels: {
          eco: 'Eco-product',
          organic: 'Biologisch product',
          reusable: 'Herbruikbaar product',
          recycled: 'Gerecycled product',
        },
        faqEyebrow: 'FAQ',
        faqHeading: 'Veelgestelde vragen',
        orderingFaqEmpty: 'Veelgestelde vragen over bestellen zijn nog niet toegevoegd.',
      },
      contactForm: {
        sending: 'Verzenden…',
        eyebrow: 'Contact',
        formTitle: 'Bericht versturen',
        namePlaceholder: 'Uw naam',
        emailPlaceholder: 'u@email.nl',
        phonePlaceholder: '+31 …',
        messagePlaceholder: 'Hoe kunnen wij u helpen?',
        success: 'Bericht verzonden! Bedankt voor uw aanvraag. Wij reageren spoedig.',
        error: 'Bericht kon niet worden verzonden. Probeer het opnieuw.',
        nameError: 'De naam moet minstens 2 tekens bevatten.',
        messageError: 'Het bericht moet minstens 10 tekens bevatten.',
        emailError: 'Voer een geldig e-mailadres in.',
        phoneError: 'Voer een geldig telefoonnummer in.',
        detailsEyebrow: 'Contactgegevens',
        detailsTitle: 'Neem contact op',
        detailsBody: 'Op werkdagen reageren wij doorgaans binnen één werkdag.',
        labelEmail: 'E-mail',
        labelPhone: 'Telefoon',
        labelAddress: 'Adres',
      },
      catalog: {
        cottonFallback: 'Stoffen tassen',
        paperFallback: 'Papieren tassen',
        drawstringFallback: 'Tassen met trekkoord',
        shoeFallback: 'Gymtassen',
        guaranteesHeading: 'Onze garanties',
        guaranteesDescription: 'Wij bieden hoge kwaliteit en betrouwbare service voor elke klant',
        catalogEyebrow: 'Catalogus',
        sortName: 'Naam A–Z',
        eyebrow: 'Producten',
        guaranteesEyebrow: 'Vertrouwen',
        guaranteesEmpty: 'Garantiegegevens zijn nog niet toegevoegd.',
        categoriesHeading: 'Productcategorieën',
        schemaProductsSuffix: '– Producten',
        allMaterials: 'Alle materialen',
        allColors: 'Alle kleuren',
        allSizes: 'Alle maten',
      },
      aboutPage: {
        headerFallback: 'Over ons',
        breadcrumb: 'Over ons',
        eyebrow: 'Over ons',
        promisesEyebrow: 'Beloften',
        descriptionFallback:
          'Leatex is een Estse onderneming die personaliseerbare en milieuvriendelijke verpakkingsoplossingen aanbiedt.',
        promisesTitleFallback: 'Onze beloften',
        ctaButtonFallback: 'Neem contact op',
      },
      portfolioPage: {
        loadError: 'Referenties konden niet worden geladen',
        headerFallback: 'Referenties',
        error: 'Fout',
        tryAgain: 'Opnieuw proberen',
        breadcrumb: 'Referenties',
        eyebrow: 'Werk',
        all: 'Alles',
        general: 'Algemeen',
        viewImage: 'Afbeelding bekijken',
        emptyTitle: 'Geen referenties gevonden',
        emptyBody: 'Probeer het filter te wijzigen',
        showAll: 'Alles tonen',
        achievements: 'Resultaten',
        close: 'Sluiten',
      },
      productDetail: {
        sending: 'Verzenden…',
        relatedProducts: 'Gerelateerde producten',
        validationName: 'Vul alle velden in.',
        validationEmail: 'Voer een geldig e-mailadres in.',
        validationPhone: 'Voer een geldig telefoonnummer in.',
        validationMessage: 'Vul alle velden in.',
      },
      articleCta: {
        '/riidest-kotid': {
          title: 'Zoekt u katoenen tassen met logo voor uw bedrijf?',
          body: 'Ontdek ons assortiment stoffen tassen en vraag een offerte op maat aan.',
        },
        '/paberkotid': {
          title: 'Papieren tassen met logo nodig?',
          body: 'Bekijk het assortiment papieren tassen of vraag snel een prijs voor uw oplage.',
        },
        '/nooriga-kotid': {
          title: 'Passen tassen met trekkoord bij u?',
          body: 'Vind bedrukbare trekkoordtassen voor geschenken, events en verpakking.',
        },
        '/sussikotid': {
          title: 'Gymtassen met logo voor events of scholen?',
          body: 'Bekijk het assortiment gymtassen en vraag een offerte voor uw merk.',
        },
      },
    },
  },
}

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))
}

function writeJson(rel, data) {
  const out = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, JSON.stringify(data, null, 2) + '\n')
  console.log('wrote', rel)
}

function deepMerge(base, over) {
  if (Array.isArray(over)) return over.slice()
  if (over && typeof over === 'object') {
    const out = base && typeof base === 'object' && !Array.isArray(base) ? { ...base } : {}
    for (const [k, v] of Object.entries(over)) {
      out[k] = deepMerge(out[k], v)
    }
    return out
  }
  return over === undefined ? base : over
}

function materializeKb(cfg) {
  const SRC = path.join(ROOT, cfg.packDir)
  const OUT = path.join(ROOT, cfg.kbOut)
  const routes = readJson(cfg.routesFile)
  const coverByLocal = Object.fromEntries(
    Object.entries(routes.knowledgeBase || {}).map(([et, local]) => [local, et])
  )

  fs.rmSync(OUT, { recursive: true, force: true })
  fs.mkdirSync(OUT, { recursive: true })

  const files = fs.readdirSync(SRC).filter((f) => /^1[2-7]-kb-.*\.md$/.test(f))
  const articleRe =
    /## ARTICLE:\s*(\S+)\s*\n-+\s*\n+```yaml\n([\s\S]*?)\n```\s*\n([\s\S]*?)(?=\n---+|\n## ARTICLE:|\n# Knowledge|\s*$)/g

  let count = 0
  for (const file of files) {
    const raw = fs.readFileSync(path.join(SRC, file), 'utf8')
    let match
    articleRe.lastIndex = 0
    while ((match = articleRe.exec(raw))) {
      const translationKey = match[1]
      const yaml = match[2]
      const body = match[3].trim()
      const slug = yaml.match(/^slug:\s*(\S+)/m)?.[1]
      const id = yaml.match(/^id:\s*(\S+)/m)?.[1] || translationKey
      if (!slug) {
        console.warn('No slug for', translationKey)
        continue
      }

      const etSlug = coverByLocal[slug]
      let coverImage = etSlug
        ? `/knowledge-base/covers/${etSlug}.webp`
        : `/knowledge-base/covers/${slug}.webp`
      const etFile = etSlug && path.join(ROOT, 'content/teadmistebaas/et', `${etSlug}.md`)
      let relatedArticles = []
      let relatedProductCategories = []
      let publishedAt = '2026-03-03'
      let updatedAt = '2026-12-09'
      let priority = 'launch'
      let featured = false
      if (etFile && fs.existsSync(etFile)) {
        const et = fs.readFileSync(etFile, 'utf8')
        const c = et.match(/^coverImage:\s*(.+)$/m)?.[1]?.trim()
        if (c) coverImage = c.replace(/^['"]|['"]$/g, '')
        const p = et.match(/^publishedAt:\s*(.+)$/m)?.[1]?.trim()
        if (p) publishedAt = p.replace(/^['"]|['"]$/g, '')
        const u = et.match(/^updatedAt:\s*(.+)$/m)?.[1]?.trim()
        if (u) updatedAt = u.replace(/^['"]|['"]$/g, '')
        const pr = et.match(/^priority:\s*(\S+)/m)?.[1]
        if (pr) priority = pr
        featured = /featured:\s*true/.test(et)
        const rel = et.match(/^relatedArticles:\n((?:  - .+\n?)*)/m)
        if (rel) relatedArticles = [...rel[1].matchAll(/- (.+)/g)].map((m) => m[1].trim())
        const rpc = et.match(/^relatedProductCategories:\n((?:  - .+\n?)*)/m)
        if (rpc) relatedProductCategories = [...rpc[1].matchAll(/- (.+)/g)].map((m) => m[1].trim())
      }

      const get = (key) => yaml.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1]?.trim()

      const faqLines = []
      const faqBlock = yaml.match(/^faq:\n((?:  .*\n?)*)/m)
      if (faqBlock) {
        faqLines.push('faq:')
        for (const line of faqBlock[1].split('\n')) {
          if (line.trim()) faqLines.push(line)
        }
      }

      const cta = get('cta_label') || cfg.defaultCta
      const front = [
        '---',
        `id: ${id}`,
        `translationKey: ${get('translationKey') || id}`,
        `locale: ${cfg.locale}`,
        `slug: ${slug}`,
        `title: ${get('title')}`,
        `seoTitle: ${get('seoTitle')}`,
        `seoDescription: ${get('seoDescription')}`,
        `excerpt: ${get('excerpt')}`,
        `category: ${get('category')}`,
        `tags: ${get('tags') || '[]'}`,
        `primaryKeyword: ${get('primaryKeyword')}`,
        `secondaryKeywords: ${get('secondaryKeywords') || '[]'}`,
        'status: published',
        `priority: ${priority}`,
        `featured: ${featured}`,
        `coverImage: ${coverImage}`,
        `coverImageAlt: ${get('coverImageAlt')}`,
        relatedProductCategories.length
          ? `relatedProductCategories:\n${relatedProductCategories.map((x) => `  - ${x}`).join('\n')}`
          : null,
        relatedArticles.length
          ? `relatedArticles:\n${relatedArticles.map((x) => `  - ${x}`).join('\n')}`
          : null,
        'author: Leatex',
        `publishedAt: '${publishedAt}'`,
        `updatedAt: '${updatedAt}'`,
        ...faqLines,
        'cta:',
        `  title: ${cta}`,
        `  text: ${cta}`,
        `  label: ${cta}`,
        '---',
        '',
        body,
        '',
      ].filter((x) => x != null)

      fs.writeFileSync(path.join(OUT, `${slug}.md`), front.join('\n'))
      count++
    }
  }
  console.log(`Wrote ${count} ${cfg.locale} KB articles to ${cfg.kbOut}`)
  return count
}

function wireOne(code) {
  const cfg = MARKETS[code]
  if (!cfg) throw new Error(`Unknown market ${code}`)
  const pack = cfg.packDir
  const prefix = cfg.outPrefix
  const dataDir = 'src/lib/market/data'

  // routes already drafted — keep in sync from translations copy
  writeJson(`${dataDir}/${prefix}-routes.json`, readJson(cfg.routesFile))

  writeJson(`${dataDir}/${prefix}-seo.json`, readJson(`${pack}/03-seo.json`))
  writeJson(`${dataDir}/${prefix}-cms.json`, readJson(`${pack}/02-cms-pages.json`))
  writeJson(`${dataDir}/${prefix}-products.json`, readJson(`${pack}/04-products.json`))
  writeJson(`${dataDir}/${prefix}-kb-ui.json`, readJson(`${pack}/11-kb-ui.json`))
  writeJson(`${dataDir}/${prefix}-guarantees.json`, readJson(`${pack}/06-guarantees.json`))

  // AT/DE share German chrome — seed from de-ui so SE leftovers never leak.
  // FR/DK still seed from se-ui then overlay pack + uiExtras (same as FI lineage).
  const uiSeedRel =
    prefix === 'at' || prefix === 'de'
      ? 'src/lib/market/data/de-ui.json'
      : 'src/lib/market/data/se-ui.json'
  const seedUi = readJson(uiSeedRel)
  const packUi = readJson(`${pack}/01-ui.json`)
  const ui = deepMerge(deepMerge(seedUi, packUi), {
    note: `${cfg.locale.toUpperCase()} UI chrome for NEXT_PUBLIC_MARKET=${cfg.marketEnv || prefix}`,
    ...cfg.uiExtras,
  })
  writeJson(`${dataDir}/${prefix}-ui.json`, ui)

  const n = materializeKb(cfg)
  if (n < 20) throw new Error(`${code}: expected ~25 KB articles, got ${n}`)
}

const targets =
  arg === 'all'
    ? ['da', 'de', 'fr', 'at', 'nl']
    : arg === 'dk'
      ? ['da']
      : arg === 'da' || arg === 'de' || arg === 'fr' || arg === 'at' || arg === 'nl'
        ? [arg]
        : null
if (!targets) {
  console.error('Usage: node scripts/wire-market-overlays.mjs da|de|dk|fr|at|nl|all')
  process.exit(1)
}

for (const t of targets) wireOne(t)
console.log('Done:', targets.join(', '))
