import React from "react";
import { Link } from "react-router-dom";
import { HeroReveal, Reveal } from "./Motion2027";

export function ConceptHero2027({
  sectionName,
  pageName,
  label,
  title,
  lead,
  primaryAction,
  secondaryAction,
  visual,
}) {
  return (
    <section className="bg-soft-2027 border-b border-line-2027 overflow-hidden font-jakarta">
      <div
        className={`max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16 ${
          visual
            ? "grid grid-cols-1 lg:grid-cols-[1fr_1.02fr] items-center gap-10 lg:gap-14"
            : ""
        }`}
      >
        <HeroReveal className={visual ? "min-w-0" : "max-w-[780px]"}>
          <p className="text-[13px] font-semibold text-ink-secondary mb-4 flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-maroon transition-colors">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <span>{sectionName}</span>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{pageName}</span>
          </p>

          {label && (
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
              {label}
            </p>
          )}

          <h1 className="text-[clamp(32px,3.6vw,52px)] font-extrabold leading-[1.13] tracking-[-0.045em] text-ink">
            {title}
          </h1>

          {lead && (
            <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[640px]">
              {lead}
            </p>
          )}

          {(primaryAction || secondaryAction) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {primaryAction &&
                (primaryAction.href ? (
                  <a
                    href={primaryAction.href}
                    className="group inline-flex items-center justify-center gap-3 min-h-[52px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(169,2,58,0.22)] no-underline"
                  >
                    <span>{primaryAction.label}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                ) : (
                  <Link
                    to={primaryAction.to}
                    className="group inline-flex items-center justify-center gap-3 min-h-[52px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(169,2,58,0.22)] no-underline"
                  >
                    <span>{primaryAction.label}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                ))}

              {secondaryAction && (
                <Link
                  to={secondaryAction.to}
                  className="inline-flex items-center justify-center min-h-[52px] px-6 py-3 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
                >
                  {secondaryAction.label}
                </Link>
              )}
            </div>
          )}
        </HeroReveal>

        {visual && (
          <HeroReveal delay={0.14} direction="right" className="min-w-0">
            <div className="overflow-hidden rounded-[8px] shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
              <img
                src={visual.src}
                alt={visual.alt}
                width={visual.width || 768}
                height={visual.height || 512}
                loading="eager"
                className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </HeroReveal>
        )}
      </div>
    </section>
  );
}

export function BridgeBanner2027({ title, description, to, linkLabel }) {
  return (
    <Reveal>
      <aside className="p-6 sm:p-7 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_30px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-[680px]">
          <h3 className="text-[20px] font-extrabold tracking-[-0.025em] text-ink mb-1.5">
            {title}
          </h3>
          <p className="text-[15px] leading-[1.7] text-ink-secondary">
            {description}
          </p>
        </div>
        <Link
          to={to}
          className="group inline-flex items-center justify-center gap-3 min-h-[48px] px-5 py-2.5 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline shrink-0"
        >
          <span>{linkLabel}</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </aside>
    </Reveal>
  );
}

export function ContactBanner2027({
  title,
  description,
  ctaLabel = "Diskusikan kebutuhan",
  ctaTo = "/kontak",
}) {
  return (
    <section className="py-16 bg-ink text-white font-jakarta">
      <Reveal className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-[640px]">
          <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-white">
            {title}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.75] text-white/80">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            to={ctaTo}
            className="group inline-flex items-center justify-center gap-3 min-h-[52px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(169,2,58,0.35)] no-underline"
          >
            <span>{ctaLabel}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
