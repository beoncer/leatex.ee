import React from "react";
import { SITE_URL, absolutePageUrl } from '@/lib/site'
import { Metadata } from "next";
import WorkingBreadcrumb from "@/components/ui/WorkingBreadcrumb";
import MarkdownContent from "@/components/knowledge-base/MarkdownContent";
import { legalPageMetadata } from "@/lib/seo";
import { cmsValue, getFiUi, isLocalizedMarket, marketPick } from "@/lib/market";

export async function generateMetadata(): Promise<Metadata> {
  return legalPageMetadata(
    "privaatsus",
    marketPick(
      "Privaatsuspoliitika – isikuandmete kaitse",
      "Tietosuojaseloste – henkilötietojen suoja",
      "Integritetspolicy – skydd av personuppgifter",
      "Privatlivspolitik – beskyttelse af personoplysninger",
      "Datenschutzerklärung – Schutz personenbezogener Daten",
      "Confidentialité – protection des données personnelles",
      "Datenschutzerklärung – Schutz personenbezogener Daten",
      "Privacy – bescherming van persoonsgegevens"
    ),
    marketPick(
      "Loe Leatex OÜ privaatsuspoliitikat: milliseid isikuandmeid kogume, kuidas neid kasutame ja kaitseame ning millised on sinu õigused GDPR alusel.",
      "Lue Leatex OÜ:n tietosuojaseloste: mitä henkilötietoja keräämme, miten käytämme ja suojaamme niitä sekä mitkä oikeudet rekisteröidyllä on GDPR:n nojalla.",
      "Läs Leatex OÜ:s integritetspolicy: vilka personuppgifter vi samlar in, hur vi använder och skyddar dem samt vilka rättigheter du har enligt GDPR.",
      "Læs Leatex OÜs privatlivspolitik: hvilke personoplysninger vi indsamler, hvordan vi bruger og beskytter dem, og hvilke rettigheder du har efter GDPR.",
      "Lesen Sie die Datenschutzerklärung von Leatex OÜ: welche personenbezogenen Daten wir erheben, wie wir sie nutzen und schützen und welche Rechte Sie nach der DSGVO haben.",
      "Consultez la politique de confidentialité de Leatex OÜ : quelles données personnelles nous collectons, comment nous les utilisons et les protégeons, et quels sont vos droits au titre du RGPD.",
      "Lesen Sie die Datenschutzerklärung von Leatex OÜ: welche personenbezogenen Daten wir erheben, wie wir sie nutzen und schützen und welche Rechte Sie nach der DSGVO haben.",
      "Lees het privacybeleid van Leatex OÜ: welke persoonsgegevens wij verzamelen, hoe wij ze gebruiken en beschermen, en welke rechten u heeft onder de AVG."
    )
  );
}

const Privaatsus: React.FC = () => {
  const localized = isLocalizedMarket();
  const ui = localized ? getFiUi() : null;
  const fiTitle = cmsValue(
    "privaatsus",
    "privaatsus_page_title",
    marketPick(
      "Privaatsuspoliitika",
      "Tietosuojaseloste",
      "Integritetspolicy",
      "Privatlivspolitik",
      "Datenschutzerklärung",
      "Confidentialité",
      "Datenschutzerklärung",
      "Privacy"
    )
  );
  const fiContent = cmsValue("privaatsus", "privaatsus_page_content", "");

  if (localized && fiContent) {
    const contentWithoutH1 = fiContent.replace(/^#\s+.+\n+/, "");
    return (
      <div className="min-h-screen bg-white">
        <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">
          <WorkingBreadcrumb
            items={[
              { name: ui!.common.breadcrumbHome, url: SITE_URL },
              { name: ui!.footer.privacy, url: absolutePageUrl("/privaatsus") },
            ]}
          />
          <header className="mb-8 max-w-3xl md:mb-10">
            <p className="section-eyebrow">{ui!.footer.legalHeading}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
              {fiTitle}
            </h1>
          </header>
          <div className="prose-leatex max-w-3xl">
            <MarkdownContent content={contentWithoutH1} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">
        <WorkingBreadcrumb
          items={[
            { name: "Avaleht", url: SITE_URL },
            { name: "Privaatsuspoliitika", url: absolutePageUrl('/privaatsus') },
          ]}
        />

        <header className="mb-8 max-w-3xl md:mb-10">
          <p className="section-eyebrow">Õiguslik</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
            Privaatsuspoliitika
          </h1>
        </header>

        <div className="prose-leatex max-w-3xl space-y-2">
          <p>
            Oleme võtnud endale kohustuse kaitsta klientide ja kasutajate privaatsust.
            Sellest lähtuvalt oleme koostanud käesolevad privaatsuspoliitika põhimõtted,
            mis käsitlevad kliendi andmete kogumist, kasutamist, avaldamist, edastamist ja talletamist.
            Meie tegevus internetis on kooskõlas kõigi asjakohaste tegevuste ja vastavate
            Euroopa Liidu õigusaktide ja Eesti Vabariigi seadustega.
          </p>

          <section>
            <h2>Isikuandmete kogumine ja kasutamine</h2>
            <p>
              Isikuandmed on andmed, mida Leatex OÜ kogub üksikisiku tuvastamiseks või
              temaga ühenduse võtmiseks. Isikuandmete kogumine võib toimuda kliendi nõusolekul
              järgnevatel viisidel:
            </p>
            <ul>
              <li>
                Kontaktandmete (sh teie nimi, postiaadress, telefoninumber, e-posti aadress)
                esitamisel meie veebilehel
              </li>
              <li>
                Veebilehe kasutamisel kliendi kontoinfost või küpsiste (cookies) kaudu ostu
                või tellimuse pärimise sooritamisel meie e-poes
              </li>
              <li>Pakkumise taotluse esitamisel</li>
            </ul>
            <p>
              Kogutud isikuandmete abil saame teavitada kliente Leatex OÜ uudistest,
              kampaaniatest ja tulevastest sündmustest. Klient, kes ei soovi olla meie
              uudiskirjaloendis, saab ennast sellest igal ajal eemaldada. Kogutud isikuandmeid
              kasutame ka kauba kohaletoimetamiseks ning kliendi ees võetud kohustuste täitmiseks.
            </p>
          </section>

          <section>
            <h2>Isikuandmete kaitse</h2>
            <p>
              Leatex OÜ rakendab kõiki ettevaatusabinõusid (sh administratiivsed, tehnilised ja
              füüsilised meetmed) kliendi isikuandmete kaitsmiseks. Juurdepääs andmete muutmiseks
              ja töötlemiseks on ainult selleks volitatud isikutel.
            </p>
          </section>

          <section>
            <h2>Turvalisus</h2>
            <p>
              Kõik Leatex OÜ veebilehe külastamise ja pakkumiste pärimise käigus teatavaks
              saanud kliendi isikuandmeid käsitletakse kui konfidentsiaalset infot.
              Krüpteeritud andmesidekanal tagab kommunikatsiooni turvalisuse.
            </p>
          </section>

          <section>
            <h2>Andmete jagamine kolmandate osapooltega</h2>
            <p>
              Kliendi paremaks teenindamiseks võib Leatex OÜ avaldada teavet üksikute
              kasutajate kohta kolmandale osapoolele, kes osutab Leatex OÜ teenuseid ning
              on lepinguga kohustunud hoidma jagatud teavet konfidentsiaalsena. Kolmandaks
              osapooleks on näiteks meie partner, kelle ülesanneteks on müüdavate kaupade transport.
            </p>
          </section>

          <section>
            <h2>Andmete säilitamine</h2>
            <p>
              Säilitame teie isikuandmeid nii kaua, kui see on vajalik käesoleva
              privaatsuspoliitikaga või seadusega ette nähtud eesmärkide täitmiseks.
              Kui teil ei ole enam meie teenustega seotud suhteid, kustutame või
              anonümiseerime teie isikuandmed.
            </p>
          </section>

          <section>
            <h2>Teie õigused</h2>
            <p>
              Vastavalt Euroopa Liidu Üldisele Andmekaitse Määrusele (GDPR) on teil õigus:
            </p>
            <ul>
              <li>Juurdepääsuks oma isikuandmetele</li>
              <li>Oma andmete parandamisele</li>
              <li>Oma andmete kustutamisele</li>
              <li>Andmetöötluse piiramisele</li>
              <li>Andmete ülekandmisele</li>
              <li>Vastuväitele andmetöötlusele</li>
            </ul>
          </section>

          <section>
            <h2>Privaatsuspoliitika tingimused ja muudatused</h2>
            <p>
              Jätame endale õiguse vajadusel privaatsustingimusi muuta. Meie veebilehte
              kasutama asudes, eeldame, et olete nende põhimõtetega tutvunud ning nõustute
              nendega. Muudatustest teavitame teid meie veebilehe kaudu.
            </p>
          </section>

          <section>
            <h2>Kontaktandmed</h2>
            <div className="mt-3 rounded-2xl border border-line bg-canvas px-5 py-4">
              <p className="mb-2"><strong>Ettevõte:</strong> Leatex OÜ</p>
              <p className="mb-2"><strong>E-post:</strong> pavel@leatex.ee</p>
              <p>
                Kõigi privaatsuspoliitika või andmetöötluse kohta tekkivate küsimuste või
                muredega palume võtta meiega ühendust.
              </p>
            </div>
          </section>

          <p className="!mt-10 border-t border-line pt-6 text-sm text-muted">
            Viimati uuendatud: {new Date().toLocaleDateString('et-EE')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privaatsus;
