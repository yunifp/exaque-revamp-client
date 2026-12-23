import React from "react";
import { Link, useLocation } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import { ConceptHero2027 } from "../../../components/v2027/PageBlocks2027";
import BlogMainSection from "../../../components/informasi/BlogMainSection";

export default function InformasiBlog() {
  const location = useLocation();
  const authorName = location.state?.authorName;
  const authorId = location.state?.authorId;
  const categoryName = location.state?.category;

  const pageTitle = authorName
    ? `Artikel oleh ${authorName}`
    : categoryName
      ? `Kategori: ${categoryName}`
      : "Blog";

  const pageLead = authorName
    ? `Kumpulan artikel, wawasan, dan praktik terbaik yang ditulis langsung oleh ${authorName}.`
    : "Artikel dan wawasan seputar sistem antrean, perjalanan pelanggan, dan operasional cabang.";

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title={`${pageTitle} | Exaque`}
        description={pageLead}
        url="https://exaque.com/informasi/blog"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Informasi"
        pageName="Blog"
        title={pageTitle}
        lead={pageLead}
      />

      {/* Panduan Pilihan */}
      {!authorName && !categoryName && (
        <section className="pt-12 pb-6 bg-white">
          <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
            <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-ink mb-5">
              Panduan &amp; bacaan pilihan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="p-6 rounded-[8px] border border-line-2027 bg-soft-2027 flex flex-col justify-between">
                <div>
                  <h3 className="text-[18px] font-extrabold text-ink mb-2">
                    Cara memilih antrean ponsel yang andal
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                    Empat area evaluasi untuk menilai keandalan sistem antrean
                    ponsel sebelum diterapkan di cabang.
                  </p>
                </div>
                <Link
                  to="/panduan-keandalan-antrean-ponsel"
                  className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                >
                  Baca panduan →
                </Link>
              </article>

              <article className="p-6 rounded-[8px] border border-line-2027 bg-soft-2027 flex flex-col justify-between">
                <div>
                  <h3 className="text-[18px] font-extrabold text-ink mb-2">
                    Panduan sistem manajemen antrian
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                    Pengenalan sistem antrean, cara kerja, manfaat, dan
                    penerapannya di berbagai industri.
                  </p>
                </div>
                <Link
                  to="/sistem-manajemen-antrian"
                  className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                >
                  Baca panduan →
                </Link>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* Live CMS Blog Articles from Backend API */}
      <section className="py-10 lg:py-16 bg-white">
        <BlogMainSection authorId={authorId} category={categoryName} />
      </section>
    </div>
  );
}
