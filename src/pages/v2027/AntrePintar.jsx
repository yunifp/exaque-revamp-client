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
  ANTREPINTAR_COMPONENTS,
  ANTREPINTAR_DEPLOY_TABLE,
  ANTREPINTAR_FAQS,
  ANTREPINTAR_SECTION_NAV,
} from "../../data/v2027/pagesData";

import heroAntrePintarImg from "../../assets/v2027/asset17.jpg";
import step1Img from "../../assets/v2027/asset18.jpg";
import step2Img from "../../assets/v2027/asset19.jpg";
import step3Img from "../../assets/v2027/asset20.jpg";
import monitorExampleImg from "../../assets/v2027/asset21.png";

const STEPS = [
  {
    number: "Langkah 1",
    title: "Ambil nomor antrean",
    desc: "Pilih layanan melalui kios di cabang atau gunakan ponsel dengan Pintar Mobile pada penerapan Managed Services.",
    tags: ["Kios tiket", "Pintar Mobile*"],
    img: step1Img,
    alt: "Pelanggan memindai QR untuk mengambil nomor lewat ponsel",
  },
  {
    number: "Langkah 2",
    title: "Tunggu dan dipanggil",
    desc: "Monitor menampilkan nomor dan konter tujuan, disertai panggilan suara sesuai konfigurasi.",
    tags: ["Monitor", "Panggilan suara"],
    img: step2Img,
    alt: "Pelanggan menunggu dengan monitor panggilan antrean",
  },
  {
    number: "Langkah 3",
    title: "Dilayani di konter",
    desc: "Petugas memanggil nomor dan mengelola proses layanan melalui Pintar Counter berbasis browser.",
    tags: ["Pintar Counter"],
    img: step3Img,
    alt: "Petugas konter melayani pelanggan menggunakan komputer",
  },
];

export default function AntrePintar() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="AntrePintar — Sistem Antrean Praktis untuk Kebutuhan Cabang | Exaque"
        description="Tata alur pelanggan sejak mengambil nomor hingga selesai dilayani. Mulai dari sistem lokal yang sederhana atau pilih pengelolaan oleh Exaque sesuai kebutuhan operasional."
        url="https://exaque.com/produk/antrepintar"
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
              <span className="text-ink">AntrePintar</span>
            </p>
            <h1 className="text-[clamp(36px,3.82vw,56px)] font-extrabold leading-[1.12] tracking-[-0.045em] text-ink">
              AntrePintar
            </h1>
            <p className="mt-4 text-[18px] lg:text-[20px] font-bold leading-[1.45] text-ink max-w-[530px]">
              Sistem antrean praktis untuk kebutuhan cabang Anda.
            </p>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[530px]">
              Tata alur pelanggan sejak mengambil nomor hingga selesai dilayani.
              Mulai dari sistem lokal yang sederhana atau pilih pengelolaan oleh
              Exaque sesuai kebutuhan operasional.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#kontak"
                className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(169,2,58,0.22)] no-underline"
              >
                <span>Ajukan pilot satu cabang</span>
                <span
                  aria-hidden="true"
                  className="text-[18px] leading-none transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#penerapan"
                className="inline-flex items-center justify-center min-h-[54px] px-6 py-3 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
              >
                Bandingkan cara penerapan
              </a>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.14} direction="right" className="min-w-0">
            <div className="overflow-hidden rounded-[8px] shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
              <img
                src={heroAntrePintarImg}
                width={768}
                height={512}
                alt="Pelanggan mengambil tiket antrean dari kios di cabang layanan"
                fetchPriority="high"
                className="w-full aspect-[1.21] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* Sticky Sub-Navigation */}
      <ProductSectionNav items={ANTREPINTAR_SECTION_NAV} />

      {/* 2. Cara Kerja (3 Langkah) */}
      <section id="cara-kerja" className="py-16 lg:py-24 bg-white scroll-mt-32">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10 lg:mb-12">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Tiga langkah, dari datang sampai dilayani.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Alur sederhana yang mudah dipahami pelanggan dan petugas, dengan
              pilihan kanal antrean sesuai model penerapan.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <StaggerItem
                key={step.number}
                as="article"
                className="group rounded-[8px] border border-line-2027 overflow-hidden bg-white hover:border-maroon/35 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-all duration-200 flex flex-col"
              >
                <div className="overflow-hidden">
                  <img
                    src={step.img}
                    width={768}
                    height={512}
                    alt={step.alt}
                    loading="lazy"
                    className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-maroon mb-2">
                      {step.number}
                    </p>
                    <h3 className="text-[20px] font-extrabold tracking-[-0.025em] text-ink mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-2.5 py-1 rounded-[4px] bg-rose-2027 text-maroon text-[12px] font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-4 text-[12px] text-[#706b70]">
            *Pintar Mobile tersedia melalui opsi Managed Services sesuai
            konfigurasi.
          </p>
        </div>
      </section>

      {/* 3. Komponen AntrePintar */}
      <section
        id="fitur"
        className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027 scroll-mt-32"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
          <Reveal className="min-w-0">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Komponen AntrePintar.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Kebutuhan dasar sistem antrean, dari titik pengambilan nomor
              hingga pemanggilan di konter, tanpa harus menggunakan fitur yang
              belum dibutuhkan.
            </p>
            <div className="mt-7 overflow-hidden rounded-[8px] border border-line-2027 shadow-sm group">
              <img
                src={monitorExampleImg}
                width={1200}
                height={670}
                loading="lazy"
                alt="Contoh monitor antrean: nomor A017 dipanggil ke Konter 3"
                className="w-full h-auto block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          <StaggerGrid className="min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ANTREPINTAR_COMPONENTS.map((comp) => (
              <StaggerItem
                key={comp.title}
                as="article"
                className="p-5 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[17px] font-extrabold text-ink mb-2">
                    {comp.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                    {comp.desc}
                  </p>
                </div>
                <small className="mt-4 block text-[12px] font-semibold text-maroon">
                  {comp.badge}
                </small>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Cara Penerapan (Stand-alone vs Managed Services) */}
      <section id="penerapan" className="py-16 lg:py-24 bg-white scroll-mt-32">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[700px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Stand-alone atau Managed Services?
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pertimbangkan cara pelanggan mengambil nomor, kesiapan
              infrastruktur, dan kebutuhan dukungan operasional sebelum
              menentukan model penerapan.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] border border-line-2027 bg-soft-2027 hover:border-maroon/35 hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200"
            >
              <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-2.5">
                Stand-alone
              </p>
              <h3 className="text-[21px] font-extrabold text-ink mb-2.5">
                Sistem lokal di cabang
              </h3>
              <p className="text-[15px] leading-[1.7] text-ink-secondary">
                Untuk cabang yang membutuhkan antrean dasar melalui kios,
                monitor, panggilan suara, dan aplikasi konter yang berjalan
                lokal.
              </p>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] border border-maroon/30 bg-rose-2027/50 hover:border-maroon/50 hover:shadow-[0_10px_26px_rgba(169,2,58,0.08)] transition-all duration-200"
            >
              <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-2.5">
                Managed Services
              </p>
              <h3 className="text-[21px] font-extrabold text-ink mb-2.5">
                Pengelolaan oleh Exaque
              </h3>
              <p className="text-[15px] leading-[1.7] text-ink-secondary">
                Untuk kebutuhan pengelolaan infrastruktur dan dukungan dari
                Exaque, dengan opsi antrean ponsel melalui Pintar Mobile.
              </p>
            </StaggerItem>
          </StaggerGrid>

          {/* Comparison Table */}
          <Reveal className="rounded-[8px] border border-line-2027 bg-white p-5 sm:p-6 shadow-[0_6px_22px_rgba(33,31,35,0.04)]">
            <div
              className="overflow-x-auto"
              tabIndex={0}
              aria-label="Perbandingan stand-alone dan Managed Services"
            >
              <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b-2 border-line-2027 text-ink">
                    <th scope="col" className="py-3 pr-4 font-bold w-[24%]">
                      Aspek
                    </th>
                    <th scope="col" className="py-3 px-4 font-bold w-[38%]">
                      Stand-alone
                    </th>
                    <th
                      scope="col"
                      className="py-3 pl-4 font-bold text-maroon w-[38%]"
                    >
                      Managed Services
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-2027 text-ink-secondary">
                  {ANTREPINTAR_DEPLOY_TABLE.map((row) => (
                    <tr
                      key={row.aspect}
                      className="hover:bg-soft-2027/70 transition-colors"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-ink align-top">
                        {row.aspect}
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        {row.standalone}
                      </td>
                      <td className="py-3.5 pl-4 align-top text-ink bg-rose-2027/40">
                        {row.managed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[12.5px] leading-[1.6] text-ink-secondary">
              Perubahan model penerapan dapat didiskusikan setelah evaluasi
              perangkat, lisensi, dan infrastruktur cabang.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5. Perbandingan Produk */}
      <section
        id="perbandingan"
        className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027 scroll-mt-32"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[700px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              AntrePintar atau Exaque Enterprise?
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pilihan terbaik bukan selalu sistem yang lebih kompleks, tetapi
              sistem yang sesuai dengan kebutuhan layanan dan skala operasional
              Anda.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_12px_30px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[22px] font-extrabold text-ink mb-2">
                  AntrePintar
                </h3>
                <p className="text-[15.5px] font-bold text-maroon mb-2.5">
                  Fokus pada kebutuhan antrean dasar.
                </p>
                <p className="text-[15px] leading-[1.7] text-ink-secondary mb-4">
                  Untuk institusi yang membutuhkan pengelolaan antrean praktis
                  dengan konfigurasi yang lebih sederhana.
                </p>
                <ul className="space-y-2 text-[14.5px] text-ink-secondary">
                  <li className="flex items-start gap-2.5">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Pengambilan nomor dan pemanggilan</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Aplikasi konter berbasis browser</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Stand-alone atau Managed Services</span>
                  </li>
                </ul>
              </div>
              <a
                href="#kontak"
                className="group mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                <span>Diskusikan AntrePintar</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_12px_30px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[22px] font-extrabold text-ink mb-2">
                  Exaque Enterprise
                </h3>
                <p className="text-[15.5px] font-bold text-maroon mb-2.5">
                  Fokus pada perjalanan pelanggan dan kinerja cabang.
                </p>
                <p className="text-[15px] leading-[1.7] text-ink-secondary mb-4">
                  Untuk institusi yang membutuhkan pengelolaan layanan lebih
                  kompleks dan pengukuran kinerja secara terstruktur.
                </p>
                <ul className="space-y-2 text-[14.5px] text-ink-secondary">
                  <li className="flex items-start gap-2.5">
                    <span className="text-maroon font-bold">✓</span>
                    <span>
                      Manajemen antrean dan Customer Journey Management
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Analitik dan pengukuran kinerja</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Konfigurasi modular sesuai kebutuhan institusi</span>
                  </li>
                </ul>
              </div>
              <Link
                to="/produk/exaque-enterprise"
                className="group mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                <span>Diskusikan Exaque Enterprise</span>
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

      {/* 6. FAQ */}
      <FaqAccordion2027
        id="faq"
        lead="Informasi awal untuk menentukan konfigurasi AntrePintar."
        items={ANTREPINTAR_FAQS}
      />

      {/* 7. Pilot CTA (Deep Wine) */}
      <section
        id="kontak"
        className="py-16 bg-wine-dark text-white scroll-mt-32"
      >
        <Reveal className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[640px]">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-white">
              Mulai dari satu cabang.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-white/85">
              Diskusikan kebutuhan, rencanakan konfigurasi, lakukan pilot, dan
              evaluasi hasilnya bersama tim Exaque sebelum menentukan langkah
              berikutnya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/kontak"
              className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-white hover:bg-rose-2027 text-wine-dark text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
            >
              <span>Ajukan pilot</span>
              <span
                aria-hidden="true"
                className="text-[18px] leading-none transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              to="/solusi/managed-services"
              className="group inline-flex items-center gap-2 text-[14px] font-bold text-white/90 hover:text-white hover:underline underline-offset-4"
            >
              <span>Pelajari Managed Services</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
