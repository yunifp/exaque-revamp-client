import React, { useState } from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../components/common/SEOMeta";
import { useDemoModal } from "../components/v2027/DemoModalContext";
import {
  HeroReveal,
  Reveal,
} from "../components/v2027/Motion2027";
import videoThumb from "../assets/v2027/v17-panduan-keandalan-antrean-ponsel-1.jpg";
import indosatLogo from "../assets/v2027/indosat.png";

const PAGE_URL = "https://exaque.com/panduan-keandalan-antrean-ponsel";
const OG_IMAGE = "https://exaque.com/og-panduan-antrean-ponsel.jpg";
const YOUTUBE_EMBED =
  "https://www.youtube-nocookie.com/embed/XJt0elOdlis?autoplay=1&rel=0&playsinline=1";
const YOUTUBE_WATCH = "https://www.youtube.com/watch?v=XJt0elOdlis";

const TOC_ITEMS = [
  { href: "#uji-1", label: "Status antrean" },
  { href: "#uji-2", label: "Pemanggilan" },
  { href: "#uji-3", label: "Gangguan koneksi" },
  { href: "#uji-4", label: "Dukungan & SLA" },
];

const EVALUATION_AREAS = [
  {
    id: "uji-1",
    num: "01.",
    title: "Status antrean sesuai kondisi pelayanan",
    hasAsterisk: true,
    intro:
      "Pelanggan perlu mengetahui perkembangan antreannya. Informasi yang tertinggal dapat membuat pelanggan tetap menunggu ketika gilirannya sudah dipanggil.",
    tests: [
      "Ambil nomor melalui ponsel, lalu lakukan pemanggilan dari aplikasi petugas.",
      "Bandingkan nomor, status, dan konter tujuan pada kedua sisi.",
      "Periksa apakah pembaruan berjalan otomatis dan apakah gangguan koneksi terlihat jelas.",
    ],
    watch:
      "Pelanggan harus berulang kali menyegarkan halaman atau tidak dapat mengetahui apakah informasi yang dilihat masih berlaku.",
    footnote: (
      <>
        *Selagi <em>browser</em> masih dibuka
      </>
    ),
  },
  {
    id: "uji-2",
    num: "02.",
    title: "Pemanggilan antrean jelas dan mudah dipahami",
    intro:
      "Saat nomor antrean dipanggil, pelanggan harus mendapatkan informasi yang jelas mengenai gilirannya dan lokasi pelayanan yang harus dituju.",
    tests: [
      "Uji pemanggilan, panggil ulang, dan penanganan pelanggan yang belum hadir.",
      "Periksa kesesuaian informasi pada ponsel, layar, atau kanal pemanggilan yang digunakan.",
      "Uji saat halaman berada di latar belakang dan layar ponsel terkunci; catat batasan serta alternatif pemberitahuannya.",
    ],
    watch: (
      <>
        Notifikasi dijanjikan tanpa penjelasan tentang izin, perangkat,{" "}
        <em>browser</em>, dan kondisi yang diperlukan.
      </>
    ),
  },
  {
    id: "uji-3",
    num: "03.",
    title: "Nomor antrean tidak hilang saat koneksi terputus",
    intro:
      "Koneksi dapat terganggu. Evaluasi perlu mencakup kejelasan status, konsistensi data, dan prosedur agar pelayanan dapat dilanjutkan.",
    tests: [
      "Putuskan koneksi ponsel pelanggan, lalu sambungkan kembali.",
      "Simulasikan gangguan koneksi perangkat petugas di lingkungan pengujian.",
      "Periksa apakah tiket tetap dikenali, status kembali sesuai, dan tidak terjadi pencatatan ganda.",
    ],
    watch:
      "Tampilan tetap seolah normal saat koneksi terputus, tiket terduplikasi, atau petugas tidak memiliki prosedur pelayanan sementara.",
  },
  {
    id: "uji-4",
    num: "04.",
    title: "Dukungan operasional dan SLA yang jelas",
    intro:
      "Pastikan tim cabang maupun kantor pusat mudah mendapatkan bantuan saat terjadi gangguan, dengan prosedur penanganan dan SLA yang jelas.",
    tests: [
      "Minta penjelasan cakupan dan jam dukungan, target respons, serta jalur eskalasi.",
      "Periksa catatan kejadian yang tersedia untuk menelusuri masalah.",
      "Tinjau bagaimana masalah berulang dievaluasi dan tindakan perbaikannya ditindaklanjuti.",
    ],
    watch:
      "Dukungan hanya dijelaskan sebagai “hubungi kami jika ada masalah”, tanpa proses dan penanggung jawab yang jelas.",
  },
];

export default function PanduanKeandalanAntreanPonsel() {
  const { openDemoModal } = useDemoModal();
  const [playVideo, setPlayVideo] = useState(false);

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "4 Cara Memilih Antrean Ponsel yang Andal",
        description:
          "Panduan praktis bagi tim operasional, CX, dan IT untuk memilih dan menguji keandalan sistem antrean ponsel sebelum diterapkan di cabang.",
        image: OG_IMAGE,
        mainEntityOfPage: PAGE_URL,
        author: {
          "@type": "Organization",
          name: "Exaque",
          url: "https://exaque.com",
        },
        publisher: {
          "@type": "Organization",
          name: "PT Exaque Mandiri Makmur",
          url: "https://exaque.com",
        },
      },
      {
        "@type": "HowTo",
        name: "4 Cara Memilih Antrean Ponsel yang Andal",
        step: EVALUATION_AREAS.map((area, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: area.title,
          text: area.intro,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: "https://exaque.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Panduan Keandalan Antrean Ponsel",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "VideoObject",
        name: "Ilustrasi Perjalanan Pelanggan dengan Antrean Ponsel Exaque",
        description:
          "Ilustrasi dari mengambil nomor hingga kembali untuk dilayani menggunakan antrean ponsel.",
        thumbnailUrl: OG_IMAGE,
        embedUrl: "https://www.youtube-nocookie.com/embed/XJt0elOdlis",
        contentUrl: YOUTUBE_WATCH,
        uploadDate: "2026-12-17",
      },
    ],
  };

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="4 Cara Memilih Antrean Ponsel yang Andal | Exaque"
        description="Apakah sistem antrean ponsel Anda sudah andal? Panduan praktis untuk tim operasional, CX, dan IT."
        image={OG_IMAGE}
        url={PAGE_URL}
        type="article"
        exactTitle={true}
        schemaData={schemaData}
      />

      {/* 1. HERO */}
      <section className="bg-soft-2027 border-b border-line-2027 py-14 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <HeroReveal>
            <nav className="text-[13px] text-ink-secondary mb-6 flex flex-wrap items-center gap-1.5">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span>/</span>
              <span>Sumber Daya</span>
              <span>/</span>
              <span className="text-ink font-semibold">
                Panduan Keandalan Antrean Ponsel
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  4 cara memilih antrean ponsel{" "}
                  <span className="text-maroon">yang andal.</span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Apakah sistem antrean ponsel Anda sudah andal? Panduan praktis
                  untuk tim operasional, CX, dan IT.
                </p>
                <a
                  href="#uji-1"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5"
                >
                  Jelajahi 4 cara <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-black shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)] aspect-video relative">
                  {playVideo ? (
                    <iframe
                      src={YOUTUBE_EMBED}
                      title="Ilustrasi perjalanan pelanggan dengan antrean ponsel"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayVideo(true)}
                      aria-label="Putar video ilustrasi perjalanan pelanggan"
                      className="group relative w-full h-full block cursor-pointer"
                    >
                      <img
                        src={videoThumb}
                        alt="Cuplikan video Exaque: ilustrasi perjalanan pelanggan dengan antrean ponsel"
                        fetchPriority="high"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center"
                      >
                        <span className="w-16 h-16 rounded-full bg-maroon/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-7 h-7 ml-1"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </span>
                    </button>
                  )}
                </div>
                <div className="mt-3 text-[13px] text-ink-secondary">
                  <a
                    href={YOUTUBE_WATCH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-maroon hover:underline underline-offset-4"
                  >
                    Tonton video di YouTube ↗
                  </a>
                  <p className="mt-1">
                    Ilustrasi dari mengambil nomor hingga kembali untuk
                    dilayani, bukan hasil pengujian. Video membutuhkan koneksi
                    internet.
                  </p>
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* STICKY SUB-NAV */}
      <nav
        aria-label="Navigasi panduan"
        className="sticky top-[76px] lg:top-[84px] z-30 bg-white/95 backdrop-blur border-b border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-ink-secondary">
            4 cara memilih
          </span>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13.5px] font-semibold">
            {TOC_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-ink-secondary hover:text-maroon transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* 2. EMPAT AREA EVALUASI */}
      <section className="py-16 md:py-22">
        <div className="max-w-[960px] mx-auto px-5 md:px-6 divide-y divide-line-2027">
          {EVALUATION_AREAS.map((area, idx) => (
            <Reveal
              key={area.id}
              className={`${idx === 0 ? "pb-12 md:pb-16" : idx === EVALUATION_AREAS.length - 1 ? "pt-12 md:pt-16" : "py-12 md:py-16"}`}
            >
              <section id={area.id} className="scroll-mt-36">
                <h2 className="text-[24px] md:text-[30px] font-extrabold tracking-[-0.025em] leading-[1.2] text-ink mb-3 flex items-baseline gap-3">
                  <span className="text-maroon shrink-0">{area.num}</span>
                  <span>
                    {area.title}
                    {area.hasAsterisk && (
                      <sup className="text-maroon ml-1">*</sup>
                    )}
                  </span>
                </h2>
                <p className="text-[15.5px] md:text-[16.5px] text-ink-secondary leading-[1.7] mb-6">
                  {area.intro}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-7 p-6 rounded-xl border border-line-2027 bg-white">
                    <h3 className="text-[15.5px] font-bold text-ink mb-3">
                      Yang perlu Anda uji atau tanyakan
                    </h3>
                    <ul className="space-y-2.5 text-[14.5px] text-ink-secondary leading-[1.62]">
                      {area.tests.map((t) => (
                        <li key={t} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-maroon mt-2 shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <aside className="md:col-span-5 p-6 rounded-xl border border-maroon/20 bg-rose-2027/45">
                    <h3 className="text-[15.5px] font-bold text-maroon mb-2.5">
                      Perlu dicermati
                    </h3>
                    <p className="text-[14.5px] text-ink leading-[1.65]">
                      {area.watch}
                    </p>
                  </aside>
                </div>

                {area.footnote && (
                  <p className="mt-3 text-[13px] text-ink-secondary">
                    {area.footnote}
                  </p>
                )}
              </section>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. STUDI KASUS INDOSAT LINK */}
      <section className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="p-7 md:p-9 rounded-xl border border-line-2027 bg-white flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-[680px]">
                <img
                  src={indosatLogo}
                  alt="Indosat Ooredoo Hutchison"
                  className="h-9 md:h-10 w-auto object-contain mb-4"
                />
                <h2 className="text-[24px] md:text-[30px] font-extrabold tracking-[-0.02em] text-ink mb-2">
                  Tiga tahun tanpa insiden aplikasi.
                </h2>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Pelajari bagaimana implementasi <em>Mobile Ticket</em> di
                  jaringan layanan nasional Indosat dikelola, termasuk
                  arsitektur, keamanan dan hasil penerapan.
                </p>
              </div>
              <Link
                to="/informasi/studi-kasus"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all shrink-0"
              >
                Lihat studi kasus Indosat <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. PENDEKATAN EXAQUE */}
      <section className="py-14 md:py-18">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Pendekatan Exaque
                </p>
                <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.025em] leading-[1.18] text-ink">
                  Mulai dari kondisi cabang Anda.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-3.5 text-[15.5px] text-ink-secondary leading-[1.7]">
                <p>
                  Bagi Exaque, evaluasi antrean ponsel perlu mencakup pengalaman
                  pelanggan, kemudahan kerja petugas, dan dukungan operasional.
                  Ketiganya menjadi dasar untuk membahas solusi yang sesuai
                  dengan kebutuhan pelayanan.
                </p>
                <p>Ceritakan alur pelayanan dan kendala yang ingin Anda atasi.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Diskusikan kebutuhan antrean ponsel Anda.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Diskusikan kebutuhan sistem manajemen antrean dan perjalanan
              pelanggan bersama tim Exaque.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Manajemen Antrean")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
