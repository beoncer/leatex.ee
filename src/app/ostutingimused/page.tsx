import React from "react";
import { SITE_URL, absolutePageUrl } from '@/lib/site'
import { Metadata } from "next";
import WorkingBreadcrumb from "@/components/ui/WorkingBreadcrumb";
import MarkdownContent from "@/components/knowledge-base/MarkdownContent";
import { legalPageMetadata } from "@/lib/seo";
import { cmsValue, getFiUi, isLocalizedMarket, marketPick } from "@/lib/market";

export async function generateMetadata(): Promise<Metadata> {
  return legalPageMetadata(
    "ostutingimused",
    marketPick(
      "Ostutingimused – tellimine ja müük",
      "Tilaus- ja myyntiehdot",
      "Köpvillkor – beställning och försäljning",
      "Salgsbetingelser – bestilling og salg",
      "Verkaufsbedingungen – Bestellung und Verkauf",
      "CGV – commande et vente",
      "Verkaufsbedingungen – Bestellung und Verkauf",
      "Algemene voorwaarden – bestellen en verkopen"
    ),
    marketPick(
      "Leatex OÜ ostu- ja müügitingimused: tellimine, hinnapakkumine, tarne, maksmine, vastutus ning kliendi õigused enne tellimuse kinnitamist.",
      "Leatex OÜ:n tilaus- ja myyntiehdot: tilaaminen, hinnat, toimitus, maksaminen ja asiakkaan oikeudet.",
      "Leatex OÜ:s köpvillkor: beställning, priser, leverans, betalning och kundens rättigheter.",
      "Leatex OÜs salgsbetingelser: bestilling, priser, levering, betaling og kundens rettigheder.",
      "Verkaufsbedingungen von Leatex OÜ: Bestellung, Preise, Lieferung, Zahlung und Rechte des Kunden.",
      "Conditions générales de vente de Leatex OÜ : commande, prix, livraison, paiement et droits du client.",
      "Verkaufsbedingungen von Leatex OÜ: Bestellung, Preise, Lieferung, Zahlung und Rechte des Kunden.",
      "Algemene voorwaarden van Leatex OÜ: bestellen, prijzen, levering, betaling en rechten van de klant."
    )
  );
}

const Ostutingimused: React.FC = () => {
  const localized = isLocalizedMarket();
  const ui = localized ? getFiUi() : null;
  const fiTitle = cmsValue(
    "ostutingimused",
    "ostutingimused_page_title",
    marketPick(
      "Ostutingimused",
      "Tilaus- ja myyntiehdot",
      "Köpvillkor",
      "Salgsbetingelser",
      "Verkaufsbedingungen",
      "CGV",
      "Verkaufsbedingungen",
      "Algemene voorwaarden"
    )
  );
  const fiContent = cmsValue("ostutingimused", "ostutingimused_page_content", "");

  if (localized && fiContent) {
    const contentWithoutH1 = fiContent.replace(/^#\s+.+\n+/, "");
    return (
      <div className="min-h-screen bg-white">
        <div className="container-custom pb-14 pt-6 md:pb-16 md:pt-8">
          <WorkingBreadcrumb
            items={[
              { name: ui!.common.breadcrumbHome, url: SITE_URL },
              { name: ui!.footer.terms, url: absolutePageUrl("/ostutingimused") },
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
            { name: "Ostutingimused", url: absolutePageUrl('/ostutingimused') },
          ]}
        />

        <header className="mb-8 max-w-3xl md:mb-10">
          <p className="section-eyebrow">Õiguslik</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
            Tellimise ja müügitingimused
          </h1>
        </header>

        <div className="prose-leatex max-w-3xl space-y-2">
          <p>
            Need müügitingimused kehtivad kõikidele tellimustele ja müügitehingutele,
            mis sõlmitakse Leatex OÜ-ga. Tellimuse esitamisega kinnitab klient,
            et on tutvunud tingimustega ja nõustub nendega.
          </p>

          <section>
            <h2>1. Üldinfo</h2>
            <p>
              <strong>Müüja:</strong> Leatex OÜ<br />
              <strong>Kontakt:</strong> pavel@leatex.ee<br />
              <strong>Tegevusala:</strong> Kotid ja pakendite valmistamine koos trükiteenusega
            </p>
          </section>

          <section>
            <h2>2. Pakkumised ja hinnad</h2>
            <ul>
              <li>Kõik hinnapakkumised on individuaalsed ja sõltuvad tellitavast kogusest</li>
              <li>Esitatud hinnad on käibemaksuta, välja arvatud juhul, kui on märgitud teisiti</li>
              <li>Lõplik hind kinnitatakse pärast tehnilise joonise ja materjalivaliku heakskiitmist</li>
            </ul>
          </section>

          <section>
            <h2>3. Tellimuse vormistamine</h2>
            <p>Tellimus loetakse kinnitatuks, kui:</p>
            <ul>
              <li>Klient on heaks kiitnud tehnilise joonise ja disaini</li>
              <li>Lõplik hind on kirjalikult kinnitatud</li>
              <li>Ettemakse on laekunud meie arveldusarvele</li>
              <li>Tarnekuupäev on kokku lepitud</li>
            </ul>
          </section>

          <section>
            <h2>4. Maksekorraldus</h2>
            <div className="mt-3 rounded-2xl border border-line bg-canvas px-5 py-4">
              <p className="mb-2"><strong>Standard tingimused:</strong></p>
              <ul>
                <li>Ettemakse: 100% tellimuse kinnitamisel. Vana kliendidele 0% ettemakse</li>
                <li>Lõppmakse: enne kauba väljastamist või tarnet</li>
                <li>Makseperiood: 7 kalendripäeva arve koostamisest</li>
              </ul>
            </div>
            <p>
              Suuremahuliste projektide puhul või pikaajaliste klientide jaoks võime
              pakkuda individuaalseid maksetingimusi.
            </p>
          </section>

          <section>
            <h2>5. Tootmisaeg ja tarneinfo</h2>
            <ul>
              <li>Tootmisaeg avatakse pärast ettemakse laekumist ja kõigi detailide kinnitamist</li>
              <li>Standardne tootmisaeg on 2-4 nädalat, sõltuvalt kogusest ja keerukusest</li>
              <li>Kiirendatud tootmine on võimalik kokkuleppel, eest võib rakenduda lisatasu</li>
              <li>Täpsed tarneajad lepitakse kokku tellimuse kinnitamisel</li>
            </ul>
          </section>

          <section>
            <h2>6. Transport ja tarnekulud</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-canvas px-5 py-4">
                <h4 className="font-semibold text-ink">Tasuta tarne</h4>
                <ul className="mt-2">
                  <li>Tellimused alates 150€ Eesti piires</li>
                  <li>Ühele tarneaadressile</li>
                  <li>Töötama tööpäevadel</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-canvas px-5 py-4">
                <h4 className="font-semibold text-ink">Lisatasud</h4>
                <ul className="mt-2">
                  <li>Kiirendatud tarne</li>
                  <li>Mitme tarneaadressi korral</li>
                  <li>Rahvusvahelised saadetised</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2>7. Kvaliteedikontroll ja vastutus</h2>
            <p>Leatex OÜ vastutab tarnitud toodete kvaliteedi eest ja tagab, et:</p>
            <ul>
              <li>Tooted vastavad kinnitatud spetsifikatsioonidele</li>
              <li>Trükikvaliteet vastab tööstuse standarditele</li>
              <li>Materjalid on uued ja defektivabad</li>
              <li>Pakendamine tagab kauba turvalisuse transpordil</li>
            </ul>
          </section>

          <section>
            <h2>8. Reklamatsioonid ja puudused</h2>
            <div className="mt-3 rounded-2xl border border-line bg-accent-soft px-5 py-4">
              <p className="font-semibold text-ink">Oluline</p>
              <p className="mt-1 text-sm text-ink-soft">
                Kauba vastuvõtmisel tuleb koheselt kontrollida tarnitud kogust ja kvaliteeti.
                Reklamatsioonid tuleb esitada 48 tunni jooksul kauba kättesaamisest.
              </p>
            </div>
            <p>Õigustatud reklamatsiooni korral kohustume:</p>
            <ul>
              <li>Asendama defektsed tooted uutega</li>
              <li>Hüvitama tekkinud kahjud kokkuleppel</li>
              <li>Võtma enda kanda transportkulud</li>
            </ul>
          </section>

          <section>
            <h2>9. Kliendi kohustused</h2>
            <p>Klient kohustub:</p>
            <ul>
              <li>Esitama õiged ja täpsed disainifailid sobivas vormingus (vähemalt 300 DPI)</li>
              <li>Kinnitama kõik detailid enne tootmise alustamist</li>
              <li>Tasuma arved kokkulepitud tähtajaks</li>
              <li>Vastuvõtma tellitud kauba tarnelepingu kohaselt</li>
              <li>Kontrollima kauba vastavust ja kvaliteeti kättesaamise hetkel</li>
            </ul>
          </section>

          <section>
            <h2>10. Muudatused ja tühistamised</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-canvas px-5 py-4">
                <h4 className="font-semibold text-ink">Enne tootmist</h4>
                <p className="mt-2 text-sm">
                  Tellimust saab muuta või tühistada tasuta kuni tootmise alguseni.
                  Juba tehtud disainitöö eest võidakse küsida hüvitist.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-canvas px-5 py-4">
                <h4 className="font-semibold text-ink">Pärast tootmise algust</h4>
                <p className="mt-2 text-sm">
                  Tellimuse tühistamine või oluline muutmine ei ole võimalik.
                  Klient on kohustatud tellitud kauba vastu võtma.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2>11. Vaidluste lahendamine</h2>
            <p>
              Kõik vaidlused püütakse lahendada läbirääkimiste teel. Kui kokkulepe
              ei ole võimalik, lahendatakse vaidlused Eesti Vabariigi seadusandluse
              alusel Harju Maakohtus.
            </p>
          </section>

          <section>
            <h2>12. Lõppsätted</h2>
            <ul>
              <li>Need tingimused kehtivad kuni nende muutmiseni</li>
              <li>Muudatustest teavitame klientide 14 päeva ette</li>
              <li>Kui mõni tingimus osutub kehtetuks, jäävad ülejäänud tingimused kehtima</li>
              <li>Tingimused on koostatud vastavalt Eesti Vabariigi seadusandlusele</li>
            </ul>
          </section>

          <section>
            <h2>Kontakt küsimuste korral</h2>
            <div className="mt-3 rounded-2xl border border-line bg-canvas px-5 py-4">
              <p><strong>Leatex OÜ</strong></p>
              <p>
                E-post:{" "}
                <a href="mailto:pavel@leatex.ee" className="font-medium text-accent hover:text-accent-hover">
                  pavel@leatex.ee
                </a>
              </p>
              <p className="mt-2 text-sm">
                Oleme alati valmis selgitama tingimusi ja leidma parimaid lahendusi
                teie projektide jaoks.
              </p>
            </div>
          </section>

          <p className="!mt-10 border-t border-line pt-6 text-sm text-muted">
            Tingimused kehtivad alates: {new Date().toLocaleDateString('et-EE')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Ostutingimused;
