"use client";

import Link from "next/link";
import { HiCheckCircle } from "react-icons/hi2";
import Container from "@/components/common/Container";
import { useLanguage } from "@/context/LanguageContext";
import { ENGLISH_COPY, ENGLISH_MEDIA } from "@/data/englishAcademy";
import VideoPanel from "@/components/english/VideoPanel";
import PartnerForm from "@/components/english/PartnerForm";

const ACCENT = "var(--color-academy-english)";

function Cta({ item }) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition hover:opacity-90";
  return (
    <Link
      href={item.href}
      className={
        item.primary
          ? `${base} bg-primary text-white`
          : `${base} border border-border bg-white text-heading`
      }
    >
      {item.label}
    </Link>
  );
}

function Heading({ children }) {
  return <h2 className="text-2xl font-bold text-heading sm:text-3xl">{children}</h2>;
}

function Block({ block, copy }) {
  switch (block.type) {
    case "video":
      return (
        <VideoPanel
          src={ENGLISH_MEDIA[block.media]}
          heading={block.heading}
          duration={block.duration}
          placeholder={copy.videoPlaceholder}
        />
      );

    case "partnerForm":
      return <PartnerForm copy={copy.partnerForm} />;

    case "stats":
      return (
        <ul className="grid gap-4 sm:grid-cols-3">
          {block.items.map((item) => (
            <li key={`${item.value}-${item.label}`} className="rounded-2xl border border-border bg-white p-6">
              <p className="text-3xl font-bold tracking-tight" style={{ color: ACCENT }}>
                {item.value}
              </p>
              <p className="mt-1 text-sm text-body">{item.label}</p>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <section className="space-y-4">
          {block.heading && <Heading>{block.heading}</Heading>}
          <ol className="grid gap-4 sm:grid-cols-2">
            {block.items.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-border bg-white p-6">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: ACCENT }}
                >
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold text-heading">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.body}</p>
              </li>
            ))}
          </ol>
        </section>
      );

    case "cards":
      return (
        <section className="space-y-4">
          {block.heading && <Heading>{block.heading}</Heading>}
          <ul className="grid gap-4 sm:grid-cols-2">
            {block.items.map((item) => (
              <li key={item.title} className="rounded-2xl border border-border bg-white p-6">
                <h3 className="font-semibold text-heading">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>
      );

    case "list":
      return (
        <section className="space-y-4">
          {block.heading && <Heading>{block.heading}</Heading>}
          <ul className="flex flex-col gap-3">
            {block.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-body">
                <HiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ACCENT }} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      );

    case "price":
      return (
        <section className="rounded-2xl border border-border bg-white p-6">
          <p className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tight text-heading">{block.value}</span>
            <span className="text-sm text-muted">{block.unit}</span>
          </p>
          {block.note && <p className="mt-2 text-sm text-body">{block.note}</p>}
        </section>
      );

    case "faq":
      return (
        <ul className="divide-y divide-border rounded-2xl border border-border bg-white">
          {block.items.map((item) => (
            <li key={item.q} className="p-6">
              <h3 className="font-semibold text-heading">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{item.a}</p>
            </li>
          ))}
        </ul>
      );

    case "cta":
      return (
        <section className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-lg font-bold text-heading">{block.title}</h2>
          {block.body && <p className="mt-1 text-sm text-body">{block.body}</p>}
          <div className="mt-4">
            <Cta item={{ label: block.label, href: block.href, primary: false }} />
          </div>
        </section>
      );

    case "text":
    default:
      return (
        <section className="space-y-3">
          {block.heading && <Heading>{block.heading}</Heading>}
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-body">
              {paragraph}
            </p>
          ))}
        </section>
      );
  }
}

/**
 * Renders one English Academy page from the bilingual copy. The active
 * language comes from the site-wide locale cookie, so /english/* follows the
 * same EN/ES switcher as the rest of the site.
 */
export default function EnglishPage({ pageKey }) {
  const { locale } = useLanguage();
  const copy = ENGLISH_COPY[locale] || ENGLISH_COPY.en;
  const page = copy.pages[pageKey];

  return (
    <div className="pb-20">
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: ACCENT }}>
              {page.eyebrow}
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">{page.title}</h1>
            {page.lead && <p className="text-lg leading-relaxed text-body">{page.lead}</p>}
            {page.ctas.length > 0 && (
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                {page.ctas.map((item) => (
                  <Cta key={item.label} item={item} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      <Container className="mt-12 space-y-12">
        {page.blocks.map((block, index) => (
          <Block key={`${block.type}-${index}`} block={block} copy={copy} />
        ))}
      </Container>
    </div>
  );
}
