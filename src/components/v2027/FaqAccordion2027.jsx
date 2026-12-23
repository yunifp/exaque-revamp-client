import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function FaqAccordion2027({
  id = "faq",
  title = "Pertanyaan yang sering diajukan",
  lead,
  linkTo,
  linkLabel,
  items = [],
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id={id}
      className="py-16 lg:py-24 bg-white border-t border-line-2027 scroll-mt-24 font-jakarta"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[0.9fr_1.15fr] gap-10 lg:gap-14 items-start">
        <div className="min-w-0">
          <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
            {title}
          </h2>
          {lead && (
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.75] text-ink-secondary max-w-[460px]">
              {lead}
            </p>
          )}
          {linkTo && linkLabel && (
            <Link
              to={linkTo}
              className="mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>{linkLabel}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>

        <div className="min-w-0 divide-y divide-line-2027 border-t border-b border-line-2027">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4 rounded"
                >
                  <span className="text-[15.5px] sm:text-[16.5px] font-bold text-ink group-hover:text-maroon transition-colors leading-[1.45]">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 w-6 h-6 rounded-full border border-line-2027 grid place-items-center text-maroon text-[16px] leading-none transition-transform duration-200 ${
                      isOpen ? "rotate-45 bg-rose-2027 border-maroon/30" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-[15px] leading-[1.75] text-ink-secondary">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
