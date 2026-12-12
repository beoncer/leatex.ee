'use client'

import React, { useState, useEffect } from "react";
import { SITE_URL, absolutePageUrl } from '@/lib/site'
import { supabase } from "@/lib/supabase";
import WorkingBreadcrumb from "@/components/ui/WorkingBreadcrumb";
import PageShell, { PageHero } from "@/components/ui/PageShell";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import FileUploadField from "@/components/ui/FileUploadField";
import {
  cmsValue,
  getFiUi,
  hrefPath,
  isLocalizedMarket,
  localizeContentRows,
  marketPick,
} from '@/lib/market'


const MailIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MapPinIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

type ContactInitialData = {
  header: string
  headerHighlight: string
  description: string
  email: string
  phone: string
  address: string
  formTitle: string
  mapUrl: string
}

const Contact = ({ initialData }: { initialData?: ContactInitialData }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [header, setHeader] = useState(initialData?.header || (isLocalizedMarket() ? getFiUi().nav.contact : "Kontakt"));
  const [headerHighlight, setHeaderHighlight] = useState(initialData?.headerHighlight || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [email, setEmail] = useState(initialData?.email || "pavel@leatex.ee");
  const [phone, setPhone] = useState(initialData?.phone || "+37259197172");
  const [address, setAddress] = useState(
    initialData?.address || "Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald"
  );
  const [formTitle, setFormTitle] = useState(initialData?.formTitle || (isLocalizedMarket() ? getFiUi().contactForm.sendMessage : "Saada sõnum"));
  const [mapUrl, setMapUrl] = useState(initialData?.mapUrl || "");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [successMessage, setSuccessMessage] = useState("");


  useEffect(() => {
    const localized = isLocalizedMarket()
    const ui = localized ? getFiUi() : null
    const descriptionFallback = marketPick(
      'Võta meiega ühendust ja küsi pakkumist kvaliteetsetele kottidele ja pakenditele.',
      'Tarvitsetko hintatarjouksen, lisätietoja tuotteista tai yksilöllisen ratkaisun? Tiimimme vastaa nopeasti ja auttaa mielellään.',
      'Behöver du en offert, mer information om produkterna eller en skräddarsydd lösning? Vårt team svarar snabbt och hjälper gärna.',
      'Har du brug for et tilbud, flere oplysninger om produkterne eller en skræddersyet løsning? Vores team svarer hurtigt og hjælper gerne.',
      'Brauchen Sie ein Angebot, mehr Informationen zu den Produkten oder eine individuelle Lösung? Unser Team antwortet schnell und hilft gerne.',
      'Besoin d’un devis, de plus d’informations sur les produits ou d’une solution sur mesure ? Notre équipe répond rapidement et vous aide volontiers.',
      'Brauchen Sie ein Angebot, mehr Informationen zu den Produkten oder eine individuelle Lösung? Unser Team antwortet schnell und hilft gerne.',
      'Heeft u een offerte, meer productinformatie of een oplossing op maat nodig? Ons team reageert snel en helpt u graag.'
    )

    if (initialData && localized) {
      setHeader(cmsValue('contact', 'contact_header', '') || initialData.header || ui!.nav.contact)
      setHeaderHighlight(cmsValue('contact', 'contact_header_highlight', '') || initialData.headerHighlight || '')
      setDescription(cmsValue('contact', 'contact_description', '') || initialData.description || descriptionFallback)
      setEmail(cmsValue('contact', 'contact_email', '') || initialData.email || 'pavel@leatex.ee')
      setPhone(cmsValue('contact', 'contact_phone', '') || initialData.phone || '+37259197172')
      setAddress(
        cmsValue('contact', 'contact_address', '') ||
          initialData.address ||
          'Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald'
      )
      setFormTitle(
        cmsValue('contact', 'contact_form_title', '') || initialData.formTitle || ui!.contactForm.sendMessage
      )
      setMapUrl(cmsValue('contact', 'contact_map_url', '') || initialData.mapUrl || '')
      return
    }

    if (initialData) return

    const fetchContent = async () => {
      const { data } = await supabase
        .from('website_content')
        .select('key, value')
        .eq('page', 'contact')

      const fromDb = (key: string) => data?.find((row) => row.key === key)?.value || ''

      if (localized) {
        setHeader(cmsValue('contact', 'contact_header', '') || ui!.nav.contact)
        setHeaderHighlight(cmsValue('contact', 'contact_header_highlight', ''))
        setDescription(cmsValue('contact', 'contact_description', '') || descriptionFallback)
        setEmail(cmsValue('contact', 'contact_email', '') || 'pavel@leatex.ee')
        setPhone(cmsValue('contact', 'contact_phone', '') || '+37259197172')
        setAddress(
          cmsValue('contact', 'contact_address', '') ||
            'Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald'
        )
        setFormTitle(cmsValue('contact', 'contact_form_title', '') || ui!.contactForm.sendMessage)
        setMapUrl(cmsValue('contact', 'contact_map_url', ''))
      } else if (data) {
        setHeader(fromDb('contact_header') || 'Kontakt')
        setHeaderHighlight(fromDb('contact_header_highlight'))
        setDescription(fromDb('contact_description') || descriptionFallback)
        setEmail(fromDb('contact_email') || 'pavel@leatex.ee')
        setPhone(fromDb('contact_phone') || '+37259197172')
        setAddress(fromDb('contact_address') || 'Lillemäe tee 1, box 8, 76906 Rannamõisa küla, Harku vald')
        setFormTitle(fromDb('contact_form_title') || 'Saada sõnum')
        setMapUrl(fromDb('contact_map_url'))
      }
    }
    fetchContent()
  }, [initialData]);

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name || formData.name.length < 2) {
      newErrors.name = isLocalizedMarket() ? getFiUi().contactForm.nameError : "Nimi peab olema vähemalt 2 tähemärki pikk.";
    }

    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = isLocalizedMarket() ? getFiUi().contactForm.emailError : "Palun sisestage korrektne e-posti aadress.";
    }

    if (!formData.phone || formData.phone.length < 5) {
      newErrors.phone = isLocalizedMarket() ? getFiUi().contactForm.phoneError : "Palun sisestage korrektne telefoninumber.";
    }

    if (!formData.message || formData.message.length < 10) {
      newErrors.message = isLocalizedMarket() ? getFiUi().contactForm.messageError : "Sõnum peab olema vähemalt 10 tähemärki pikk.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const body = new FormData();
      body.append('type', 'contact');
      body.append(
        'payload',
        JSON.stringify({
          ...formData,
          sourcePage: window.location.href,
        })
      );
      files.forEach((file) => body.append('files', file));

      const response = await fetch('/api/inquiry', {
        method: 'POST',
        body,
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMessage(isLocalizedMarket() ? getFiUi().contactForm.success : "Sõnum saadetud! Täname teiega ühenduse võtmise eest. Vastame teile peagi.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
        setFiles([]);

        setTimeout(() => {
          setSuccessMessage("");
        }, 5000);
      } else {
        throw new Error(result.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setErrors({
        general:
          error instanceof Error && error.message
            ? error.message
            : isLocalizedMarket() ? getFiUi().contactForm.error : 'Sõnumi saatmine ebaõnnestus. Palun proovige uuesti.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const titleNode =
    headerHighlight && header.includes(headerHighlight) ? (
      <>
        {header.split(headerHighlight)[0]}
        <span className="text-accent">{headerHighlight}</span>
        {header.split(headerHighlight)[1]}
      </>
    ) : (
      header || (isLocalizedMarket() ? getFiUi().nav.contact : "Kontakt")
    );

  const contactRows = [
    { label: isLocalizedMarket() ? getFiUi().contactForm.labelEmail : "E-post", value: email, icon: <MailIcon />, href: email ? `mailto:${email}` : undefined },
    { label: isLocalizedMarket() ? getFiUi().contactForm.labelPhone : "Telefon", value: phone, icon: <PhoneIcon />, href: phone ? `tel:${phone.replace(/\s/g, "")}` : undefined },
    { label: isLocalizedMarket() ? getFiUi().contactForm.labelAddress : "Aadress", value: address, icon: <MapPinIcon /> },
  ];

  return (
    <PageShell>
      <LocalBusinessSchema
        businessHours={[
          { dayOfWeek: "Monday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Tuesday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Wednesday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Thursday", opens: "09:00", closes: "17:00" },
          { dayOfWeek: "Friday", opens: "09:00", closes: "17:00" }
        ]}
        serviceArea={["Harju maakond", "Tallinn", "Eesti"]}
      />

      <WorkingBreadcrumb
        items={[
          { name: isLocalizedMarket() ? getFiUi().common.breadcrumbHome : "Avaleht", url: SITE_URL },
          { name: isLocalizedMarket() ? getFiUi().nav.contact : "Kontakt", url: absolutePageUrl('/kontakt') },
        ]}
      />

      <PageHero eyebrow={isLocalizedMarket() ? getFiUi().contactForm.eyebrow : "Kontakt"} title={titleNode} description={description} />

      <div className="overflow-hidden rounded-3xl border border-line bg-canvas/80">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          <aside className="border-b border-line bg-white/70 p-6 md:p-8 lg:col-span-2 lg:border-b-0 lg:border-r">
            <p className="section-eyebrow">
              {isLocalizedMarket() ? getFiUi().contactForm.detailsEyebrow : "Andmed"}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink">
              {isLocalizedMarket() ? getFiUi().contactForm.detailsTitle : "Võta ühendust"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {isLocalizedMarket()
                ? getFiUi().contactForm.detailsBody
                : "Vastame tööpäeviti tavaliselt ühe tööpäeva jooksul."}
            </p>

            <ul className="mt-8 space-y-4">
              {contactRows.map((row) => (
                <li
                  key={row.label}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-white/80 px-4 py-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    {row.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">{row.label}</p>
                    {row.href && row.value ? (
                      <a href={row.href} className="mt-0.5 block break-words text-sm font-medium text-ink hover:text-accent">
                        {row.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 break-words text-sm font-medium text-ink">{row.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <div className="p-6 md:p-8 lg:col-span-3">
            <h2 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">
              {formTitle || (isLocalizedMarket() ? getFiUi().contactForm.sendMessage : "Saada sõnum")}
            </h2>

            {successMessage && (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                {successMessage}
              </div>
            )}

            {errors.general && (
              <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">{isLocalizedMarket() ? getFiUi().contactForm.name : "Nimi *"}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={isLocalizedMarket() ? getFiUi().contactForm.namePlaceholder : "Teie nimi"}
                    className={`field-input ${errors.name ? "border-red-400" : ""}`}
                  />
                  {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="field-label">
                    {isLocalizedMarket() ? getFiUi().contactForm.email : "E-post *"}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={isLocalizedMarket() ? getFiUi().contactForm.emailPlaceholder : "teie@email.ee"}
                    className={`field-input ${errors.email ? "border-red-400" : ""}`}
                  />
                  {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="field-label">
                  {isLocalizedMarket() ? getFiUi().contactForm.phone : "Telefon *"}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={isLocalizedMarket() ? getFiUi().contactForm.phonePlaceholder : "+372 ..."}
                  className={`field-input ${errors.phone ? "border-red-400" : ""}`}
                />
                {errors.phone && <p className="mt-1.5 text-sm text-red-600">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="message" className="field-label">{isLocalizedMarket() ? getFiUi().contactForm.message : "Sõnum *"}</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={isLocalizedMarket() ? getFiUi().contactForm.messagePlaceholder : "Kuidas saame teid aidata?"}
                  rows={6}
                  className={`field-input min-h-[9rem] resize-y ${errors.message ? "border-red-400" : ""}`}
                />
                {errors.message && <p className="mt-1.5 text-sm text-red-600">{errors.message}</p>}
              </div>

              <FileUploadField
                files={files}
                onChange={setFiles}
                error={errors.files}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {isSubmitting ? (isLocalizedMarket() ? getFiUi().contactForm.sending : "Saadan...") : (isLocalizedMarket() ? getFiUi().contactForm.sendMessage : "Saada sõnum")}
              </button>
            </form>
          </div>
        </div>
      </div>

      {mapUrl && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-line md:mt-10">
          <div className="h-[280px] bg-canvas md:h-[380px]">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="leatex.ee location"
              className="h-full w-full"
            />
          </div>
        </div>
      )}
    </PageShell>
  );
};

export default Contact;
