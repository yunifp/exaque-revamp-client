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
import managedHeroImg from "../../../assets/v2027/v23-hero-managed-service.png";
import managedSupportImg from "../../../assets/v2027/managed-support-v9.webp";
import indosatLogo from "../../../assets/v2027/indosat.png";
import iconAntrePintar from "../../../assets/v2027/v17b-index-5.png";
import iconEnterprise from "../../../assets/v2027/v17b-index-6.png";

/* V23 Maroon Line Icons */
function IconBox({ children }) {
  return (
    <div
      aria-hidden="true"
      className="w-11 h-11 rounded-xl bg-rose-2027/70 text-maroon inline-flex items-center justify-center mb-4 shrink-0"
    >
      {children}
    </div>
  );
}

const ICONS = {
  server: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="8" rx="2" />
      <rect x="3" y="13" width="18" height="8" rx="2" />
      <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
    </svg>
  ),
  headset: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v6H5a2 2 0 0 1-2-2zm18 0h-4v6h2a2 2 0 0 0 2-2zm0 4v2a2 2 0 0 1-2 2h-3" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2" />
    </svg>
  ),
  eye: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 18a5 5 0 1 1 1-10 6 6 0 0 1 11 3 4 4 0 0 1-1 7z" />
      <path d="M9 13h6m-3-3v6" />
    </svg>
  ),
  app: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18M7 12h4m-4 4h10m3-4h-4" />
    </svg>
  ),
  monitor: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4M6 11h3l2-3 3 6 2-3h2" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </svg>
  ),
  wrench: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 6a5 5 0 0 0-6 6L3 17l4 4 5-5a5 5 0 0 0 6-6l-4 2-2-2z" />
    </svg>
  ),
  refresh: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 7a9 9 0 0 0-15-2L3 7m0-5v5h5M4 17a9 9 0 0 0 15 2l2-2m0 5v-5h-5" />
    </svg>
  ),
  clipboard: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <rect x="9" y="2" width="6" height="4" rx="1" />
      <path d="M9 11h6m-6 4h6" />
    </svg>
  ),
  shieldCheck: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 2 8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6z" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  ),
  layout: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </svg>
  ),
  checkCircle: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  ),
  network: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="5" rx="1" />
      <rect x="2" y="17" width="6" height="5" rx="1" />
      <rect x="16" y="17" width="6" height="5" rx="1" />
      <path d="M12 7v5M5 17v-5h14v5" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0" />
    </svg>
  ),
};

const BENEFITS = [
  {
    icon: ICONS.server,
    title: "Tidak perlu mengelola server sendiri",
    desc: (
      <>
        Dengan <em>hosting</em> yang disediakan Exaque, perusahaan tidak perlu
        menyiapkan dan memelihara server sendiri sesuai cakupan layanan.
      </>
    ),
  },
  {
    icon: ICONS.headset,
    title: "Dukungan teknis yang terencana",
    desc: "Tim Exaque membantu memantau sistem, menangani gangguan, dan melakukan pemeliharaan sesuai perjanjian layanan.",
  },
  {
    icon: ICONS.eye,
    title: "Lebih fokus pada pelayanan",
    desc: "Tim cabang dapat fokus melayani pelanggan, sementara pengelolaan sistem dan penanganan gangguan teknis ditangani Exaque sesuai cakupan layanan.",
  },
];

const SCOPES = [
  {
    icon: ICONS.cloud,
    title: <em>Hosting</em>,
    key: "hosting",
    desc: "Gunakan server yang dikelola Exaque tanpa harus menyediakan server sendiri sesuai cakupan layanan.",
    bullets: [
      "Penyediaan dan pengelolaan server.",
      "Pemantauan kondisi server.",
      "Pencadangan data sesuai kesepakatan.",
    ],
  },
  {
    icon: ICONS.app,
    title: "Pengelolaan Aplikasi",
    key: "aplikasi",
    desc: "Exaque membantu menjaga aplikasi antrean dapat digunakan sesuai kebutuhan operasional.",
    bullets: [
      "Pengelolaan dan pemeliharaan aplikasi.",
      "Pemantauan kondisi sistem.",
      "Pembaruan aplikasi sesuai kesepakatan.",
    ],
  },
  {
    icon: ICONS.headset,
    title: "Dukungan Teknis",
    key: "dukungan",
    desc: "Dapatkan bantuan saat terjadi gangguan atau ketika diperlukan dukungan teknis.",
    bullets: [
      "Penerimaan dan pemeriksaan laporan gangguan.",
      "Penanganan sesuai kesepakatan tingkat layanan (SLA).",
      "Koordinasi teknis dan informasi status penanganan.",
    ],
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    icon: ICONS.monitor,
    title: "Pantau sistem",
    desc: "Tinjau kondisi server dan aplikasi sesuai cakupan pemantauan.",
  },
  {
    num: "02",
    icon: ICONS.search,
    title: "Identifikasi gangguan",
    desc: "Periksa masalah yang terdeteksi atau dilaporkan oleh perusahaan.",
  },
  {
    num: "03",
    icon: ICONS.wrench,
    title: "Tangani gangguan",
    desc: "Lakukan penanganan dan koordinasi teknis sesuai komitmen layanan.",
  },
  {
    num: "04",
    icon: ICONS.refresh,
    title: "Pelihara sistem",
    desc: "Lakukan pemeliharaan yang disepakati untuk mendukung kesinambungan sistem.",
  },
];

const TRANSITION_STEPS = [
  {
    num: "01",
    icon: ICONS.clipboard,
    title: "Penilaian kebutuhan",
    desc: "Tinjau sistem, perangkat, jumlah cabang, dan kebutuhan pelayanan.",
  },
  {
    num: "02",
    icon: ICONS.layout,
    title: "Rancangan",
    desc: "Susun cakupan layanan, rancangan sistem, tanggung jawab, serta perkiraan biaya.",
  },
  {
    num: "03",
    icon: ICONS.checkCircle,
    title: "Uji coba",
    desc: "Uji kesiapan sistem dan operasional pada lokasi yang dipilih bila diperlukan.",
  },
  {
    num: "04",
    icon: ICONS.refresh,
    title: "Penerapan & evaluasi",
    desc: "Terapkan secara bertahap sesuai kesiapan cabang dan anggaran.",
  },
];

const COST_ROWS = [
  {
    komponen: "Biaya layanan berkala",
    cakupan: (
      <>
        <em>Hosting</em>, pengelolaan aplikasi, pemantauan dan dukungan teknis
        sesuai cakupan.
      </>
    ),
    dasar: "Jumlah cabang, periode perjanjian, dan cakupan layanan.",
  },
  {
    komponen: "Infrastruktur & perangkat",
    cakupan:
      "Perangkat, koneksi jaringan, atau penggantian perangkat sesuai kebutuhan.",
    dasar: "Sesuai rancangan dan kebutuhan sistem.",
  },
  {
    komponen: "Implementasi",
    cakupan: "Pengaturan sistem, pelatihan, uji coba, dan penerapan bertahap.",
    dasar: "Cakupan pekerjaan yang disepakati.",
  },
];

const SECURITY_CARDS = [
  {
    icon: ICONS.network,
    title: "Koneksi jaringan",
    desc: "Pilihan jaringan terpisah dapat dipertimbangkan sesuai kebutuhan keamanan perusahaan.",
  },
  {
    icon: ICONS.lock,
    title: "Perangkat dan akses",
    desc: "Hak akses pengguna dan pengaturan perangkat disesuaikan dengan kebijakan keamanan perusahaan.",
  },
  {
    icon: ICONS.database,
    title: (
      <>
        Data dan <em>hosting</em>
      </>
    ),
    key: "data-hosting",
    desc: "Lokasi server, kepemilikan data, hak akses, dan jangka waktu penyimpanan data disepakati bersama perusahaan.",
  },
  {
    icon: ICONS.shieldCheck,
    title: "Kesinambungan layanan",
    desc: "Pencadangan data dan penanganan gangguan dilakukan sesuai cakupan layanan.",
  },
];

const FAQ_ITEMS = [
  {
    q: (
      <>
        Apa itu <em>Managed Service</em>?
      </>
    ),
    a: (
      <>
        <em>Managed Service</em> adalah layanan pengelolaan sistem antrean oleh
        Exaque, yang mencakup <em>hosting</em>, pengelolaan dan pemeliharaan
        aplikasi, serta dukungan teknis sesuai perjanjian. Perusahaan dapat
        lebih fokus pada pelayanan pelanggan tanpa harus mengelola seluruh
        sistem sendiri.
      </>
    ),
  },
  {
    q: (
      <>
        Apa manfaat <em>Managed Service</em> bagi perusahaan?
      </>
    ),
    a: "Perusahaan dapat mengurangi beban pengelolaan sistem, merencanakan biaya layanan dengan lebih mudah, dan memperoleh dukungan teknis sesuai kesepakatan.",
  },
  {
    q: "Apakah sistem antrean yang sudah ada harus diganti?",
    a: "Tidak selalu. Exaque akan meninjau kondisi sistem dan perangkat yang digunakan untuk menentukan apakah masih dapat dimanfaatkan atau perlu disesuaikan.",
  },
  {
    q: "Apakah pemantauan dilakukan setiap hari?",
    a: (
      <>
        <p>Layanan standar tersedia setiap hari dengan jam layanan berikut:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Senin–Jumat: pukul 08:00–19:00 WIB.</li>
          <li>Sabtu &amp; Minggu: pukul 10:00–22:00 WIB.</li>
        </ul>
        <p>
          Waktu respons dan penanganan mengikuti kesepakatan tingkat layanan
          (SLA).
        </p>
      </>
    ),
  },
  {
    q: "Apakah perusahaan perlu menyediakan server sendiri?",
    a: (
      <>
        Tidak, apabila <em>hosting</em> Exaque termasuk dalam cakupan layanan
        yang disepakati. Exaque menyediakan dan mengelola server untuk kebutuhan
        sistem antrean perusahaan.
      </>
    ),
  },
  {
    q: (
      <>
        Apakah <em>Managed Service</em> menjamin kinerja pelayanan cabang?
      </>
    ),
    a: "Exaque memberikan komitmen pengelolaan sistem sesuai SLA. Waktu tunggu dan kinerja pelayanan juga dipengaruhi oleh jumlah pelanggan, kapasitas petugas, dan kebijakan operasional perusahaan.",
  },
  {
    q: (
      <>
        Bagaimana biaya <em>Managed Service</em> ditentukan?
      </>
    ),
    a: "Biaya disesuaikan dengan jumlah cabang, periode perjanjian, cakupan layanan dan kebutuhan sistem. Rincian biaya disampaikan melalui penawaran sesuai kebutuhan perusahaan.",
  },
];

const V23_CARD_CLASS =
  "h-full p-6 md:p-7 rounded-2xl border border-line-2027 border-t-[3px] border-t-maroon bg-white shadow-[0_6px_22px_-16px_rgba(35,10,20,0.16)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(143,23,67,0.22)] transition-all duration-200";

export default function SolusiManagedServices() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="Managed Service | Exaque"
        description="Sistem antrean Anda dikelola Exaque. Tim Anda fokus melayani pelanggan. Exaque menyediakan hosting, mengelola aplikasi, memantau sistem dan memberikan dukungan teknis sesuai SLA."
        url="https://exaque.com/solusi/managed-services"
        exactTitle={true}
      />

      {/* 1. HERO (Pak Rico V22 Approved) */}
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
                <em>Managed Service</em>
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-3">
                  <em>Managed</em> · Exaque <em>Managed Service</em>
                </p>
                <h1 className="text-[36px] sm:text-[44px] lg:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Sistem antrean Anda dikelola Exaque.{" "}
                  <span className="text-maroon block mt-1">
                    Tim Anda fokus melayani pelanggan.
                  </span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Exaque menyediakan <em>hosting</em>, mengelola aplikasi,
                  memantau sistem dan memberikan dukungan teknis sesuai
                  perjanjian layanan. Anda tidak perlu mengelola seluruh
                  infrastruktur sistem antrean sendiri, baik untuk satu lokasi
                  maupun jaringan cabang.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDemoModal("Managed Service")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href="#cara-kerja"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Lihat cara kerja
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)] aspect-[4/3]">
                  <img
                    src={managedHeroImg}
                    alt="Ilustrasi tim dukungan teknis memantau jaringan cabang di seluruh Indonesia"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. MENGAPA MEMILIH MANAGED SERVICE? */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Mengapa memilih <em>Managed Service</em>?
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Mengelola sistem antrean di banyak lokasi membutuhkan waktu,
                tenaga, dan sumber daya. <em>Managed Service</em> membantu
                perusahaan mengurangi beban pengelolaan sistem agar tim dapat
                fokus pada pelayanan pelanggan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENEFITS.map((item) => (
              <StaggerItem key={item.title}>
                <article className={V23_CARD_CLASS}>
                  <IconBox>{item.icon}</IconBox>
                  <h3 className="text-[18.5px] font-bold text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    {item.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. APA YANG ANDA DAPATKAN */}
      <section
        id="cakupan-layanan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Apa yang Anda dapatkan dari <em>Managed Service</em>?
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Tiga bagian utama <em>Managed Service</em> membantu menjaga
                sistem antrean tetap tersedia dan dapat digunakan untuk
                pelayanan pelanggan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCOPES.map((s) => (
              <StaggerItem key={s.key}>
                <article className={`${V23_CARD_CLASS} flex flex-col`}>
                  <IconBox>{s.icon}</IconBox>
                  <h3 className="text-[19px] font-bold text-ink mb-2">
                    {s.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.62] mb-4">
                    {s.desc}
                  </p>
                  <ul className="space-y-2 text-[14px] text-ink-secondary mt-auto">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-maroon mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Cakupan, jam layanan, dan komitmen penanganan ditetapkan dalam
            perjanjian <em>Managed Service</em>.
          </p>
        </div>
      </section>

      {/* 4. BAGAIMANA MANAGED SERVICE BEKERJA? */}
      <section id="cara-kerja" className="py-16 md:py-22 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Bagaimana <em>Managed Service</em> bekerja?
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Setelah sistem diterapkan, Exaque membantu menjaga kelangsungan
                operasional melalui pemantauan, pemeliharaan, serta penanganan
                gangguan teknis sesuai perjanjian layanan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {PROCESS_STEPS.map((step) => (
              <StaggerItem key={step.num}>
                <article className={V23_CARD_CLASS}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[13px] font-extrabold text-maroon">
                      {step.num}
                    </span>
                  </div>
                  <IconBox>{step.icon}</IconBox>
                  <h3 className="text-[17.5px] font-bold text-ink mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">
                    {step.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 rounded-xl overflow-hidden border border-line-2027 bg-soft-2027 aspect-[16/10]">
                <img
                  src={managedSupportImg}
                  alt="Ilustrasi koordinasi tim dukungan teknis dan penanggung jawab perusahaan"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <h3 className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.02em] text-ink mb-3">
                  Contoh: sistem antrean di salah satu cabang mengalami
                  gangguan.
                </h3>
                <p className="text-[15.5px] text-ink-secondary leading-[1.68] mb-4">
                  Tim Exaque memeriksa gangguan, berkoordinasi dengan penanggung
                  jawab perusahaan dan melakukan penanganan sesuai cakupan
                  layanan. Status penanganan diinformasikan kepada pihak
                  terkait.
                </p>
                <p className="text-[13px] text-ink-secondary">
                  Contoh ilustratif. Waktu respons dan penanganan mengikuti SLA
                  yang disepakati.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. KETAHUI STATUS PENGELOLAAN SISTEM ANDA */}
      <section className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Ketahui status pengelolaan sistem Anda.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Informasi penanganan gangguan dan pemeliharaan membantu
                perusahaan mengetahui perkembangan layanan teknis sesuai
                perjanjian.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-7">
              <div className="p-6 md:p-7 rounded-2xl border border-line-2027 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-line-2027">
                  <h3 className="text-[17.5px] font-bold text-ink">
                    Ringkasan penanganan gangguan
                  </h3>
                  <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-rose-2027 text-maroon">
                    Contoh ilustratif
                  </span>
                </div>
                <dl className="divide-y divide-line-2027 text-[14.5px]">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">Lokasi</dt>
                    <dd className="font-semibold text-ink">Cabang A</dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">
                      Gangguan
                    </dt>
                    <dd className="text-ink">
                      Panggilan antrean tidak tampil pada layar informasi
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">
                      Penanganan
                    </dt>
                    <dd className="text-ink">
                      Pemeriksaan koneksi dan aplikasi
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 items-center">
                    <dt className="font-semibold text-ink-secondary">Status</dt>
                    <dd>
                      <span className="inline-block px-2.5 py-1 rounded-full text-[12.5px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                        Dalam penanganan
                      </span>
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">
                      Langkah berikutnya
                    </dt>
                    <dd className="text-ink">
                      Konfirmasi fungsi setelah penanganan
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <StaggerGrid className="lg:col-span-5 space-y-4">
              {[
                {
                  icon: ICONS.monitor,
                  title: "Status gangguan",
                  desc: "Ketahui gangguan yang dilaporkan dan perkembangan penanganannya.",
                },
                {
                  icon: ICONS.wrench,
                  title: "Pemeliharaan sistem",
                  desc: "Ketahui kegiatan pemeliharaan yang dilakukan sesuai kesepakatan.",
                },
                {
                  icon: ICONS.clipboard,
                  title: "Evaluasi layanan teknis",
                  desc: "Gunakan informasi layanan untuk meninjau pengelolaan sistem berdasarkan SLA.",
                },
              ].map((f) => (
                <StaggerItem key={f.title}>
                  <div className="p-5 rounded-2xl border border-line-2027 border-t-[3px] border-t-maroon bg-white hover:-translate-y-0.5 hover:shadow-md transition-all flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 rounded-xl bg-rose-2027/70 text-maroon inline-flex items-center justify-center shrink-0 mt-0.5"
                    >
                      {f.icon}
                    </div>
                    <div>
                      <h3 className="text-[17px] font-bold text-ink mb-1">
                        {f.title}
                      </h3>
                      <p className="text-[14.5px] text-ink-secondary leading-[1.6]">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Format dan frekuensi pelaporan mengikuti perjanjian layanan.
          </p>
        </div>
      </section>

      {/* 6. PENGALAMAN NASIONAL (INDOSAT) */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-8">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Pengalaman pada jaringan layanan nasional.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Kesinambungan pelayanan di banyak lokasi membutuhkan sistem yang
                andal serta pengelolaan yang konsisten.
              </p>
            </div>

            <div className="p-6 md:p-8 rounded-xl border border-line-2027 bg-soft-2027 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
              <img
                src={indosatLogo}
                alt="Indosat Ooredoo Hutchison"
                className="h-12 md:h-14 w-auto object-contain shrink-0"
              />
              <div>
                <h3 className="text-[20px] font-bold text-ink mb-2">
                  <em>Mobile Ticket</em> di jaringan gerai Indosat.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.65] mb-3.5">
                  Pelajari pengalaman penerapan antrean ponsel pada jaringan
                  gerai nasional dan pentingnya menjaga kelancaran pelayanan di
                  banyak lokasi.
                </p>
                <Link
                  to="/informasi/studi-kasus"
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Baca studi kasus <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. TANGGUNG JAWAB EXAQUE DAN PERUSAHAAN ANDA */}
      <section className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Tanggung jawab Exaque dan perusahaan Anda.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Tanggung jawab pengelolaan sistem perlu dibedakan dari tanggung
                jawab operasional cabang.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <article className={V23_CARD_CLASS}>
                <IconBox>{ICONS.shieldCheck}</IconBox>
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Kesepakatan tingkat layanan (SLA)
                </p>
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Tanggung jawab Exaque.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Ketersediaan sistem, waktu respons dukungan teknis, penanganan
                  gangguan dan jadwal pelaporan ditetapkan dalam perjanjian
                  layanan.
                </p>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className={V23_CARD_CLASS}>
                <IconBox>{ICONS.users}</IconBox>
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Operasional cabang
                </p>
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Tanggung jawab perusahaan Anda.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Pengaturan petugas, jam operasional, kebijakan pelayanan, dan
                  pelaksanaan layanan kepada pelanggan menjadi tanggung jawab
                  perusahaan.
                </p>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 8. MULAI SESUAI KEBUTUHAN DAN ANGGARAN ANDA */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Mulai sesuai kebutuhan dan anggaran Anda.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Tidak semua sistem atau perangkat harus diganti sekaligus.
                Exaque dapat membantu menilai kondisi yang ada dan menentukan
                tahapan penerapan yang sesuai.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRANSITION_STEPS.map((step) => (
              <StaggerItem key={step.num}>
                <article className={V23_CARD_CLASS}>
                  <span className="inline-block text-[13px] font-extrabold text-maroon mb-3">
                    {step.num}
                  </span>
                  <div>
                    <IconBox>{step.icon}</IconBox>
                  </div>
                  <h3 className="text-[17.5px] font-bold text-ink mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">
                    {step.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. BAGAIMANA BIAYA MANAGED SERVICE DITENTUKAN? */}
      <section
        id="model-biaya"
        className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-8">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Bagaimana biaya <em>Managed Service</em> ditentukan?
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Biaya disusun berdasarkan kebutuhan perusahaan dan cakupan
                layanan yang disepakati.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-line-2027 bg-white">
              <table className="w-full text-left border-collapse text-[14.5px]">
                <thead>
                  <tr className="bg-soft-2027 border-b border-line-2027 text-ink">
                    <th className="py-3.5 px-5 font-bold">Komponen</th>
                    <th className="py-3.5 px-5 font-bold">Cakupan</th>
                    <th className="py-3.5 px-5 font-bold">Dasar penawaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-2027">
                  {COST_ROWS.map((r) => (
                    <tr key={r.komponen}>
                      <td className="py-4 px-5 font-semibold text-ink align-top whitespace-nowrap">
                        {r.komponen}
                      </td>
                      <td className="py-4 px-5 text-ink-secondary align-top">
                        {r.cakupan}
                      </td>
                      <td className="py-4 px-5 text-ink-secondary align-top">
                        {r.dasar}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[13px] text-ink-secondary">
              Rincian biaya dan komponen yang termasuk dalam layanan dijelaskan
              dalam penawaran.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 10. KEAMANAN DAN KEANDALAN SISTEM */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Keamanan dan keandalan sistem.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Kebutuhan keamanan dan pengelolaan sistem dibahas bersama tim TI
                perusahaan sebelum penerapan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECURITY_CARDS.map((card) => (
              <StaggerItem key={card.key || card.title}>
                <article className={V23_CARD_CLASS}>
                  <IconBox>{card.icon}</IconBox>
                  <h3 className="text-[18.5px] font-bold text-ink mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    {card.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 11. PILIHAN SISTEM ANTREAN DENGAN MANAGED SERVICE */}
      <section className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Pilihan sistem antrean dengan <em>Managed Service</em>.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Pilih solusi yang sesuai dengan kebutuhan dan skala pelayanan
                perusahaan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <img
                  src={iconAntrePintar}
                  alt=""
                  aria-hidden="true"
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 object-contain mb-4 block"
                />
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  AntrePintar®
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68] mb-5">
                  Sistem antrean praktis dengan <em>hosting</em>, pengelolaan
                  aplikasi, dan dukungan teknis. Perangkat serta fungsi
                  mengikuti pilihan paket.
                </p>
                <Link
                  to="/produk/antrepintar"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Lihat AntrePintar® <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <img
                  src={iconEnterprise}
                  alt=""
                  aria-hidden="true"
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 object-contain mb-4 block"
                />
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Exaque Enterprise
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68] mb-5">
                  Solusi manajemen perjalanan pelanggan untuk jaringan cabang
                  yang lebih kompleks, dengan pengelolaan sistem melalui{" "}
                  <em>Managed Service</em>.
                </p>
                <Link
                  to="/produk/exaque-enterprise"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Lihat Exaque Enterprise <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 12. FAQ */}
      <FaqAccordion2027
        id="faq"
        title="Pertanyaan yang sering diajukan"
        items={FAQ_ITEMS}
      />

      {/* 13. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Lihat bagaimana jaringan cabang Anda dapat dikelola.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Lihat langsung cara kerja sistem dan kenali cakupan{" "}
              <em>Managed Service</em> yang sesuai dengan kebutuhan perusahaan
              Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Managed Service")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
