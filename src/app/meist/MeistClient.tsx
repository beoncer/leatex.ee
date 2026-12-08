'use client'

import React, { useEffect, useState } from "react";
import { SITE_URL, absolutePageUrl } from '@/lib/site'
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import WorkingBreadcrumb from "@/components/ui/WorkingBreadcrumb";
import PageShell, { PageHero } from "@/components/ui/PageShell";
import { getFiUi, hrefPath, isLocalizedMarket } from "@/lib/market";

const CheckCircle = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Users = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
  </svg>
);

const Globe = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
  </svg>
);

const Heart = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const Star = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const ThumbsUp = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V18m-7-8a2 2 0 01-2-2V5a2 2 0 012-2h2.343M11 7.5V5a2 2 0 012-2h2.343M11 7.5l-2.343 2.343M11 7.5l2.343 2.343" />
  </svg>
);

const ICON_MAP: Record<string, React.ElementType> = {
  check: CheckCircle,
  user: Users,
  heart: Heart,
  globe: Globe,
  star: Star,
  "thumbs-up": ThumbsUp,
};

type MeistInitialData = {
  header: string
  headerHighlight: string
  description: string
  stats: { value: string; label: string }[]
  promises: { icon: string; title: string; text: string }[]
  promisesTitle: string
  promisesSubtitle: string
  ctaTitle: string
  ctaText: string
  ctaButton: string
  missionTitle: string
  missionTexts: string[]
}

const Meist: React.FC<{ initialData?: MeistInitialData }> = ({ initialData }) => {
  const [loading, setLoading] = useState(!initialData);
  const [header, setHeader] = useState(initialData?.header || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [stats, setStats] = useState<{ value: string; label: string }[]>(initialData?.stats || []);
  const [promises, setPromises] = useState<{ icon: string; title: string; text: string }[]>(initialData?.promises || []);
  const [promisesTitle, setPromisesTitle] = useState(initialData?.promisesTitle || "");
  const [promisesSubtitle, setPromisesSubtitle] = useState(initialData?.promisesSubtitle || "");
  const [ctaTitle, setCtaTitle] = useState(initialData?.ctaTitle || "");
  const [ctaText, setCtaText] = useState(initialData?.ctaText || "");
  const [ctaButton, setCtaButton] = useState(initialData?.ctaButton || "");
  const [missionTitle, setMissionTitle] = useState(initialData?.missionTitle || "");
  const [missionTexts, setMissionTexts] = useState<string[]>(initialData?.missionTexts || []);
  const [headerHighlight, setHeaderHighlight] = useState(initialData?.headerHighlight || "");

  useEffect(() => {
    if (initialData) {
      setLoading(false);
      return;
    }

    const fetchContent = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("website_content")
        .select("key, value")
        .eq("page", "meist");

      if (data) {
        setHeader(
          data.find((row: any) => row.key === "meist_header")?.value ||
            (isLocalizedMarket() ? getFiUi().aboutPage.headerFallback : "Meist")
        );
        setDescription(data.find((row: any) => row.key === "meist_description")?.value || "");
        setPromisesTitle(data.find((row: any) => row.key === "meist_promises_title")?.value || "");
        setPromisesSubtitle(data.find((row: any) => row.key === "meist_promises_subtitle")?.value || "");
        setCtaTitle(data.find((row: any) => row.key === "meist_cta_title")?.value || "");
        setCtaText(data.find((row: any) => row.key === "meist_cta_text")?.value || "");
        setCtaButton(data.find((row: any) => row.key === "meist_cta_button")?.value || "");

        const statArr = [];
        for (let i = 1; i <= 6; i++) {
          const value = data.find((row: any) => row.key === `meist_stat_${i}_value`)?.value || "";
          const label = data.find((row: any) => row.key === `meist_stat_${i}_label`)?.value || "";
          if (value || label) statArr.push({ value, label });
        }
        setStats(statArr);

        const promiseArr = [];
        for (let i = 1; i <= 6; i++) {
          const icon = data.find((row: any) => row.key === `meist_promise_${i}_icon`)?.value || "check";
          const title = data.find((row: any) => row.key === `meist_promise_${i}_title`)?.value || "";
          const text = data.find((row: any) => row.key === `meist_promise_${i}_text`)?.value || "";
          if (title || text) promiseArr.push({ icon, title, text });
        }
        setPromises(promiseArr);

        setMissionTitle(data.find((row: any) => row.key === "meist_mission_title")?.value || "");
        const missionArr = [];
        for (let i = 1; i <= 3; i++) {
          const text = data.find((row: any) => row.key === `meist_mission_text_${i}`)?.value || "";
          if (text) missionArr.push(text);
        }
        setMissionTexts(missionArr);
        setHeaderHighlight(data.find((row: any) => row.key === "meist_header_highlight")?.value || "");
      }
      setLoading(false);
    };
    fetchContent();
  }, [initialData]);

  if (loading || !header) {
    return (
      <PageShell>
        <p className="py-20 text-center text-muted">
          {isLocalizedMarket() ? getFiUi().common.loading : "Laadimine..."}
        </p>
      </PageShell>
    );
  }

  let headerNode: React.ReactNode = header;
  if (header && headerHighlight) {
    const idx = header.toLowerCase().indexOf(headerHighlight.toLowerCase());
    if (idx !== -1) {
      headerNode = (
        <>
          {header.slice(0, idx)}
          <span className="text-accent">{header.slice(idx, idx + headerHighlight.length)}</span>
          {header.slice(idx + headerHighlight.length)}
        </>
      );
    }
  }

  return (
    <PageShell>
      <WorkingBreadcrumb
        items={[
          { name: isLocalizedMarket() ? getFiUi().common.breadcrumbHome : "Avaleht", url: SITE_URL },
          { name: isLocalizedMarket() ? getFiUi().aboutPage.breadcrumb : "Meist", url: absolutePageUrl('/meist') },
        ]}
      />

      <PageHero
        eyebrow={isLocalizedMarket() ? getFiUi().aboutPage.eyebrow : "Meist"}
        title={headerNode}
        description={description}
      />

      {stats.length > 0 && (
        <section className="mb-12 md:mb-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-5">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-2xl border border-line bg-canvas px-5 py-6 text-center"
              >
                <div className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wide text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mb-12 md:mb-14">
        <p className="section-eyebrow">
          {isLocalizedMarket() ? getFiUi().aboutPage.promisesEyebrow : "Lubadused"}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {promisesTitle}
        </h2>
        {promisesSubtitle ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            {promisesSubtitle}
          </p>
        ) : null}

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {promises.map((promise, index) => {
            const IconComponent = ICON_MAP[promise.icon] || CheckCircle;
            return (
              <div
                key={index}
                className="rounded-2xl border border-line bg-white p-5 md:p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <span className="sr-only">{index + 1}</span>
                    <IconComponent />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-ink">{promise.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{promise.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {missionTitle && missionTexts.length > 0 && (
        <section className="mb-12 rounded-3xl border border-line bg-canvas px-5 py-8 md:mb-14 md:px-8 md:py-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Heart />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {missionTitle}
            </h2>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            {missionTexts.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-3xl border border-line bg-canvas px-6 py-10 text-center md:px-8 md:py-12">
        <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">{ctaTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
          {ctaText}
        </p>
        <Link href={hrefPath("/kontakt")} className="btn-primary mt-6 inline-flex">
          {ctaButton}
        </Link>
      </section>
    </PageShell>
  );
};

export default Meist;
