"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/common/Container";
import { useLanguage } from "@/context/LanguageContext";
import { ENGLISH_COPY, ENGLISH_PAGE_KEYS } from "@/data/englishAcademy";

const PATHS = {
  home: "/english",
  about: "/english/about",
  program: "/english/program",
  placement: "/english/placement",
  pricing: "/english/pricing",
  faq: "/english/faq",
  partners: "/english/partners",
  privacy: "/english/privacy",
};

export default function EnglishSubNav() {
  const { locale } = useLanguage();
  const pathname = usePathname();
  const copy = ENGLISH_COPY[locale] || ENGLISH_COPY.en;

  return (
    <nav aria-label="English Academy" className="border-b border-border bg-white">
      <Container>
        <ul className="flex gap-1 overflow-x-auto py-2 text-sm">
          {ENGLISH_PAGE_KEYS.map((key) => {
            const href = PATHS[key];
            const active = pathname === href;
            return (
              <li key={key} className="shrink-0">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-lg px-3 py-2 font-medium transition ${
                    active
                      ? "bg-[var(--color-academy-english)] text-white"
                      : "text-body hover:bg-surface hover:text-heading"
                  }`}
                >
                  {copy.subnav[key]}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
