'use client'

import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Breadcrumb from "@/components/ui/Breadcrumb";

// Icon components (simple SVG icons to avoid lucide-react dependency)
const CheckCircle = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Users = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
  </svg>
);

const Globe = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
  </svg>
);

const Heart = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const Star = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const ThumbsUp = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V18m-7-8a2 2 0 01-2-2V5a2 2 0 012-2h2.343M11 7.5V5a2 2 0 012-2h2.343M11 7.5l-2.343 2.343M11 7.5l2.343 2.343" />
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

const Meist: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [header, setHeader] = useState("");
  const [description, setDescription] = useState("");
  const [stats, setStats] = useState<{ value: string; label: string }[]>([]);
  const [promises, setPromises] = useState<{ icon: string; title: string; text: string }[]>([]);
  const [promisesTitle, setPromisesTitle] = useState("");
  const [promisesSubtitle, setPromisesSubtitle] = useState("");
  const [ctaTitle, setCtaTitle] = useState("");
  const [ctaText, setCtaText] = useState("");
  const [ctaButton, setCtaButton] = useState("");
  const [missionTitle, setMissionTitle] = useState("");
  const [missionTexts, setMissionTexts] = useState<string[]>([]);
  const [headerHighlight, setHeaderHighlight] = useState("");

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("website_content")
        .select("key, value")
        .eq("page", "meist");
      
      if (data) {
        setHeader(data.find((row: any) => row.key === "meist_header")?.value || "");
        setDescription(data.find((row: any) => row.key === "meist_description")?.value || "");
        setPromisesTitle(data.find((row: any) => row.key === "meist_promises_title")?.value || "");
        setPromisesSubtitle(data.find((row: any) => row.key === "meist_promises_subtitle")?.value || "");
        setCtaTitle(data.find((row: any) => row.key === "meist_cta_title")?.value || "");
        setCtaText(data.find((row: any) => row.key === "meist_cta_text")?.value || "");
        setCtaButton(data.find((row: any) => row.key === "meist_cta_button")?.value || "");
        
        // Stats
        const statArr = [];
        for (let i = 1; i <= 6; i++) {
          const value = data.find((row: any) => row.key === `meist_stat_${i}_value`)?.value || "";
          const label = data.find((row: any) => row.key === `meist_stat_${i}_label`)?.value || "";
          if (value || label) statArr.push({ value, label });
        }
        setStats(statArr);
        
        // Promises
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
  }, []);

  if (loading || !header) {
    return <div className="py-32 text-center text-gray-500">Laadimine...</div>;
  }

  // Highlight logic for header
  let headerNode: React.ReactNode = header;
  if (header && headerHighlight) {
    const idx = header.toLowerCase().indexOf(headerHighlight.toLowerCase());
    if (idx !== -1) {
      headerNode = <>
        {header.slice(0, idx)}
        <span className="text-[#ea384c]">{header.slice(idx, idx + headerHighlight.length)}</span>
        {header.slice(idx + headerHighlight.length)}
      </>;
    }
  }

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="mb-6">
          <Breadcrumb />
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6">
              {headerNode}
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {stats.length > 0 && (
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white rounded-3xl">
                  <div className="p-8 text-center bg-white hover:bg-[#ea384c] transition-colors duration-300 rounded-3xl">
                    <div className="text-5xl font-bold text-gray-900 group-hover:text-white mb-2 transition-colors duration-300">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 group-hover:text-white text-lg uppercase tracking-wide font-medium transition-colors duration-300">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Guarantees Section (Promises) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{promisesTitle}</h2>
            <div className="w-24 h-1 bg-[#ea384c] mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {promisesSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {promises.map((promise, index) => {
              const IconComponent = ICON_MAP[promise.icon] || CheckCircle;
              return (
                <div key={index} className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full bg-white rounded-3xl">
                  <div className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-[#ea384c] rounded-xl flex items-center justify-center flex-shrink-0">
                        <IconComponent />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#ea384c] transition-colors">
                          {promise.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {promise.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Section (dynamic) */}
      {missionTitle && missionTexts.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="border-0 shadow-xl bg-white rounded-3xl">
              <div className="p-12">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-[#ea384c] rounded-xl flex items-center justify-center mr-4">
                    <Heart />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">{missionTitle}</h2>
                </div>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  {missionTexts.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section (dynamic) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {ctaTitle}
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              {ctaText}
            </p>
            <a 
              href="/kontakt" 
              className="inline-block bg-[#ea384c] hover:bg-[#d32f3f] text-white px-8 py-3 text-lg font-medium rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105"
            >
              {ctaButton}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Meist;
