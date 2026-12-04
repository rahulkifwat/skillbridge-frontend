"use client";

/**
 * Reusable video block for the English Academy pages. `src` comes from
 * ENGLISH_MEDIA (overridable per environment). With no source it shows a
 * placeholder instead of an empty player, so nothing fake is ever published.
 */
export default function VideoPanel({ src, heading, duration, placeholder }) {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-2xl font-bold text-heading sm:text-3xl">{heading}</h2>
        {duration && <span className="shrink-0 text-sm text-muted">{duration}</span>}
      </div>

      {src ? (
        <video
          className="aspect-video w-full rounded-2xl bg-black"
          src={src}
          controls
          preload="metadata"
          playsInline
          aria-label={heading}
        />
      ) : (
        <div
          role="img"
          aria-label={`${heading}: ${placeholder}`}
          className="flex aspect-video w-full items-center justify-center rounded-2xl border-2 border-dashed border-border bg-surface p-6 text-center text-sm text-muted"
        >
          {placeholder}
        </div>
      )}
    </section>
  );
}
