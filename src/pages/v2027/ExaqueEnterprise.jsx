import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../components/common/SEOMeta";
import ProductSectionNav from "../../components/v2027/ProductSectionNav";
import FaqAccordion2027 from "../../components/v2027/FaqAccordion2027";
import {
  HeroReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../components/v2027/Motion2027";
import {
  ENTERPRISE_BI_CARDS,
  ENTERPRISE_CONFIGS,
  ENTERPRISE_CONNECTED_FEATURES,
  ENTERPRISE_FAQS,
  ENTERPRISE_JOURNEY_FEATURES,
  ENTERPRISE_SECTION_NAV,
} from "../../data/v2027/pagesData";

import heroEnterpriseImg from "../../assets/v2027/asset9.jpg";
import journeyBeforeImg from "../../assets/v2027/asset10.jpg";
import journeyAtImg from "../../assets/v2027/asset11.jpg";
import journeyAfterImg from "../../assets/v2027/asset12.jpg";
import biDashMobileImg from "../../assets/v2027/asset13.png";
import biDashDesktopImg from "../../assets/v2027/asset14.png";
import biDiagramMobileImg from "../../assets/v2027/asset15.png";
import biDiagramDesktopImg from "../../assets/v2027/asset16.png";

const JOURNEY_STEPS = [
  {
    step: "Sebelum datang",
    title: "Rencanakan kunjungan",
    img: journeyBeforeImg,
    alt: "Pelanggan menjadwalkan kunjungan menggunakan ponsel dari rumah",
    points: [
      "Pemesanan janji temu",
      "Antrean virtual dari ponsel",
      "Konfirmasi dan pengingat",
    ],
  },
  {
    step: "Di cabang",
    title: "Kelola alur layanan",
    img: journeyAtImg,
    alt: "Petugas melayani pelanggan di konter cabang",
    points: [
      "Registrasi dan check-in",
      "Informasi antrean dan pemanggilan",
      "Pelayanan melalui aplikasi konter",
    ],
  },
  {
    step: "Setelah layanan",
    title: "Ukur dan evaluasi",
    img: journeyAfterImg,
    alt: "Pelanggan menggunakan ponsel untuk memberikan umpan balik setelah layanan",
    points: [
      "Umpan balik pelanggan",
      "Analisis waktu tunggu dan pelayanan",
      "Laporan kinerja cabang",
    ],
  },
];

export default function ExaqueEnterprise() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Exaque Enterprise — Satu Sistem Perjalanan Pelanggan & Kinerja Cabang"
        description="Dari penjadwalan janji temu dan antrean hingga umpan balik serta pengukuran kinerja, Exaque Enterprise membantu institusi menata layanan pelanggan di seluruh cabang."
        url="https://exaque.com/produk/exaque-enterprise"
        exactTitle={true}
      />

      {/* 1. Product Hero */}
      <section className="bg-soft-2027 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_1.07fr] items-center gap-10 lg:gap-[54px]">
          <HeroReveal className="min-w-0">
            <p className="text-[13px] font-semibold text-ink-secondary mb-4 flex items-center gap-2 flex-wrap">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <span>Produk</span>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Exaque Enterprise</span>
            </p>
            <h1 className="text-[clamp(36px,3.82vw,56px)] font-extrabold leading-[1.12] tracking-[-0.045em] text-ink">
              Exaque <span className="text-maroon">Enterprise</span>
            </h1>
            <p className="mt-4 text-[18px] lg:text-[20px] font-bold leading-[1.45] text-ink max-w-[530px]">
              Satu sistem untuk mengelola perjalanan pelanggan di seluruh cabang
              Anda.
            </p>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[530px]">
              Dari penjadwalan janji temu dan antrean hingga umpan balik serta
              pengukuran kinerja, Exaque Enterprise membantu institusi menata
              layanan pelanggan dan memahami kondisi operasional jaringan
              cabangnya.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#kontak"
                className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(169,2,58,0.22)] no-underline"
              >
                <span>Minta demo produk</span>
                <span
                  aria-hidden="true"
                  className="text-[18px] leading-none transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#fitur"
                className="inline-flex items-center justify-center min-h-[54px] px-6 py-3 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
              >
                Jelajahi fitur
              </a>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.14} direction="right" className="min-w-0">
            <div className="overflow-hidden rounded-[8px] shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
              <img
                src={heroEnterpriseImg}
                width={1536}
                height={1024}
                alt="Pelanggan menggunakan antrean ponsel di area layanan cabang"
                fetchPriority="high"
                className="w-full aspect-[1.21] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* Sticky Sub-Navigation */}
      <ProductSectionNav items={ENTERPRISE_SECTION_NAV} />

      {/* 2. Perjalanan Pelanggan */}
      <section
        id="perjalanan"
        className="py-16 lg:py-24 bg-white scroll-mt-32"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10 lg:mb-12">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Seluruh perjalanan pelanggan dalam satu sistem.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Hubungkan tahapan layanan fisik dan digital, mulai sebelum
              kedatangan hingga setelah layanan selesai. Setiap interaksi
              menjadi bagian dari alur yang dapat dikelola dan diukur.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNEY_STEPS.map((item) => (
              <StaggerItem
                key={item.step}
                as="article"
                className="group rounded-[8px] border border-line-2027 overflow-hidden bg-white hover:border-maroon/35 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-all duration-200 flex flex-col"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.img}
                    width={768}
                    height={512}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1">
                  <span className="inline-block text-[12px] font-bold uppercase tracking-[0.09em] text-maroon mb-2">
                    {item.step}
                  </span>
                  <h3 className="text-[20px] font-extrabold tracking-[-0.025em] text-ink mb-3">
                    {item.title}
                  </h3>
                  <ul className="space-y-2 text-[14.5px] leading-[1.6] text-ink-secondary">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="text-maroon font-bold mt-0.5"
                        >
                          •
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Fitur Utama */}
      <section
        id="fitur"
        className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027 scroll-mt-32"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-12">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Fitur yang mengikuti kebutuhan layanan Anda.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pilih kemampuan yang relevan dengan perjalanan pelanggan,
              konfigurasi cabang, dan prioritas institusi. Tidak semua cabang
              membutuhkan konfigurasi yang sama.
            </p>
          </Reveal>

          {/* Group 1: Connected */}
          <div
            id="connected"
            className="grid grid-cols-1 lg:grid-cols-[0.85fr_2fr] gap-6 lg:gap-10 pb-10 mb-10 border-b border-line-2027"
          >
            <Reveal>
              <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-maroon mb-2">
                Connected
              </h3>
              <p className="text-[15px] leading-[1.7] text-ink-secondary">
                Hubungkan pelanggan, petugas, dan perangkat layanan dalam alur
                antrean yang tertata.
              </p>
            </Reveal>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ENTERPRISE_CONNECTED_FEATURES.map((f) => (
                <StaggerItem
                  key={f.title}
                  as="article"
                  className="p-6 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200"
                >
                  <h4 className="text-[16.5px] font-extrabold text-ink mb-2">
                    {f.title}
                  </h4>
                  <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                    {f.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Group 2: Perjalanan pelanggan */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_2fr] gap-6 lg:gap-10">
            <Reveal>
              <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-maroon mb-2">
                Perjalanan pelanggan
              </h3>
              <p className="text-[15px] leading-[1.7] text-ink-secondary">
                Lengkapi alur layanan sesuai kebutuhan, dari perencanaan
                kunjungan hingga komunikasi pascalayanan.
              </p>
            </Reveal>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ENTERPRISE_JOURNEY_FEATURES.map((f) => (
                <StaggerItem
                  key={f.title}
                  as="article"
                  className="p-6 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200"
                >
                  <h4 className="text-[16.5px] font-extrabold text-ink mb-2">
                    {f.title}
                  </h4>
                  <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                    {f.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          <p className="mt-8 text-[13px] text-ink-secondary">
            Ketersediaan fitur, kanal, perangkat, dan integrasi mengikuti
            konfigurasi dan lisensi yang disepakati.
          </p>
        </div>
      </section>

      {/* 4. Measured · Branch Intelligence (Deep Wine) */}
      <section
        id="measured"
        className="py-16 lg:py-20 bg-wine-dark text-white scroll-mt-32"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-8 lg:gap-12 items-end mb-10">
            <Reveal>
              <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-rose-2027/85 mb-4">
                Measured · Customer Journey Management &amp; Branch Intelligence
              </p>
              <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-white">
                Dari data layanan menjadi keputusan bisnis.
              </h2>
              <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-white/85">
                Pahami apa yang terjadi di setiap cabang, identifikasi peluang
                perbaikan, dan manfaatkan data perjalanan pelanggan untuk
                mengevaluasi kinerja operasional.
              </p>
            </Reveal>

            <Reveal
              delay={0.12}
              className="p-6 rounded-[8px] bg-white/[0.08] border border-white/15"
            >
              <strong className="block text-[17px] font-extrabold text-white mb-2">
                Lebih dari sekadar laporan statistik.
              </strong>
              <p className="text-[14.5px] leading-[1.7] text-white/80">
                Branch Intelligence membantu manajemen memahami kondisi layanan
                di jaringan cabang melalui informasi yang relevan untuk evaluasi
                dan pengambilan keputusan.
              </p>
            </Reveal>
          </div>

          {/* Dashboard Visual */}
          <Reveal className="mb-10">
            <div className="rounded-[8px] overflow-hidden bg-white shadow-[0_18px_48px_rgba(0,0,0,0.28)]">
              <picture>
                <source media="(max-width: 740px)" srcSet={biDashMobileImg} />
                <img
                  src={biDashDesktopImg}
                  width={1480}
                  height={900}
                  loading="lazy"
                  alt="Branch Performance Dashboard Exaque"
                  className="w-full h-auto block"
                />
              </picture>
            </div>
          </Reveal>

          {/* 4 BI Cards */}
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {ENTERPRISE_BI_CARDS.map((card) => (
              <StaggerItem
                key={card.title}
                as="article"
                className="p-6 rounded-[8px] bg-white/[0.07] hover:bg-white/[0.11] border border-white/15 transition-colors duration-200 flex flex-col justify-between"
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
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* BI CTA */}
          <Reveal className="flex flex-col sm:flex-row sm:items-center gap-4 pb-12 mb-12 border-b border-white/15">
            <a
              href="#kontak"
              className="group inline-flex items-center justify-center gap-3 min-h-[50px] px-6 py-3 rounded-[4px] bg-white hover:bg-rose-2027 text-wine-dark text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline shrink-0"
            >
              <span>Diskusikan kebutuhan Branch Intelligence</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <p className="text-[13.5px] leading-[1.6] text-white/75">
              Cakupan analisis disesuaikan dengan kebutuhan institusi,
              konfigurasi sistem, dan kualitas data yang tersedia.
            </p>
          </Reveal>

          {/* Measurement Flow Diagram */}
          <Reveal>
            <p className="text-[17px] font-bold text-white mb-4">
              Bagaimana data perjalanan pelanggan membantu evaluasi kinerja
              cabang?
            </p>
            <div className="rounded-[8px] overflow-hidden bg-white p-3 sm:p-5">
              <picture>
                <source
                  media="(max-width: 740px)"
                  srcSet={biDiagramMobileImg}
                />
                <img
                  src={biDiagramDesktopImg}
                  width={1440}
                  height={340}
                  loading="lazy"
                  alt="Diagram alur pengukuran dalam Customer Journey Management"
                  className="w-full h-auto block"
                />
              </picture>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Konfigurasi Solusi */}
      <section
        id="kebutuhan"
        className="py-16 lg:py-24 bg-white scroll-mt-32"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[700px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Disesuaikan dengan jaringan cabang Anda.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Exaque Enterprise ditujukan untuk institusi dengan kebutuhan
              pengelolaan layanan yang terstruktur, termasuk perbankan,
              multifinance, asuransi, dan telekomunikasi, dengan fleksibilitas
              untuk berkembang sesuai kebutuhan.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENTERPRISE_CONFIGS.map((cfg) => (
              <StaggerItem
                key={cfg.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-soft-2027 hover:border-maroon/35 hover:bg-white hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <h3 className="text-[19px] font-extrabold text-ink mb-2.5">
                  {cfg.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  {cfg.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13.5px] text-ink-secondary">
            Detail arsitektur, kompatibilitas, kapasitas, keamanan, dan dukungan
            teknis dibahas pada tahap asesmen sesuai kebutuhan institusi.
          </p>
          <p className="mt-4">
            <a
              href="#kontak"
              className="group inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Diskusikan konfigurasi yang tepat</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </p>
        </div>
      </section>

      {/* 6. Pilihan Pengelolaan (Managed Services / AntrePintar) */}
      <section
        id="managed"
        className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027 scroll-mt-32"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink mb-8">
              Pilih cara yang sesuai untuk bisnis Anda.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_12px_30px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
                  Managed Services
                </p>
                <h3 className="text-[22px] font-extrabold text-ink mb-3">
                  Tidak ingin mengelola sendiri?
                </h3>
                <p className="text-[15px] leading-[1.75] text-ink-secondary">
                  Exaque dapat membantu pengelolaan infrastruktur dan dukungan
                  sistem sesuai ruang lingkup kerja sama.{" "}
                  <span id="business-support">
                    Business Support dapat ditambahkan untuk mendampingi tim
                    Anda mengevaluasi informasi Branch Intelligence dan
                    menentukan prioritas perbaikan.
                  </span>
                </p>
              </div>
              <Link
                to="/solusi/managed-services"
                className="group mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                <span>Pelajari Managed Services</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_12px_30px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
                  AntrePintar
                </p>
                <h3 className="text-[22px] font-extrabold text-ink mb-3">
                  Butuh solusi yang lebih sederhana?
                </h3>
                <p className="text-[15px] leading-[1.75] text-ink-secondary">
                  AntrePintar ditujukan untuk kebutuhan sistem antrean yang
                  lebih praktis, sesuai skala operasional dan karakteristik
                  cabang Anda.
                </p>
              </div>
              <Link
                to="/produk/antrepintar"
                className="group mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                <span>Jelajahi AntrePintar</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 7. FAQ */}
      <FaqAccordion2027
        id="faq"
        lead="Informasi awal sebelum menentukan konfigurasi Exaque Enterprise."
        items={ENTERPRISE_FAQS}
      />

      {/* 8. Contact CTA */}
      <section id="kontak" className="py-16 bg-ink text-white scroll-mt-32">
        <Reveal className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[640px]">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-white">
              Temukan konfigurasi Exaque Enterprise yang tepat.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-white/80">
              Diskusikan kebutuhan cabang, alur pelayanan, dan sasaran
              operasional Anda bersama tim Exaque.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/kontak"
              className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(169,2,58,0.35)] no-underline"
            >
              <span>Minta demo &amp; konsultasi</span>
              <span
                aria-hidden="true"
                className="text-[18px] leading-none transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <a
              href="mailto:info@exaque.com"
              className="text-[14px] font-bold text-white/90 hover:text-white hover:underline underline-offset-4"
            >
              info@exaque.com
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
