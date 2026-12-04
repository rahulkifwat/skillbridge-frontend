"use client";

import { useState } from "react";
import Link from "next/link";
import { HiCheckCircle, HiExclamationTriangle } from "react-icons/hi2";
import Container from "@/components/common/Container";
import { useLanguage } from "@/context/LanguageContext";
import { ASSESSMENT_SCREENS, MIC_COPY } from "@/data/englishCourse";

const ACCENT = "var(--color-academy-english)";

/**
 * Asks for microphone access once, then releases the stream straight away.
 * Nothing is recorded or sent: this only confirms the device can be used.
 */
async function checkMicrophone() {
  if (!navigator.mediaDevices?.getUserMedia) return "unsupported";
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
    return "ready";
  } catch (error) {
    if (error?.name === "NotFoundError") return "unavailable";
    return "blocked";
  }
}

function MicCheck({ mic }) {
  const [state, setState] = useState("idle"); // idle | checking | ready | blocked | unsupported | unavailable

  async function run() {
    setState("checking");
    setState(await checkMicrophone());
  }

  const message = state !== "idle" && state !== "checking" ? mic[state] : null;

  return (
    <div className="mt-4 space-y-3">
      <button
        type="button"
        onClick={run}
        disabled={state === "checking"}
        className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-2.5 text-sm font-semibold text-heading disabled:opacity-60"
      >
        {state === "checking" ? mic.checking : mic.check}
      </button>
      {message && (
        <p
          role="status"
          className={`flex items-start gap-2 text-sm ${state === "ready" ? "text-emerald-700" : "text-red-700"}`}
        >
          {state === "ready" ? (
            <HiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <HiExclamationTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          {message}
        </p>
      )}
    </div>
  );
}

export default function AssessmentScreens() {
  const { locale } = useLanguage();
  const lang = locale === "es" ? "es" : "en";
  const screens = ASSESSMENT_SCREENS[lang];
  const mic = MIC_COPY[lang];
  const intro =
    lang === "es"
      ? "Así se ve la evaluación de ingreso, paso a paso. Las pruebas y la conversación se activan cuando estén listas."
      : "How the placement assessment works, step by step. The test and the conversation switch on when they are ready.";

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: ACCENT }}>
              {lang === "es" ? "Evaluación de ingreso" : "Placement Assessment"}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">
              {lang === "es" ? "Pantallas de la evaluación" : "Assessment screens"}
            </h1>
            <p className="text-lg leading-relaxed text-body">{intro}</p>
          </div>
        </Container>
      </section>

      <Container className="mt-12">
        <ol className="space-y-6">
          {screens.map((screen, index) => (
            <li key={screen.key} className="rounded-2xl border border-border bg-white p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  {index + 1}
                </span>
                <div className="min-w-0 space-y-3">
                  <h2 className="text-xl font-bold text-heading">{screen.title}</h2>
                  <p className="text-sm leading-relaxed text-body">{screen.body}</p>
                  {screen.checklist && <MicCheck mic={mic} />}
                  {screen.pending && (
                    <p className="rounded-lg border border-dashed border-border bg-surface px-4 py-3 text-sm text-muted">
                      {screen.pending}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Link
            href="/english/placement"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-heading"
          >
            {lang === "es" ? "Volver a la evaluación de ingreso" : "Back to placement assessment"}
          </Link>
        </div>
      </Container>
    </div>
  );
}
