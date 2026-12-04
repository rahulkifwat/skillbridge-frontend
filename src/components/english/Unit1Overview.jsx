"use client";

import Link from "next/link";
import Container from "@/components/common/Container";
import { useLanguage } from "@/context/LanguageContext";
import {
  CLASS_ACTIVITIES,
  COURSE_COPY,
  LESSON_VIDEO_SKILLS,
  UNIT_1_LESSONS,
  unit1VideoCode,
  unit1VideoSrc,
} from "@/data/englishCourse";

const VIDEO_PENDING = { en: "Video pending production", es: "Video pendiente de producción" };

const ACCENT = "var(--color-academy-english)";

export default function Unit1Overview() {
  const { locale } = useLanguage();
  const copy = COURSE_COPY[locale] || COURSE_COPY.en;

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: ACCENT }}>
              {copy.eyebrow}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">{copy.title}</h1>
            <p className="text-lg leading-relaxed text-body">{copy.lead}</p>
          </div>
        </Container>
      </section>

      <Container className="mt-12 space-y-12">
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-heading">{copy.howTitle}</h2>
          <p className="text-base leading-relaxed text-body">{copy.how}</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-heading">{copy.lessonsTitle}</h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {UNIT_1_LESSONS.map((lesson) => (
              <li key={lesson.number} className="rounded-2xl border border-border bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: ACCENT }}>
                  {copy.lessonLabel} {lesson.number}
                </p>
                <h3 className="mt-1 font-semibold text-heading">{lesson.title}</h3>
                <p className="mt-2 text-sm text-muted">{copy.contentPending}</p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Videos</p>
                <ul className="mt-2 space-y-2">
                  {LESSON_VIDEO_SKILLS.map((skill) => {
                    const code = unit1VideoCode(lesson.number, skill.suffix);
                    const src = unit1VideoSrc(code);
                    return (
                      <li key={code} className="text-sm text-body">
                        <span className="font-medium text-heading">{skill.label}</span>{" "}
                        <span className="text-xs text-muted">({code})</span>
                        {src ? (
                          <video className="mt-2 aspect-video w-full rounded-lg bg-black" src={src} controls preload="metadata" playsInline aria-label={`${skill.label} · ${code}`} />
                        ) : (
                          <p className="mt-1 rounded-lg border border-dashed border-border bg-surface px-3 py-2 text-xs text-muted">
                            {VIDEO_PENDING[locale === "es" ? "es" : "en"]}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Activities</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {lesson.activities.map((activity) => (
                    <li key={activity} className="rounded-lg bg-surface px-3 py-1.5 text-xs text-body">
                      {activity}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">{copy.classesLabel}</p>
                <ul className="mt-2 flex gap-2">
                  {[1, 2, 3].map((n) => (
                    <li key={n} className="rounded-lg border border-border px-3 py-1.5 text-sm text-body">
                      {copy.classLabel} {n}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-heading">{copy.classLabel} 1–3</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((classNumber) => {
              const activities = CLASS_ACTIVITIES[classNumber];
              const total = activities.reduce((sum, item) => sum + item.minutes, 0);
              return (
                <div key={classNumber} className="rounded-2xl border border-border bg-white p-6">
                  <p className="font-semibold text-heading">
                    {copy.classLabel} {classNumber}
                  </p>
                  <p className="text-xs text-muted">
                    {total} {copy.minutes}
                  </p>
                  <ol className="mt-4 space-y-2 text-sm text-body">
                    {activities.map((item) => (
                      <li key={item.en} className="flex justify-between gap-3">
                        <span>{locale === "es" ? item.es : item.en}</span>
                        <span className="shrink-0 text-muted">
                          {item.minutes} {copy.minutes}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-lg font-bold text-heading">{copy.assessmentTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-body">{copy.assessmentBody}</p>
          <p className="mt-3 text-sm text-muted">{copy.assessmentPending}</p>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/english/placement/steps"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white"
          >
            {copy.cta}
          </Link>
          <Link
            href="/english/unit-1/letters"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-heading"
          >
            {copy.lettersCta}
          </Link>
          <Link
            href="/english/program"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-heading"
          >
            {copy.back}
          </Link>
        </div>
      </Container>
    </div>
  );
}
