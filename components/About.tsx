"use client";

import { useTranslations } from "next-intl";
import { GraduationCap, Languages as LanguagesIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Card } from "@/components/ui/card";
import { education, languages, profile } from "@/lib/data";
import type {
  LanguageItem,
  TranslatedEducation,
} from "@/lib/types";

export default function About() {
  const t = useTranslations("About");

  // Translation fallback helper
  const getTranslation = (key: string, fallback: string): string => {
    return t.has(key) ? t(key) : fallback;
  };

  // Education translations
  const translatedEducation = t.has("education")
    ? (t.raw("education") as Partial<TranslatedEducation>)
    : undefined;

  // Languages translations
  const translatedLanguages = t.has("languages.items")
    ? (t.raw("languages.items") as LanguageItem[])
    : undefined;

  const languageItems = Array.isArray(translatedLanguages)
    ? translatedLanguages
    : languages;

  const educationTitle =
    translatedEducation?.title ||
    getTranslation("education.title", "Education");

  const educationSchool =
    translatedEducation?.school || education.school;

  const educationDegree =
    translatedEducation?.degree || education.degree;

  const educationDates =
    translatedEducation?.dates || education.dates;

  const languagesTitle = getTranslation(
    "languages.title",
    "Languages"
  );

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-6xl px-6 py-28"
    >
      <Reveal className="mb-12 flex items-center gap-4">
        <span
          aria-hidden="true"
          className="font-mono text-base text-accent"
        >
          01
        </span>

        <h2
          id="about-title"
          className="text-2xl font-semibold text-foreground sm:text-3xl"
        >
          {getTranslation("title", "About")}
        </h2>

        <span
          aria-hidden="true"
          className="h-px flex-1 bg-border"
        />
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-5">
        {/* About Content */}
        <Reveal className="space-y-6 md:col-span-3">
          <p className="text-base leading-8 text-muted-foreground">
            {getTranslation("summary", profile.summary)}
          </p>

          <p className="text-base leading-8 text-muted-foreground">
            {getTranslation("description", profile.heroBio)}
          </p>
        </Reveal>

        {/* Education & Languages */}
        <Reveal delay={0.1} className="space-y-6 md:col-span-2">
          {/* Education Card */}
          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2 text-accent-pale">
              <GraduationCap
                size={18}
                aria-hidden="true"
              />

              <h3 className="text-base font-medium">
                {educationTitle}
              </h3>
            </div>

            <p className="text-base font-semibold text-foreground">
              {educationSchool}
            </p>

            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {educationDegree}
            </p>

            <p className="mt-3 font-mono text-xs text-muted-foreground/70">
              {educationDates}
            </p>
          </Card>

          {/* Languages Card */}
          <Card className="p-5">
            <div className="mb-4 flex items-center gap-2 text-accent-pale">
              <LanguagesIcon
                size={18}
                aria-hidden="true"
              />

              <h3 className="text-base font-medium">
                {languagesTitle}
              </h3>
            </div>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm sm:text-base">
              {languageItems.map((language) => (
                <li
                  key={language.name}
                  className="min-w-0"
                >
                  <span className="block text-muted-foreground">
                    {language.name}
                  </span>

                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground/70">
                    {language.level}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}