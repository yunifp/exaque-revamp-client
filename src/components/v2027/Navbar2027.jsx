import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LogoRed from "../../assets/v2027/logo.png";
import AnimatedLogo10th from "../common/AnimatedLogo10th";
import { useDemoModal } from "./DemoModalContext";

const ANNIVERSARY_END = new Date("2027-11-10T00:00:00+07:00").getTime();

const NAV_GROUPS = [
  {
    id: "produk",
    label: "Produk",
    items: [
      {
        to: "/produk/antrepintar",
        title: "AntrePintar®",
        desc: "Sistem antrean praktis dengan perangkat fleksibel.",
      },
      {
        to: "/produk/exaque-enterprise",
        title: "Exaque Enterprise",
        desc: "Manajemen perjalanan pelanggan untuk jaringan cabang.",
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
        desc: (
          <>
            <em>Connected</em> — mengatur antrean dan waktu tunggu.
          </>
        ),
      },
      {
        to: "/solusi/manajemen-perjalanan-pelanggan",
        title: "Manajemen Perjalanan Pelanggan",
        desc: (
          <>
            <em>Measured</em> — mengukur kinerja pelayanan.
          </>
        ),
      },
      {
        to: "/solusi/managed-services",
        title: <em>Managed Service</em>,
        desc: (
          <>
            <em>Managed</em> — pengelolaan sistem oleh Exaque.
          </>
        ),
      },
    ],
  },
  {
    id: "sumber-daya",
    label: "Sumber Daya",
    items: [
      {
        to: "/informasi/studi-kasus",
        title: "Studi Kasus",
        desc: "Penerapan solusi dalam operasional pelanggan.",
      },
      {
        to: "/informasi/blog",
        title: "Blog",
        desc: "Wawasan dan panduan layanan pelanggan.",
      },
      {
        to: "/informasi/faq",
        title: "FAQ",
        desc: "Jawaban berdasarkan produk dan solusi.",
      },
    ],
  },
];

export default function Navbar2027() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { openDemoModal } = useDemoModal();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showAnniversary, setShowAnniversary] = useState(true);
  const headerRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (Date.now() >= ANNIVERSARY_END) {
      setShowAnniversary(false);
    }
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileGroup(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchText.trim();
    if (!q) return;
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(`/pencarian?q=${encodeURIComponent(q)}`);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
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
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 h-[76px] lg:h-[84px] flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand Group: 10th Anniversary + Exaque Logo */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {showAnniversary && (
            <>
              <a
                href="https://10anniversary.exaque.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Perayaan 10 Tahun Exaque - Kunjungi Microsite"
                title="Perayaan 10 Tahun Exaque (10anniversary.exaque.com)"
                className="shrink-0 flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4 rounded"
              >
                <AnimatedLogo10th isSolid={true} size="normal" />
              </a>
              <span
                aria-hidden="true"
                className="w-px h-7 sm:h-8 bg-line-2027"
              />
            </>
          )}

          <Link
            to="/"
            aria-label="Beranda Exaque"
            className="shrink-0 flex items-center focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4 rounded"
          >
            <img
              src={LogoRed}
              alt="Exaque"
              className="w-[120px] sm:w-[144px] lg:w-[152px] h-auto block"
            />
          </Link>
        </div>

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
                  className={`inline-flex items-center gap-1.5 py-2.5 cursor-pointer transition-colors duration-150 focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4 rounded ${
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

          <Link
            to="/informasi/tentang-exaque"
            className={`py-2.5 transition-colors duration-150 no-underline ${
              pathname === "/informasi/tentang-exaque"
                ? "text-maroon"
                : "text-ink hover:text-maroon"
            }`}
          >
            Tentang Exaque
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Search Trigger Button */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setOpenMenu(null);
            }}
            aria-expanded={searchOpen}
            aria-label="Cari di website Exaque"
            title="Cari artikel, penulis, produk, atau solusi"
            className={`inline-flex items-center justify-center w-10 h-10 rounded-[6px] border transition-colors cursor-pointer ${
              searchOpen
                ? "bg-rose-2027 border-maroon/40 text-maroon"
                : "bg-white border-line-2027 text-ink hover:border-maroon hover:text-maroon"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => openDemoModal()}
            className="hidden sm:inline-flex items-center justify-center gap-2.5 min-h-[44px] px-[18px] py-2.5 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold leading-snug transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-[3px] focus-visible:outline-[#d16a93] focus-visible:outline-offset-4"
          >
            <span>Minta Demo</span>
            <span aria-hidden="true">→</span>
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-2027"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center px-3.5 py-2 bg-white border border-line-2027 rounded-[4px] text-ink text-[14px] font-semibold cursor-pointer hover:bg-soft-2027 transition-colors"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-line-2027 bg-soft-2027/95 backdrop-blur">
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-3.5">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2.5 max-w-[680px] ml-auto"
            >
              <div className="relative flex-1">
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Cari produk, solusi, artikel, atau nama penulis…"
                  className="w-full h-11 pl-4 pr-10 rounded-[7px] border border-[#d7cdd1] bg-white text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon"
                />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => setSearchText("")}
                    aria-label="Hapus kata kunci"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-secondary hover:text-maroon text-[18px] leading-none px-1 cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="h-11 px-5 rounded-[7px] bg-maroon hover:bg-wine text-white text-[14px] font-bold transition-colors cursor-pointer shrink-0"
              >
                Cari
              </button>
            </form>
          </div>
        </div>
      )}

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
                className="border-b border-line-2027 pb-2"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setMobileGroup(expanded ? null : group.id)}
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

          <Link
            to="/informasi/tentang-exaque"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 text-[15px] font-bold text-ink hover:text-maroon border-b border-line-2027 no-underline"
          >
            Tentang Exaque
          </Link>

          <div className="pt-2 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDemoModal();
              }}
              className="flex w-full items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-[4px] bg-maroon hover:bg-wine text-white text-[14px] font-bold cursor-pointer"
            >
              <span>Minta Demo</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
