import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import {
  ConceptHero2027,
  ContactBanner2027,
} from "../../../components/v2027/PageBlocks2027";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";
import { HOME_METRICS } from "../../../data/v2027/pagesData";
import StoryMainSection from "../../../components/informasi/storymainsection";

export default function InformasiStudiKasus() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Studi Kasus — Pengalaman Implementasi | Exaque"
        description="Pelajari pengalaman implementasi sistem antrean dan Customer Journey Management Exaque pada jaringan layanan institusi di Indonesia."
        url="https://exaque.com/informasi/studi-kasus"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Informasi"
        pageName="Studi Kasus"
        title="Studi Kasus"
        lead="Pelajari pengalaman implementasi sistem antrean pada jaringan layanan institusi."
      />

      {/* Featured Case Study: Indosat */}
      <section className="py-16 lg:py-20 bg-wine-dark text-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
          <Reveal className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-rose-2027/85 mb-4">
              Studi kasus · Indosat Ooredoo Hutchison
            </p>
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-white">
              Menunggu tidak harus di ruang tunggu.
            </h2>
            <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.8] text-white/85 max-w-[540px]">
              Dengan mobile ticket, pelanggan dapat mengambil nomor antrean dari
              ponsel, memantau giliran, dan menunggu dengan lebih fleksibel.
            </p>
            <Link
              to="/blog/tiga-tahun-seluruh-gerai-nol-insiden-mobile-ticket-di-jaringan-layanan-nasional"
              className="group mt-7 inline-flex items-center gap-3 text-[14px] font-bold text-white hover:underline underline-offset-4"
            >
              <span>Baca studi kasus</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>

          <div className="min-w-0">
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HOME_METRICS.map((m) => (
                <StaggerItem
                  key={m.value}
                  className="p-5 rounded-[8px] bg-white/[0.07] hover:bg-white/[0.11] border border-white/15 transition-colors duration-200"
                >
                  <strong className="block text-[34px] lg:text-[38px] font-extrabold tracking-[-0.04em] leading-none text-white">
                    {m.value}
                  </strong>
                  <p className="mt-3 text-[13.5px] leading-[1.55] text-white/80">
                    {m.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>
            <p className="mt-4 text-[12px] leading-[1.6] text-white/65">
              *Mengacu pada periode laporan studi kasus, tidak mencakup gangguan
              jaringan atau infrastruktur di luar aplikasi.
            </p>
          </div>
        </div>
      </section>

      {/* Live CMS Customer Stories from Backend API */}
      <section className="py-12 lg:py-20 bg-white">
        <StoryMainSection />
      </section>

      <ContactBanner2027
        title="Diskusikan kebutuhan implementasi Anda."
        description="Setiap jaringan cabang memiliki situasi dan konfigurasi berbeda."
      />
    </div>
  );
}
