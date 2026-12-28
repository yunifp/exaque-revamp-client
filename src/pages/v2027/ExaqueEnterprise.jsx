import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../components/common/SEOMeta";
import FaqAccordion2027 from "../../components/v2027/FaqAccordion2027";
import { useDemoModal } from "../../components/v2027/DemoModalContext";
import {
  HeroReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../components/v2027/Motion2027";

import ecosystemImg from "../../assets/v2027/enterprise-ecosystem.png";
import dashboardImg from "../../assets/v2027/dashboard.png";

const CAPABILITIES = [
  {
    symbol: "↔",
    title: "Connected",
    desc: "Kelola kedatangan, antrean, jadwal dan alur layanan.",
    to: "/solusi/manajemen-antrean",
    cta: "Manajemen Antrean",
  },
  {
    symbol: "▥",
    title: "Measured",
    desc: "Pantau kondisi layanan dan evaluasi kinerja cabang.",
    to: "/solusi/manajemen-perjalanan-pelanggan",
    cta: "Manajemen Perjalanan Pelanggan",
  },
  {
    symbol: "⚙",
    title: "Managed",
    desc: "Kelola sistem melalui layanan Exaque.",
    to: "/solusi/managed-services",
    cta: "Managed Service",
  },
];

const BP_FEATURES = [
  {
    title: "Performa cabang",
    desc: "Bandingkan indikator layanan antarcabang.",
  },
  {
    title: "Pola kunjungan",
    desc: "Pahami kapan dan untuk layanan apa pelanggan datang.",
  },
  {
    title: "Kinerja operasional",
    desc: "Tinjau distribusi aktivitas konter dan waktu tunggu.",
  },
  {
    title: "Tingkat layanan",
    desc: "Evaluasi pencapaian sasaran dan tren kinerja.",
  },
];

const COMPARISON_ROWS = [
  {
    aspect: "Investasi awal",
    self: "Infrastruktur, lisensi dan persiapan internal",
    managed: "Skema biaya sesuai penawaran dan kebutuhan",
  },
  {
    aspect: "Sumber daya IT",
    self: "Tim untuk hosting, aplikasi dan pemeliharaan",
    managed: "Dikelola Exaque dalam cakupan kontrak",
  },
  {
    aspect: "Biaya operasional",
    self: "Biaya internal dan pemeliharaan",
    managed: "Biaya layanan berlangganan sesuai kontrak",
  },
  {
    aspect: "Dukungan",
    self: "Tim internal atau mitra",
    managed: "Dukungan teknis sesuai SLA",
  },
];

const ENTERPRISE_FAQS_V11 = [
  {
    q: "Apakah Exaque Enterprise bisa dibeli secara putus?",
    a: "Tidak. Saat ini Exaque Enterprise hanya tersedia melalui skema Managed Service.",
  },
  {
    q: "Apa perbedaan Exaque Enterprise dan AntrePintar®?",
    a: "AntrePintar® berfokus pada manajemen antrean yang praktis, termasuk laporan standar. Exaque Enterprise dirancang untuk manajemen perjalanan pelanggan yang lebih kompleks dan analisis kinerja jaringan cabang.",
  },
  {
    q: "Apakah dapat digunakan pada banyak cabang?",
    a: "Exaque Enterprise dirancang untuk kebutuhan jaringan cabang; cakupan dan konfigurasi disesuaikan dengan institusi.",
  },
];

export default function ExaqueEnterprise() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Exaque Enterprise | Exaque"
        description="Platform manajemen perjalanan pelanggan untuk institusi dengan jaringan cabang berskala besar, tersedia melalui Managed Service."
        url="https://exaque.com/produk/exaque-enterprise"
        exactTitle={true}
      />

      {/* 1. Hero with Isometric Ecosystem */}
      <section className="bg-soft-2027 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
          <HeroReveal>
            <p className="text-[13px] font-semibold text-ink-secondary mb-5 flex items-center gap-2 flex-wrap">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <span>Produk</span>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Exaque Enterprise</span>
            </p>
          </HeroReveal>

          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] items-center gap-10 lg:gap-12">
            <HeroReveal className="min-w-0">
              <h1 className="text-[clamp(34px,3.6vw,52px)] font-extrabold leading-[1.13] tracking-[-0.045em] text-ink">
                <span className="block">Exaque Enterprise</span>
                <span className="block text-maroon mt-1">
                  Kelola perjalanan pelanggan. Ukur kinerja cabang.
                </span>
              </h1>
              <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[530px]">
                Platform manajemen perjalanan pelanggan untuk institusi dengan
                jaringan cabang berskala besar, tersedia melalui Managed
                Service.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openDemoModal("Exaque Enterprise")}
                  className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(169,2,58,0.22)] cursor-pointer"
                >
                  <span>Minta Demo</span>
                  <span
                    aria-hidden="true"
                    className="text-[18px] leading-none transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
                <a
                  href="#kemampuan"
                  className="inline-flex items-center justify-center min-h-[54px] px-6 py-3 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
                >
                  Lihat kemampuan
                </a>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.14} direction="right" className="min-w-0">
              <div className="overflow-hidden rounded-[8px] bg-white border border-line-2027 shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
                <img
                  src={ecosystemImg}
                  width={1672}
                  height={941}
                  alt="Ekosistem Exaque Enterprise: janji temu dan tiket ponsel, check-in QR, ruang tunggu, layanan konter, umpan balik pelanggan, serta dashboard Branch Performance"
                  fetchPriority="high"
                  className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 2. Seluruh perjalanan pelanggan dalam satu sistem */}
      <section
        id="kemampuan"
        className="py-16 lg:py-24 bg-white scroll-mt-24"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Seluruh perjalanan pelanggan dalam satu sistem.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <StaggerItem
                key={cap.title}
                as="article"
                className="p-7 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 rounded-[6px] bg-rose-2027 text-maroon font-bold text-[18px] grid place-items-center mb-4"
                  >
                    {cap.symbol}
                  </span>
                  <h3 className="text-[22px] font-extrabold text-ink mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-ink-secondary">
                    {cap.desc}
                  </p>
                </div>
                <Link
                  to={cap.to}
                  className="group mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                >
                  <span>{cap.cta}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Branch Performance */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[760px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Branch Performance: dari data layanan menjadi keputusan bisnis.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-12 items-center">
            <Reveal direction="left">
              <div className="overflow-hidden rounded-[8px] border border-line-2027 bg-white shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
                <img
                  src={dashboardImg}
                  alt="Dashboard kinerja cabang Exaque"
                  loading="lazy"
                  className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </Reveal>

            <StaggerGrid className="grid gap-4">
              {BP_FEATURES.map((f) => (
                <StaggerItem
                  key={f.title}
                  className="p-5 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_10px_24px_rgba(33,31,35,0.06)] transition-all duration-200"
                >
                  <h3 className="text-[18px] font-extrabold text-ink mb-1.5">
                    {f.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                    {f.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 4. Managed Service dibanding pengelolaan mandiri */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[760px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Managed Service dibanding pengelolaan mandiri.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Exaque Enterprise tersedia hanya melalui Managed Service.
              Pengelolaan mandiri berikut adalah pembanding umum, bukan opsi
              pembelian Exaque Enterprise.
            </p>
          </Reveal>

          <Reveal className="rounded-[8px] border border-line-2027 bg-white p-5 sm:p-6 shadow-[0_6px_22px_rgba(33,31,35,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b-2 border-line-2027 text-ink">
                    <th scope="col" className="py-3 pr-4 font-bold w-[22%]">
                      Aspek
                    </th>
                    <th scope="col" className="py-3 px-4 font-bold w-[39%]">
                      Kelola mandiri
                    </th>
                    <th
                      scope="col"
                      className="py-3 pl-4 font-bold text-maroon w-[39%]"
                    >
                      Managed Service Exaque
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-2027 text-ink-secondary">
                  {COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.aspect}
                      className="hover:bg-soft-2027/70 transition-colors"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-ink">
                        {row.aspect}
                      </td>
                      <td className="py-3.5 px-4">{row.self}</td>
                      <td className="py-3.5 pl-4 text-ink bg-rose-2027/40 font-medium">
                        {row.managed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Mana produk yang tepat? */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="mb-8">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Mana produk yang tepat?
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/40 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-[6px] bg-rose-2027 text-maroon font-bold text-[18px] grid place-items-center mb-4"
                >
                  ▤
                </span>
                <h3 className="text-[22px] font-extrabold text-ink mb-2">
                  AntrePintar®
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  Sistem antrean praktis dengan perangkat fleksibel, pengukuran
                  dasar, dan opsi pengelolaan berlangganan.
                </p>
              </div>
              <Link
                to="/produk/antrepintar"
                className="group mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                <span>Lihat produk</span>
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
              className="p-7 rounded-[8px] bg-white border border-maroon/35 shadow-[0_8px_24px_rgba(169,2,58,0.06)] flex flex-col justify-between"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-[6px] bg-rose-2027 text-maroon font-bold text-[18px] grid place-items-center mb-4"
                >
                  ▥
                </span>
                <h3 className="text-[22px] font-extrabold text-ink mb-2">
                  Exaque Enterprise
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  Manajemen perjalanan pelanggan untuk kebutuhan layanan
                  kompleks dan jaringan cabang berskala besar.
                </p>
              </div>
              <span className="mt-6 inline-block text-[13px] font-bold text-maroon">
                Produk yang sedang dilihat
              </span>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 6. FAQ */}
      <FaqAccordion2027 id="faq" items={ENTERPRISE_FAQS_V11} />

      {/* 7. CTA Minta Demo */}
      <section className="py-16 bg-ink text-white">
        <Reveal className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[640px]">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-white">
              Lihat langsung bagaimana solusi Exaque bekerja.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-white/80">
              Kenali produk dan cara penerapannya di lingkungan pelayanan Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Exaque Enterprise")}
            className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(169,2,58,0.35)] cursor-pointer shrink-0"
          >
            <span>Minta Demo</span>
            <span
              aria-hidden="true"
              className="text-[18px] leading-none transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </Reveal>
      </section>
    </div>
  );
}
