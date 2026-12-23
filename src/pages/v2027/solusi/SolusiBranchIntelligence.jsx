import React from "react";
import SEOMeta from "../../../components/common/SEOMeta";
import {
  BridgeBanner2027,
  ConceptHero2027,
  ContactBanner2027,
} from "../../../components/v2027/PageBlocks2027";
import { ENTERPRISE_BI_CARDS } from "../../../data/v2027/pagesData";
import biDashMobileImg from "../../../assets/v2027/asset13.png";
import biDashDesktopImg from "../../../assets/v2027/asset14.png";

export default function SolusiBranchIntelligence() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Branch Intelligence — Solusi Measured | Exaque"
        description="Dari data layanan menjadi keputusan bisnis. Pahami kondisi pelayanan, pola kunjungan, dan kinerja jaringan cabang untuk menentukan prioritas perbaikan."
        url="https://exaque.com/solusi/branch-intelligence"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Solusi"
        pageName="Branch Intelligence"
        label="Measured"
        title="Branch Intelligence"
        lead="Dari data layanan menjadi keputusan bisnis. Pahami kondisi pelayanan, pola kunjungan, dan kinerja jaringan cabang untuk menentukan prioritas perbaikan."
        primaryAction={{
          label: "Pelajari Exaque Enterprise",
          to: "/produk/exaque-enterprise",
        }}
        secondaryAction={{ label: "Konsultasi", to: "/kontak" }}
      />

      {/* Deep Wine BI Section */}
      <section className="py-16 lg:py-20 bg-wine-dark text-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-white">
              Lebih dari sekadar laporan statistik.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-white/85">
              Lihat contoh bagaimana informasi cabang dapat digunakan dalam
              evaluasi operasional.
            </p>
          </div>

          <figure className="mb-10">
            <div className="rounded-[8px] overflow-hidden bg-white shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
              <picture>
                <source media="(max-width: 740px)" srcSet={biDashMobileImg} />
                <img
                  src={biDashDesktopImg}
                  width={1480}
                  height={900}
                  loading="lazy"
                  alt="Dashboard ilustratif Branch Performance Dashboard Exaque"
                  className="w-full h-auto block"
                />
              </picture>
            </div>
            <figcaption className="mt-3 text-[12px] leading-[1.6] text-white/70">
              Simulasi visual Branch Performance Dashboard — bukan data klien,
              bukan screenshot perangkat lunak aktual. Indikator, target,
              cakupan, dan ketersediaan dashboard mengikuti konfigurasi serta
              data yang tersedia.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENTERPRISE_BI_CARDS.map((card) => (
              <article
                key={card.title}
                className="p-6 rounded-[8px] bg-white/[0.07] border border-white/15 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[18px] font-extrabold text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[14px] font-semibold text-rose-2027 mb-2.5 leading-[1.5]">
                    {card.question}
                  </p>
                  <p className="text-[14px] leading-[1.65] text-white/80">
                    {card.desc}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-white/15 text-[12.5px] text-white/65">
                  {card.detail}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-8 text-[13px] text-white/70">
            Ilustrasi dan angka merupakan simulasi. Kemampuan analisis mengikuti
            konfigurasi dan ketersediaan data.
          </p>
        </div>
      </section>

      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-16">
        <BridgeBanner2027
          title="Kelola alur perjalanan pelanggan"
          description="Branch Intelligence memanfaatkan informasi dari interaksi yang tercatat dalam sistem."
          to="/solusi/manajemen-perjalanan-pelanggan"
          linkLabel="Manajemen Perjalanan Pelanggan"
        />
      </div>

      <ContactBanner2027
        title="Diskusikan kebutuhan pengukuran kinerja."
        description="Tentukan data dan indikator yang relevan bagi manajemen institusi."
      />
    </div>
  );
}
