import React from "react";
import { Link, useLocation } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import { useDemoModal } from "../../../components/v2027/DemoModalContext";
import {
  HeroReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";
import BlogMainSection from "../../../components/informasi/BlogMainSection";
import blogHeroImg from "../../../assets/v2027/blog-hero.png";

export default function InformasiBlog() {
  const { openDemoModal } = useDemoModal();
  const location = useLocation();
  const authorName = location.state?.authorName;
  const authorId = location.state?.authorId;
  const categoryName = location.state?.category;

  const isFiltered = Boolean(authorName || categoryName);

  const pageTitle = authorName
    ? `Artikel oleh ${authorName}`
    : categoryName
      ? `Kategori: ${categoryName}`
      : "Blog | Exaque";

  const pageLead = authorName
    ? `Kumpulan artikel, wawasan, dan praktik terbaik yang ditulis langsung oleh ${authorName}.`
    : "Temukan wawasan, tren industri, dan praktik terbaik seputar manajemen antrean, perjalanan pelanggan, serta optimalisasi operasional layanan.";

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title={isFiltered ? `${pageTitle} | Exaque` : "Blog | Exaque"}
        description={pageLead}
        url="https://exaque.com/informasi/blog"
        exactTitle={true}
      />

      {/* 1. HERO v.11 */}
      <section className="bg-soft-2027 border-b border-line-2027 py-14 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <HeroReveal>
            <nav className="text-[13px] text-ink-secondary mb-6 flex flex-wrap items-center gap-1.5">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span>/</span>
              <span className="text-ink font-semibold">Blog</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[36px] sm:text-[44px] lg:text-[50px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  {authorName ? (
                    <>
                      Artikel oleh{" "}
                      <span className="text-maroon">{authorName}</span>
                    </>
                  ) : categoryName ? (
                    <>
                      Kategori:{" "}
                      <span className="text-maroon">{categoryName}</span>
                    </>
                  ) : (
                    <>
                      Blog <span className="text-maroon">Exaque.</span>
                    </>
                  )}
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  {pageLead}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#artikel"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5"
                  >
                    Jelajahi artikel <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)]">
                  <img
                    src={blogHeroImg}
                    alt="Suasana membaca Blog Exaque di laptop dan ponsel"
                    className="w-full h-auto block object-cover"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. PANDUAN PILIHAN */}
      {!isFiltered && (
        <section className="pt-14 pb-6 bg-white">
          <div className="max-w-[1140px] mx-auto px-5 md:px-6">
            <Reveal>
              <h2 className="text-[22px] font-extrabold tracking-[-0.025em] text-ink mb-5">
                Panduan &amp; bacaan pilihan
              </h2>
            </Reveal>
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <StaggerItem>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-soft-2027 hover:border-maroon/40 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <h3 className="text-[18px] font-bold text-ink mb-2">
                      Cara memilih antrean ponsel yang andal
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                      Empat area evaluasi untuk menilai keandalan sistem antrean
                      ponsel sebelum diterapkan di cabang.
                    </p>
                  </div>
                  <Link
                    to="/panduan-keandalan-antrean-ponsel"
                    className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-maroon hover:text-wine"
                  >
                    Baca panduan <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </StaggerItem>

              <StaggerItem>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-soft-2027 hover:border-maroon/40 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <h3 className="text-[18px] font-bold text-ink mb-2">
                      Panduan sistem manajemen antrian
                    </h3>
                    <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                      Pengenalan sistem antrean, cara kerja, manfaat, dan
                      penerapannya di berbagai industri.
                    </p>
                  </div>
                  <Link
                    to="/sistem-manajemen-antrian"
                    className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-maroon hover:text-wine"
                  >
                    Baca panduan <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </StaggerItem>
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* 3. ARTIKEL TERBARU (LIVE CMS API) */}
      <section id="artikel" className="py-12 md:py-16 bg-white scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 mb-4">
          <Reveal>
            <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] text-ink mb-1.5">
              Artikel terbaru.
            </h2>
            <p className="text-[15.5px] text-ink-secondary">
              Perspektif dan panduan dari tim Exaque.
            </p>
          </Reveal>
        </div>
        <BlogMainSection authorId={authorId} category={categoryName} />
      </section>

      {/* 4. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Mari diskusikan kebutuhan layanan Anda.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali solusi Exaque dan cara penerapannya di lingkungan
              operasional Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
