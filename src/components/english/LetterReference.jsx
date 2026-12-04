"use client";

import Link from "next/link";
import Container from "@/components/common/Container";
import { useLanguage } from "@/context/LanguageContext";
import { LETTER_CODES, letterAudioSrc } from "@/data/englishCourse";

const ACCENT = "var(--color-academy-english)";

const COPY = {
  en: {
    eyebrow: "Unit 1 · Reference",
    title: "Letters and code words",
    lead: "Each letter, its English name, and the spelling code word used on the phone and in spelling practice.",
    letter: "Letter",
    name: "Pronunciation",
    code: "Code word",
    audio: "Letter audio",
    audioLabel: "Audio for letter",
    tableCaption: "Letters with pronunciation, code word and audio",
    audioPending: "Audio pending production",
    pronunciationPending: "Pronunciation guide under review",
    back: "Back to Unit 1",
    extra: "Note",
  },
  es: {
    eyebrow: "Unidad 1 · Referencia",
    title: "Letras y palabras de deletreo",
    lead: "Cada letra, su nombre en inglés y la palabra de deletreo que se usa por teléfono y en la práctica de deletreo.",
    letter: "Letra",
    name: "Pronunciación",
    code: "Palabra de deletreo",
    audio: "Audio de la letra",
    audioLabel: "Audio de la letra",
    tableCaption: "Letras con pronunciación, palabra de deletreo y audio",
    audioPending: "Audio pendiente de producción",
    pronunciationPending: "Guía de pronunciación en revisión",
    back: "Volver a la Unidad 1",
    extra: "Nota",
  },
};

export default function LetterReference() {
  const { locale } = useLanguage();
  const copy = COPY[locale === "es" ? "es" : "en"];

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

      <Container className="mt-12">
        {/* Desktop/tablet: a table. Mobile: one card per letter, so nothing needs sideways scrolling. */}
        <div className="hidden overflow-hidden rounded-2xl border border-border bg-white md:block">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{copy.tableCaption}</caption>
            <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
              <tr>
                <th scope="col" className="px-4 py-3">{copy.letter}</th>
                <th scope="col" className="px-4 py-3">{copy.name}</th>
                <th scope="col" className="px-4 py-3">{copy.code}</th>
                <th scope="col" className="px-4 py-3">{copy.audio}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {LETTER_CODES.map((row) => (
                <LetterRow key={row.letter} row={row} copy={copy} />
              ))}
            </tbody>
          </table>
        </div>

        <ul className="grid gap-3 md:hidden">
          {LETTER_CODES.map((row) => (
            <li key={row.letter} className="rounded-2xl border border-border bg-white p-4">
              <LetterCard row={row} copy={copy} />
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link
            href="/english/unit-1"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-heading"
          >
            {copy.back}
          </Link>
        </div>
      </Container>
    </div>
  );
}

function pronunciation(row, copy) {
  if (row.ipa) return row.ipa;
  return copy.pronunciationPending;
}

function AudioSlot({ letter, copy }) {
  const src = letterAudioSrc(letter);
  if (src) return <audio controls preload="none" src={src} aria-label={`${copy.audioLabel} ${letter}`} className="h-9 w-full max-w-[220px]" />;
  return <span className="text-xs text-muted">{copy.audioPending}</span>;
}

function LetterRow({ row, copy }) {
  return (
    <tr>
      <th scope="row" className="px-4 py-3 font-semibold text-heading">
        {row.letter}
        <span aria-hidden="true" className="font-normal text-muted"> / {row.letter.toLowerCase()}</span>
      </th>
      <td className="px-4 py-3 text-body">
        {pronunciation(row, copy)}
        {row.extra && <p className="mt-1 text-xs text-muted">{row.extra}</p>}
      </td>
      <td className="px-4 py-3 text-body">{row.code}</td>
      <td className="px-4 py-3"><AudioSlot letter={row.letter} copy={copy} /></td>
    </tr>
  );
}

function LetterCard({ row, copy }) {
  return (
    <div className="space-y-2 text-sm">
      <p className="font-semibold text-heading">
        {row.letter}
        <span aria-hidden="true"> / {row.letter.toLowerCase()}</span> · <span className="font-normal text-body">{row.code}</span>
      </p>
      <p className="text-body">{pronunciation(row, copy)}</p>
      {row.extra && <p className="text-xs text-muted">{row.extra}</p>}
      <AudioSlot letter={row.letter} copy={copy} />
    </div>
  );
}
