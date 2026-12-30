import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import FaqAccordion2027 from "../../../components/v2027/FaqAccordion2027";
import { useDemoModal } from "../../../components/v2027/DemoModalContext";
import {
  HeroReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";
import journeyBeforeImg from "../../../assets/v2027/v19r-ee-sebelum-kunjungan.webp";
import journeyAtImg from "../../../assets/v2027/v19r-ee-pelayanan-konter.webp";
import journeyAfterImg from "../../../assets/v2027/v19r-ee-umpan-balik.webp";

const JOURNEY_PHASES = [
  {
    title: "Sebelum pelayanan",
    img: journeyBeforeImg,
    alt: "Pelanggan menyiapkan kunjungan melalui ponsel",
    desc: "Berikan pilihan dan kejelasan sebelum pelanggan datang.",
    bullets: [
      "Penjadwalan janji temu.",
      "Konfirmasi dan pengingat jadwal sesuai kanal yang tersedia.",
    ],
    dataText: "Preferensi waktu kunjungan, volume janji temu, dan kehadiran.",
  },
  {
    title: "Saat pelayanan",
    img: journeyAtImg,
    alt: "Petugas melayani pelanggan menggunakan aplikasi Exaque Counter.",
    desc: "Arahkan pelanggan ke layanan sesuai kebutuhannya.",
    bullets: [
      <>
        <em>Check-in</em>, manajemen antrean dan pemanggilan.
      </>,
      "Alur layanan dan perpindahan antar layanan sesuai konfigurasi.",
    ],
    dataText: "Waktu tunggu, durasi layanan, volume dan alur pelayanan.",
  },
  {
    title: "Setelah pelayanan",
    img: journeyAfterImg,
    alt: "Pelanggan menggunakan ponsel setelah berkunjung",
    desc: "Pahami hasil pelayanan dan masukan pelanggan.",
    bullets: [
      "Penyelesaian dan pencatatan hasil pelayanan.",
      "Umpan balik pelanggan sesuai modul yang tersedia.",
    ],
    dataText: "Hasil pelayanan dan masukan pelanggan yang tersedia.",
  },
];

const BRANCH_BARS = [
  { name: "Cabang A", width: "41.667%", label: "5 mnt", attention: false },
  { name: "Cabang B", width: "91.667%", label: "11 mnt", attention: true },
  { name: "Cabang C", width: "50%", label: "6 mnt", attention: false },
  { name: "Cabang D", width: "66.667%", label: "8 mnt", attention: false },
];

const PERF_FEATURES = [
  {
    title: "Kinerja jaringan cabang",
    desc: "Bandingkan indikator pelayanan antarcabang dengan definisi yang konsisten.",
  },
  {
    title: "Pola kunjungan dan kebutuhan",
    desc: "Pahami kapan pelanggan datang dan jenis layanan yang dibutuhkan.",
  },
  {
    title: "Pemanfaatan sumber daya",
    desc: "Tinjau distribusi aktivitas petugas dan penggunaan konter.",
  },
  {
    title: "Tren dan tingkat layanan",
    desc: "Evaluasi perubahan indikator dari waktu ke waktu terhadap target yang ditetapkan.",
  },
];

const BUSINESS_QUESTIONS = [
  {
    q: "Cabang mana yang membutuhkan perhatian?",
    a: "Identifikasi perbedaan waktu tunggu dan tingkat layanan untuk menentukan prioritas evaluasi.",
  },
  {
    q: "Kapan permintaan layanan berubah?",
    a: "Kenali pola kunjungan berdasarkan periode, jenis layanan dan tahapan perjalanan.",
  },
  {
    q: "Apakah kapasitas pelayanan sesuai kebutuhan?",
    a: "Tinjau hubungan antara volume kunjungan, aktivitas konter dan durasi pelayanan.",
  },
  {
    q: "Apakah perubahan operasional memberikan hasil?",
    a: "Bandingkan indikator pada periode yang sebanding sebelum dan sesudah penyesuaian.",
  },
];

const INSIGHT_LOOP = [
  { title: "Data", desc: "Catat interaksi pada tahapan yang digunakan." },
  { title: "Wawasan", desc: "Kenali pola serta indikator pelayanan." },
  { title: "Prioritas", desc: "Tentukan kebutuhan evaluasi." },
  { title: "Evaluasi", desc: "Tinjau perubahan indikator." },
];

const FAQ_ITEMS = [
  {
    q: "Apa perbedaan Manajemen Antrean dan Manajemen Perjalanan Pelanggan?",
    a: "Manajemen Antrean mengatur alur sejak kedatangan hingga pelayanan serta laporan operasional. Manajemen Perjalanan Pelanggan menghubungkan tahapan sebelum, saat, dan setelah pelayanan serta pengukuran kinerja.",
  },
  {
    q: "Apakah semua modul harus diaktifkan?",
    a: "Tidak. Modul disesuaikan dengan kebutuhan dan konfigurasi yang disepakati.",
  },
  {
    q: "Apakah data dapat digunakan untuk membandingkan cabang?",
    a: "Ya, sesuai konfigurasi, definisi indikator yang konsisten, dan ketersediaan data.",
  },
  {
    q: "Apakah Exaque Enterprise dapat dibeli secara putus?",
    a: "Saat ini Exaque Enterprise tersedia hanya melalui Managed Service.",
  },
];

export default function SolusiManajemenPerjalanan() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="Manajemen Perjalanan Pelanggan | Exaque"
        description="Setiap interaksi berarti. Setiap perjalanan dapat diukur. Hubungkan pengalaman pelanggan sebelum, saat, dan setelah pelayanan serta pantau Branch Performance."
        url="https://exaque.com/solusi/manajemen-perjalanan-pelanggan"
        exactTitle={true}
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
              <span>Solusi</span>
              <span>/</span>
              <span className="text-ink font-semibold">
                Manajemen Perjalanan Pelanggan
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-3">
                  <em>Measured</em> · Manajemen Perjalanan Pelanggan
                </p>
                <h1 className="text-[34px] sm:text-[42px] lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Setiap interaksi berarti.{" "}
                  <span className="text-maroon block mt-1">
                    Setiap perjalanan dapat diukur.
                  </span>
                </h1>
                <p className="text-[15.5px] md:text-[16.5px] text-ink-secondary leading-[1.68] mb-7">
                  Hubungkan pengalaman pelanggan sebelum, saat dan setelah
                  pelayanan. Pahami kinerja perjalanan pelanggan serta performa
                  jaringan cabang melalui data yang relevan.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDemoModal("Manajemen Perjalanan Pelanggan")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href="#branch-performance"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Lihat <em>Branch Performance</em>
                  </a>
                </div>
              </div>

              {/* Hero Triptych 3 Foto Vertikal */}
              <div className="lg:col-span-7">
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                  {[
                    {
                      img: journeyBeforeImg,
                      alt: "Pelanggan membuat janji temu di ponsel sebelum datang ke cabang",
                      label: "Sebelum pelayanan",
                    },
                    {
                      img: journeyAtImg,
                      alt: "Petugas melayani pelanggan menggunakan aplikasi Exaque Counter",
                      label: "Saat pelayanan",
                    },
                    {
                      img: journeyAfterImg,
                      alt: "Pelanggan memberikan penilaian melalui ponsel setelah selesai dilayani",
                      label: "Setelah pelayanan",
                    },
                  ].map((panel) => (
                    <figure
                      key={panel.label}
                      className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_14px_32px_-20px_rgba(35,10,20,0.22)] flex flex-col"
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-soft-2027">
                        <img
                          src={panel.img}
                          alt={panel.alt}
                          fetchPriority="high"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="py-2.5 px-2 text-center text-[11.5px] sm:text-[13px] font-bold text-ink bg-white border-t border-line-2027">
                        {panel.label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. ROADMAP 3 TAHAPAN */}
      <section id="cara-kerja" className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Kelola perjalanan pelanggan secara menyeluruh.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Sistem antrean adalah bagian dari perjalanan pelanggan.
                Manajemen Perjalanan Pelanggan menghubungkan tahapan yang lebih
                luas agar pengalaman dan kinerja pelayanan dapat dipahami secara
                utuh.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNEY_PHASES.map((phase) => (
              <StaggerItem key={phase.title}>
                <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <div className="px-5 py-3.5 bg-soft-2027 border-b border-line-2027">
                    <h3 className="text-[17px] font-bold text-ink">
                      {phase.title}
                    </h3>
                  </div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-soft-2027 border-b border-line-2027">
                    <img
                      src={phase.img}
                      alt={phase.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[14.5px] text-ink-secondary leading-[1.62] mb-3.5">
                      {phase.desc}
                    </p>
                    <ul className="space-y-1.5 text-[14px] text-ink-secondary mb-5">
                      {phase.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-maroon mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                      <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-maroon mb-1">
                        Data yang dapat dipahami
                      </p>
                      <p className="text-[13.5px] text-ink-secondary leading-[1.55]">
                        {phase.dataText}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Cakupan modul, kanal, dan data disesuaikan dengan produk serta
            konfigurasi institusi.
          </p>
        </div>
      </section>

      {/* 3. BRANCH PERFORMANCE */}
      <section
        id="branch-performance"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                <em>Branch Performance</em>
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dari data perjalanan pelanggan menjadi keputusan bisnis.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Branch Performance membantu kantor pusat dan pengelola cabang
                memahami perbedaan kinerja, pola permintaan layanan, serta
                indikator yang perlu mendapat perhatian.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Board Simulasi */}
            <Reveal className="lg:col-span-7">
              <div className="p-6 md:p-7 rounded-xl border border-line-2027 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-1">
                  <h3 className="text-[18px] font-bold text-ink">
                    Ringkasan kinerja cabang
                  </h3>
                  <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-rose-2027 text-maroon">
                    Data ilustratif
                  </span>
                </div>
                <p className="text-[12.5px] text-ink-secondary mb-5">
                  Contoh indikator untuk satu periode · contoh target waktu
                  tunggu ≤ 8 menit
                </p>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                    <small className="block text-[12px] text-ink-secondary mb-1">
                      Volume kunjungan
                    </small>
                    <b className="text-[20px] md:text-[22px] font-extrabold text-ink">
                      1.200
                    </b>
                  </div>
                  <div className="p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                    <small className="block text-[12px] text-ink-secondary mb-1">
                      Rata-rata tunggu
                    </small>
                    <b className="text-[20px] md:text-[22px] font-extrabold text-ink">
                      7,5 mnt
                    </b>
                  </div>
                  <div className="p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                    <small className="block text-[12px] text-ink-secondary mb-1">
                      Dalam target
                    </small>
                    <b className="text-[20px] md:text-[22px] font-extrabold text-maroon">
                      84%
                    </b>
                  </div>
                </div>

                <h4 className="text-[14px] font-bold text-ink mb-3">
                  Rata-rata waktu tunggu per cabang
                </h4>
                <div className="space-y-3 mb-5">
                  {BRANCH_BARS.map((row) => (
                    <div
                      key={row.name}
                      className="grid grid-cols-[84px_1fr_54px] items-center gap-3 text-[13.5px]"
                    >
                      <span className="font-medium text-ink">{row.name}</span>
                      <div className="h-3 rounded-full bg-soft-2027 overflow-hidden">
                        <div
                          style={{ width: row.width }}
                          className={`h-full rounded-full ${
                            row.attention ? "bg-maroon" : "bg-maroon/45"
                          }`}
                        />
                      </div>
                      <b
                        className={`text-right ${
                          row.attention ? "text-maroon" : "text-ink"
                        }`}
                      >
                        {row.label}
                      </b>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-lg bg-rose-2027/60 border border-maroon/15">
                  <strong className="block text-[13px] font-bold text-maroon mb-1">
                    Contoh interpretasi
                  </strong>
                  <p className="text-[13.5px] text-ink leading-[1.55]">
                    Cabang B perlu ditinjau lebih lanjut terhadap target waktu
                    tunggu yang disepakati.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Feature list */}
            <StaggerGrid className="lg:col-span-5 space-y-4">
              {PERF_FEATURES.map((f) => (
                <StaggerItem key={f.title}>
                  <div className="p-5 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 transition-colors">
                    <h3 className="text-[17px] font-bold text-ink mb-1.5">
                      {f.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.6]">
                      {f.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 4. PERTANYAAN BISNIS */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-8">
              Pertanyaan bisnis yang dapat dijawab melalui data.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS_QUESTIONS.map((item) => (
              <StaggerItem key={item.q}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                  <h3 className="text-[18.5px] font-bold text-ink mb-2">
                    {item.q}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    {item.a}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Indikator dan analisis mengikuti ketersediaan serta kualitas data.
            Hasil operasional juga dipengaruhi oleh keputusan institusi.
          </p>
        </div>
      </section>

      {/* 5. DARI WAWASAN MENUJU TINDAKAN */}
      <section className="py-16 md:py-22 border-t border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dari wawasan menuju tindakan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                <em>Measured</em> menyediakan informasi untuk memahami kinerja.
                Bila institusi membutuhkan dukungan dalam menelaah temuan dan
                mengawal tindak lanjut, <em>Business Support</em> dapat
                disepakati melalui <em>Managed Service</em>.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
            {INSIGHT_LOOP.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="h-full p-5 rounded-xl border border-line-2027 bg-soft-2027">
                  <span className="inline-block text-[12px] font-extrabold text-maroon mb-2">
                    0{idx + 1}
                  </span>
                  <h3 className="text-[17px] font-bold text-ink mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Link
            to="/solusi/managed-services"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-maroon hover:text-wine"
          >
            Pelajari Managed Service <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* 6. EXAQUE ENTERPRISE */}
      <section className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px]">
              <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Exaque Enterprise
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dirancang untuk kebutuhan jaringan cabang yang lebih kompleks.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68] mb-7">
                Kelola alur perjalanan pelanggan dan analisis{" "}
                <em>Branch Performance</em> dalam <em>platform</em> yang
                tersedia melalui <em>Managed Service</em>.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/produk/exaque-enterprise"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                >
                  Lihat Exaque Enterprise <span aria-hidden="true">→</span>
                </Link>
                <button
                  type="button"
                  onClick={() => openDemoModal("Manajemen Perjalanan Pelanggan")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all cursor-pointer"
                >
                  Minta Demo <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. FAQ */}
      <FaqAccordion2027
        id="faq"
        title="Pertanyaan yang sering diajukan"
        items={FAQ_ITEMS}
      />

      {/* 8. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Lihat perjalanan pelanggan secara menyeluruh.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali alur layanan dan data Branch Performance melalui
              demonstrasi Exaque Enterprise.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Manajemen Perjalanan Pelanggan")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
