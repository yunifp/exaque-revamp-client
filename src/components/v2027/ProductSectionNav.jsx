import React, { useEffect, useState } from "react";

export default function ProductSectionNav({ items = [] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-140px 0px -55% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const handleJump = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const offset = window.innerWidth >= 1024 ? 140 : 124;
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      setActiveId(id);
      setMobileOpen(false);
    }
  };

  return (
    <nav
      aria-label="Isi halaman"
      className="sticky top-[76px] lg:top-[84px] z-40 bg-white/95 backdrop-blur border-b border-line-2027 font-jakarta"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Mobile Collapsible Trigger */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="product-section-links"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden w-full flex items-center justify-between py-3 text-[13.5px] font-bold text-ink cursor-pointer"
        >
          <span>Isi halaman produk</span>
          <svg
            viewBox="0 0 12 12"
            className={`w-3.5 h-3.5 text-maroon transition-transform duration-150 ${
              mobileOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </button>

        {/* Links */}
        <div
          id="product-section-links"
          className={`${
            mobileOpen ? "grid pb-3 gap-1" : "hidden"
          } md:flex md:items-center md:gap-7 md:py-0 overflow-x-auto`}
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleJump(e, item.id)}
                className={`block py-2 md:py-3.5 text-[13.5px] font-semibold whitespace-nowrap border-b-2 transition-colors duration-150 no-underline ${
                  isActive
                    ? "text-maroon border-maroon"
                    : "text-ink-secondary border-transparent hover:text-maroon"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
