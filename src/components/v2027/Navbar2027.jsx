import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import LogoRed from "../../assets/logo-red.webp";

const NAV_GROUPS = [
  {
    id: "produk",
    label: "Produk",
    items: [
      {
        to: "/produk/exaque-enterprise",
        title: "Exaque Enterprise",
        desc: "Sistem antrean dan perjalanan pelanggan.",
      },
      {
        to: "/produk/antrepintar",
        title: "AntrePintar",
        desc: "Sistem antrean praktis untuk kebutuhan yang lebih sederhana.",
      },
    ],
  },
  {
    id: "solusi",
    label: "Solusi",
    items: [
      {
        to: "/solusi/manajemen-antrean",
        title: "Manajemen Antrean",
        desc: "Connected · Menghubungkan pelanggan dengan layanan.",
      },
      {
        to: "/solusi/manajemen-perjalanan-pelanggan",
        title: "Manajemen Perjalanan Pelanggan",
        desc: "Mengelola tahapan perjalanan pelanggan.",
      },
      {
        to: "/solusi/branch-intelligence",
        title: "Branch Intelligence",
        desc: "Measured · Data layanan untuk keputusan bisnis.",
      },
      {
        to: "/solusi/managed-services",
        title: "Managed Services",
        desc: "Managed · Pengelolaan sistem dan kesinambungan.",
      },
      {
        to: "/solusi/business-support",
        title: "Business Support",
        desc: "Dukungan pemanfaatan data layanan.",
      },
    ],
  },
  {
    id: "informasi",
    label: "Informasi",
    items: [
      {
        to: "/informasi/tentang-exaque",
        title: "Tentang Exaque",
        desc: "Profil dan perjalanan Exaque.",
      },
      {
        to: "/informasi/studi-kasus",
        title: "Studi Kasus",
        desc: "Pengalaman implementasi.",
      },
      {
        to: "/informasi/industri",
        title: "Industri",
        desc: "Kebutuhan layanan berbagai sektor.",
      },
      {
        to: "/informasi/blog",
        title: "Blog",
        desc: "Artikel dan wawasan.",
      },
      {
        to: "/informasi/faq",
        title: "FAQ",
        desc: "Jawaban atas pertanyaan umum.",
      },
      {
        to: "/panduan-keandalan-antrean-ponsel",
        title: "Panduan Antrean Ponsel",
        desc: "Cara memilih dan menguji keandalan antrean ponsel.",
      },
    ],
  },
];

export default function Navbar2027() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const headerRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
  }, [pathname]);

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isGroupActive = (group) =>
    group.items.some((item) => pathname === item.to);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white border-b border-line-2027 font-jakarta text-ink"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 h-[76px] lg:h-[84px] flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label="Exaque — beranda"
          className="shrink-0 flex items-center focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4 rounded"
        >
          <img
            src={LogoRed}
            alt="Exaque"
            className="w-[132px] sm:w-[152px] lg:w-[158px] h-auto block"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7 text-[14px] font-semibold"
        >
          {NAV_GROUPS.map((group) => {
            const isOpen = openMenu === group.id;
            const active = isGroupActive(group);
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(group.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`sub-${group.id}`}
                  onClick={() => setOpenMenu(isOpen ? null : group.id)}
                  className={`inline-flex items-center gap-2 py-2.5 cursor-pointer transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4 rounded ${
                    isOpen || active
                      ? "text-maroon"
                      : "text-ink hover:text-maroon"
                  }`}
                >
                  <span>{group.label}</span>
                  <svg
                    viewBox="0 0 12 12"
                    className={`w-3 h-3 transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.5 4.5 6 8l3.5-3.5" />
                  </svg>
                </button>

                {/* Dropdown Panel */}
                {isOpen && (
                  <div
                    id={`sub-${group.id}`}
                    className="absolute left-0 top-full pt-2 w-[330px] z-50"
                  >
                    <div className="bg-white border border-line-2027 rounded-[8px] shadow-[0_14px_36px_rgba(33,31,35,0.12)] p-2 grid gap-1">
                      {group.items.map((item) => {
                        const isCurrent = pathname === item.to;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpenMenu(null)}
                            className={`block px-3.5 py-2.5 rounded-[6px] transition-colors duration-150 no-underline ${
                              isCurrent
                                ? "bg-rose-2027 text-maroon"
                                : "hover:bg-soft-2027 text-ink"
                            }`}
                          >
                            <strong className="block text-[14px] font-bold leading-snug text-inherit">
                              {item.title}
                            </strong>
                            <span className="block text-[12.5px] font-normal leading-snug text-ink-secondary mt-0.5">
                              {item.desc}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/kontak"
            className="hidden sm:inline-flex items-center justify-center gap-3 min-h-[45px] px-[18px] py-2.5 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold leading-snug transition-colors duration-150 no-underline focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4"
          >
            <span>Konsultasi</span>
            <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-2027"
            aria-label={mobileOpen ? "Tutup navigasi" : "Buka navigasi"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center px-3.5 py-2 bg-white border border-line-2027 rounded-[4px] text-ink text-[14px] font-semibold cursor-pointer hover:bg-soft-2027 transition-colors"
          >
            {mobileOpen ? "Tutup" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-2027"
          className="lg:hidden border-t border-line-2027 bg-white max-h-[calc(100vh-76px)] overflow-y-auto px-5 py-4 space-y-2 shadow-lg"
        >
          {NAV_GROUPS.map((group) => {
            const expanded = mobileGroup === group.id;
            return (
              <div
                key={group.id}
                className="border-b border-line-2027 last:border-b-0 pb-2"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() =>
                    setMobileGroup(expanded ? null : group.id)
                  }
                  className="w-full flex items-center justify-between py-2.5 text-[15px] font-bold text-ink cursor-pointer"
                >
                  <span>{group.label}</span>
                  <svg
                    viewBox="0 0 12 12"
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      expanded ? "rotate-180 text-maroon" : "text-ink-secondary"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.5 4.5 6 8l3.5-3.5" />
                  </svg>
                </button>
                {expanded && (
                  <div className="pl-2 pb-2 grid gap-1">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-3 py-2 rounded-[6px] no-underline ${
                          pathname === item.to
                            ? "bg-rose-2027 text-maroon"
                            : "text-ink hover:bg-soft-2027"
                        }`}
                      >
                        <strong className="block text-[14px] font-semibold">
                          {item.title}
                        </strong>
                        <span className="block text-[12px] text-ink-secondary mt-0.5">
                          {item.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-2 sm:hidden">
            <Link
              to="/kontak"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-[4px] bg-maroon hover:bg-wine text-white text-[14px] font-bold no-underline"
            >
              <span>Konsultasi</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
