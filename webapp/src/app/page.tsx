"use client";

import { useMemo, useState } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SectionBlocks } from "@/components/section-blocks";
import {
  type LanguageKey,
  sections,
} from "@/content/sections";

const heroCopy: Record<
  LanguageKey,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    cta: string;
  }
> = {
  en: {
    eyebrow: "Nourish Nexus Platform",
    title: "Enterprise LMS + ERP + CRM + AI for Humanitarian Education",
    subtitle:
      "Built for Sudan and the world — inclusive, resilient, and impact-driven.",
    description:
      "Deliver adaptive journeys, protect vulnerable learners, and align donors, ministries, and employers through a single trusted operating system.",
    cta: "Download Solution Blueprint",
  },
  ar: {
    eyebrow: "منصة نورِش نيكسس",
    title: "منظومة تعلم وإدارة موارد وعلاقات وذكاء اصطناعي للعمل الإنساني",
    subtitle:
      "مصممة للسودان والعالم — شاملة، مرنة، ومحركة للأثر.",
    description:
      "قدّم مسارات تعلم تكيفية، واحمِ المتعلمين المستضعفين، ووحّد المانحين والوزارات وأصحاب العمل عبر نظام تشغيلي موثوق.",
    cta: "تنزيل المخطط التفصيلي",
  },
};

const metricsCopy = {
  en: [
    { label: "Learners Served", value: "1.2M+", description: "Across 18 states and diaspora communities with inclusive pathways." },
    { label: "Uptime Target", value: "99.95%", description: "Multi-region Kubernetes clusters with automated failover and chaos drills." },
    { label: "AI Oversight", value: "Human-in-loop", description: "Ethics council approval for sensitive interventions and RAG safeguards." },
  ],
  ar: [
    { label: "المتعلمون المستفيدون", value: "1.2M+", description: "في 18 ولاية ومجتمعات المهجر ضمن مسارات شاملة للجميع." },
    { label: "مستوى توافر الخدمة", value: "99.95%", description: "عناقيد Kubernetes متعددة المناطق مع تحويل تلقائي وتمارين مرونة." },
    { label: "حوكمة الذكاء الاصطناعي", value: "إشراف بشري", description: "موافقة مجلس أخلاقيات للتدخلات الحساسة وحماية لمسارات RAG." },
  ],
} satisfies Record<LanguageKey, { label: string; value: string; description: string }[]>;

const tocLabel: Record<LanguageKey, string> = {
  en: "Table of Contents",
  ar: "جدول المحتويات",
};

export default function HomePage() {
  const [language, setLanguage] = useState<LanguageKey>("en");
  const isRtl = language === "ar";

  const metricCards = useMemo(() => metricsCopy[language], [language]);

  return (
    <main
      className={`mx-auto flex min-h-screen max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:px-10 ${
        isRtl ? "items-end" : ""
      }`}
    >
      <header className="glass-panel relative overflow-hidden rounded-3xl px-6 py-10 shadow-xl sm:px-10">
        <div
          className={`flex flex-col gap-6 ${isRtl ? "text-right" : "text-left"}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              {heroCopy[language].eyebrow}
            </span>
            <LanguageSwitcher language={language} onChange={setLanguage} />
          </div>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-3xl font-bold leading-tight text-dusk sm:text-4xl md:text-5xl">
              {heroCopy[language].title}
            </h1>
            <p className="max-w-2xl text-xl font-semibold text-primary">
              {heroCopy[language].subtitle}
            </p>
            <p className="max-w-3xl text-lg text-gray-700">
              {heroCopy[language].description}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {metricCards.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-primary/20 bg-white/80 p-5 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {metric.label}
                </p>
                <p className="text-2xl font-bold text-dusk">{metric.value}</p>
                <p className="mt-2 text-sm text-gray-600">{metric.description}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary/90"
          >
            {heroCopy[language].cta}
          </button>
        </div>
      </header>

      <div className="flex flex-col gap-10 lg:flex-row">
        <aside
          className={`glass-panel h-max rounded-2xl p-6 shadow-md lg:sticky lg:top-10 lg:w-64 ${
            isRtl ? "text-right" : "text-left"
          }`}
        >
          <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
            {tocLabel[language]}
          </h2>
          <nav className="mt-4 space-y-3 text-sm text-gray-700">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex items-center gap-2 rounded-xl border border-transparent px-3 py-2 transition hover:border-primary/30 hover:bg-primary/5"
              >
                <span className="text-lg">{section.icon}</span>
                <span className="font-medium">
                  {section.title[language] ?? section.title.en}
                </span>
              </a>
            ))}
          </nav>
        </aside>

        <section
          className={`flex-1 space-y-10 ${isRtl ? "text-right" : "text-left"}`}
        >
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="glass-panel scroll-mt-24 space-y-4 rounded-3xl border border-primary/15 bg-white/80 p-6 shadow-lg"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl" aria-hidden>
                  {section.icon}
                </span>
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-dusk">
                    {section.title[language] ?? section.title.en}
                  </h3>
                  <p className="text-base text-gray-600">
                    {section.headline[language] ?? section.headline.en}
                  </p>
                </div>
              </div>
              <SectionBlocks
                blocks={section.blocks}
                language={language}
                isRtl={isRtl}
              />
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
