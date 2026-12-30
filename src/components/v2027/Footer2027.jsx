import React from "react";
import { Link } from "react-router-dom";
import LogoRed from "../../assets/v2027/logo.png";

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
              <img
                src={LogoRed}
                alt="Exaque"
                className="w-[144px] h-auto block"
              />
            </Link>
            <p className="text-[14px] leading-[1.7] text-ink-secondary mb-3">
              PT Exaque Mandiri Makmur
              <br />
              Bintaro Business Centre
              <br />
              Jakarta Selatan, Indonesia
            </p>
            <a
              href="mailto:info@exaque.com"
              className="text-[14px] font-semibold text-maroon hover:underline underline-offset-4"
            >
              info@exaque.com
            </a>
            <div className="flex items-center gap-3 mt-3.5">
              <a
                href="https://www.linkedin.com/company/exaquemm/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Exaque"
                className="inline-flex text-maroon hover:text-wine transition-colors"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM8 19H5V9h3zM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM19 19h-3v-5.3c0-2.8-3-2.6-3 0V19h-3V9h3v1.4c1.4-2.5 6-2.7 6 2.4z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/watch?v=0I2BZ5J3dV4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Exaque"
                className="inline-flex text-maroon hover:text-wine transition-colors"
              >
                <svg
                  width="26"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23 7s-.3-2-2-2.5C19.5 4 12 4 12 4s-7.5 0-9 .5C1.3 5 1 7 1 7s-.5 2.4-.5 5 .5 5 .5 5 .3 2 2 2.5c1.5.5 9 .5 9 .5s7.5 0 9-.5c1.7-.5 2-2.5 2-2.5s.5-2.4.5-5-.5-5-.5-5zM9 16V8l7 4z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Produk */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink mb-3.5">
              Produk
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink-secondary">
              <li>
                <Link
                  to="/produk/antrepintar"
                  className="hover:text-maroon transition-colors"
                >
                  AntrePintar®
                </Link>
              </li>
              <li>
                <Link
                  to="/produk/exaque-enterprise"
                  className="hover:text-maroon transition-colors"
                >
                  Exaque Enterprise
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
                  to="/solusi/managed-services"
                  className="hover:text-maroon transition-colors"
                >
                  <em>Managed Service</em>
                </Link>
              </li>
            </ul>
          </div>

          {/* Sumber Daya */}
          <div>
            <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink mb-3.5">
              Sumber Daya
            </h3>
            <ul className="space-y-2.5 text-[14px] text-ink-secondary">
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
                  to="/informasi/tentang-exaque"
                  className="hover:text-maroon transition-colors"
                >
                  Tentang Exaque
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="pt-5 border-t border-line-2027 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-ink-secondary">
          <span>© 2027 PT Exaque Mandiri Makmur</span>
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
