import React from "react";
import { Link } from "react-router-dom";
import LogoRed from "../../assets/logo-red.webp";

export default function Footer2027() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t-[3px] border-maroon pt-11 pb-7 font-jakarta text-ink">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] gap-9 pb-9">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <img src={LogoRed} alt="Exaque" className="w-[144px] h-auto block" />
            </Link>
            <p className="text-[14px] leading-[1.7] text-ink-secondary mb-3">
              PT Exaque Mandiri Makmur
              <br />
              Jakarta, Indonesia
            </p>
            <a
              href="mailto:info@exaque.com"
              className="text-[14px] font-semibold text-maroon hover:underline underline-offset-4"
            >
              info@exaque.com
            </a>
          </div>

          {/* Produk */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink mb-3.5">
              Produk
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink-secondary">
              <li>
                <Link
                  to="/produk/exaque-enterprise"
                  className="hover:text-maroon transition-colors"
                >
                  Exaque Enterprise
                </Link>
              </li>
              <li>
                <Link
                  to="/produk/antrepintar"
                  className="hover:text-maroon transition-colors"
                >
                  AntrePintar
                </Link>
              </li>
            </ul>
          </div>

          {/* Solusi */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink mb-3.5">
              Solusi
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink-secondary">
              <li>
                <Link
                  to="/solusi/manajemen-antrean"
                  className="hover:text-maroon transition-colors"
                >
                  Manajemen Antrean
                </Link>
              </li>
              <li>
                <Link
                  to="/solusi/manajemen-perjalanan-pelanggan"
                  className="hover:text-maroon transition-colors"
                >
                  Manajemen Perjalanan Pelanggan
                </Link>
              </li>
              <li>
                <Link
                  to="/solusi/branch-intelligence"
                  className="hover:text-maroon transition-colors"
                >
                  Branch Intelligence
                </Link>
              </li>
              <li>
                <Link
                  to="/solusi/managed-services"
                  className="hover:text-maroon transition-colors"
                >
                  Managed Services
                </Link>
              </li>
              <li>
                <Link
                  to="/solusi/business-support"
                  className="hover:text-maroon transition-colors"
                >
                  Business Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Informasi */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink mb-3.5">
              Informasi
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink-secondary">
              <li>
                <Link
                  to="/informasi/tentang-exaque"
                  className="hover:text-maroon transition-colors"
                >
                  Tentang Exaque
                </Link>
              </li>
              <li>
                <Link
                  to="/informasi/studi-kasus"
                  className="hover:text-maroon transition-colors"
                >
                  Studi Kasus
                </Link>
              </li>
              <li>
                <Link
                  to="/informasi/industri"
                  className="hover:text-maroon transition-colors"
                >
                  Industri
                </Link>
              </li>
              <li>
                <Link
                  to="/informasi/blog"
                  className="hover:text-maroon transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/informasi/faq"
                  className="hover:text-maroon transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/panduan-keandalan-antrean-ponsel"
                  className="hover:text-maroon transition-colors"
                >
                  Panduan Antrean Ponsel
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="pt-5 border-t border-line-2027 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-ink-secondary">
          <span>© {new Date().getFullYear()} PT Exaque Mandiri Makmur</span>
          <a
            href="#top"
            onClick={scrollToTop}
            className="font-semibold text-maroon hover:underline underline-offset-4"
          >
            Kembali ke atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
