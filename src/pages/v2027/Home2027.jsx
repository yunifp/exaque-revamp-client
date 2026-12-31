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

import heroImg from "../../assets/v2027/v17b-index-1.webp";
import logoIndosat from "../../assets/v2027/indosat.png";
import logoBcaFinance from "../../assets/v2027/bcaf.png";
import logoAxaMandiri from "../../assets/v2027/axa.png";
import logoAxaFinancial from "../../assets/Logo/AXA_Logo.png";
import logoManulife from "../../assets/v2027/manulife.png";
import logoPrudential from "../../assets/v2027/prudential.png";
import logoVipMoneyChanger from "../../assets/Logo/VIP_Money_Changer_logo.png";
import logoIkea from "../../assets/Logo/ikea-logo.png";
import logoScbi from "../../assets/Logo/Standard_Chartered_(2021).png";
import iconConnected from "../../assets/v2027/v17b-index-2.png";
import iconMeasured from "../../assets/v2027/v17b-index-3.png";
import iconManaged from "../../assets/v2027/v17b-index-4.png";
import iconAntrePintar from "../../assets/v2027/v17b-index-5.png";
import iconEnterprise from "../../assets/v2027/v17b-index-6.png";
import connectedNewImg from "../../assets/v2027/v17b-index-7.webp";
import dashboardImg from "../../assets/v2027/v17b-index-8.webp";
import managedNewImg from "../../assets/v2027/v19u-home-managed.webp";
import iconPerbankan from "../../assets/v2027/v17b-index-9.png";
import iconMultifinance from "../../assets/v2027/v17b-index-10.png";
import iconAsuransi from "../../assets/v2027/v17b-index-11.png";
import iconTelekomunikasi from "../../assets/v2027/v17b-index-12.png";
import iconKesehatan from "../../assets/v2027/v17b-index-13.png";
import iconInstitusi from "../../assets/v2027/v17b-index-14.png";
import qrImg from "../../assets/v2027/v17b-studi-kasus-1.webp";
import founderPoster from "../../assets/v2027/v19-founder-poster.webp";
import podcastVideo from "../../assets/v2027/podcast.mp4";

const CLIENT_LOGOS = [
  { src: logoIndosat, alt: "Indosat Ooredoo Hutchison" },
  { src: logoBcaFinance, alt: "BCA Finance" },
  { src: logoAxaMandiri, alt: "AXA Mandiri" },
  { src: logoManulife, alt: "Manulife" },
  { src: logoIkea, alt: "IKEA" },
  { src: logoPrudential, alt: "Prudential" },
  { src: logoVipMoneyChanger, alt: "VIP Money Changer" },
  {
    src: logoAxaFinancial,
    alt: "AXA Financial Indonesia",
    sizeClass: "h-12 sm:h-13 lg:h-14",
  },
  { src: logoScbi, alt: "Standard Chartered Bank Indonesia" },
];

const PILLARS = [
  {
    icon: iconConnected,
    key: "Connected",
    title: <em>Connected</em>,
    question: "Saya membutuhkan sistem antrean.",
    desc: "Atur giliran, hubungkan pelanggan dengan petugas, dan kendalikan waktu tunggu.",
    to: "/solusi/manajemen-antrean",
    cta: "Manajemen Antrean",
  },
  {
    icon: iconMeasured,
    key: "Measured",
    title: <em>Measured</em>,
    question: "Saya ingin meningkatkan kinerja cabang.",
    desc: "Kelola perjalanan pelanggan dan manfaatkan data pelayanan untuk menentukan prioritas perbaikan.",
    to: "/solusi/manajemen-perjalanan-pelanggan",
    cta: "Manajemen Perjalanan Pelanggan",
  },
  {
    icon: iconManaged,
    key: "Managed",
    title: <em>Managed</em>,
    question: "Saya ingin sistem antrean dikelola.",
    desc: "Percayakan pengelolaan infrastruktur, aplikasi, dan dukungan teknis pada Exaque.",
    to: "/solusi/managed-services",
    cta: <em>Managed Service</em>,
  },
];

const PRODUCTS = [
  {
    icon: iconAntrePintar,
    title: "AntrePintar®",
    desc: "Sistem antrean praktis dengan perangkat fleksibel, pengukuran dasar, dan opsi pengelolaan berlangganan.",
    to: "/produk/antrepintar",
  },
  {
    icon: iconEnterprise,
    title: "Exaque Enterprise",
    desc: "Manajemen perjalanan pelanggan untuk kebutuhan layanan kompleks dan jaringan cabang berskala besar.",
    to: "/produk/exaque-enterprise",
  },
];

const INDUSTRIES = [
  {
    icon: iconPerbankan,
    title: "Perbankan",
    desc: (
      <>
        Antrean <em>teller</em> dan <em>customer service</em>.
      </>
    ),
  },
  {
    icon: iconMultifinance,
    title: <em>Multifinance</em>,
    desc: "Pengajuan pelunasan dipercepat, pengambilan BPKB, dan layanan lainnya",
  },
  {
    icon: iconAsuransi,
    title: "Asuransi",
    desc: "Pelayanan polis dan klaim.",
  },
  {
    icon: iconTelekomunikasi,
    title: "Telekomunikasi",
    desc: "Pengalaman pelayanan di jaringan gerai.",
  },
  {
    icon: iconKesehatan,
    title: "Kesehatan",
    desc: "Pengaturan antrean berdasarkan layanan dan janji temu dengan dokter",
  },
  {
    icon: iconInstitusi,
    title: "Institusi lainnya",
    desc: "Pelayanan tatap muka yang lebih terstruktur.",
  },
];

const SECURITY_ITEMS = [
  { title: "Arsitektur", desc: "Konfigurasi sesuai kebutuhan jaringan." },
  { title: "Penempatan data", desc: "Ditinjau berdasarkan kebijakan institusi." },
  { title: "Dukungan", desc: "Lingkup dukungan dan SLA sesuai kontrak." },
  { title: "Akses", desc: "Tata kelola akses berdasarkan peran." },
];

const HOME_FAQS_V11 = [
  {
    q: "Apakah Exaque Enterprise bisa dibeli secara putus?",
    a: (
      <>
        Tidak. Saat ini Exaque Enterprise hanya tersedia melalui skema{" "}
        <em>Managed Service</em>.
      </>
    ),
  },
  {
    q: "Apakah AntrePintar® bisa dibeli secara putus?",
    a: (
      <>
        Bisa. Skema <em>default</em> adalah <em>Managed Service</em>; opsi beli
        putus tersedia dengan cakupan sesuai penawaran.
      </>
    ),
  },
  {
    q: "Apa perbedaan manajemen antrean dan manajemen perjalanan pelanggan?",
    a: "Manajemen antrean mengatur giliran dan pemanggilan pelanggan. Manajemen perjalanan pelanggan mencakup tahapan sebelum, saat, dan setelah pelayanan serta pengukuran kinerja.",
  },
  {
    q: (
      <>
        Apakah <em>printer</em> sudah termasuk paket?
      </>
    ),
    a: (
      <>
        Tidak. <em>Printer</em> dapat diperoleh melalui Exaque atau melalui{" "}
        <em>marketplace</em> secara mandiri dengan spesifikasi yang
        direkomendasikan Exaque.
      </>
    ),
  },
];

export default function Home2027() {
  const { openDemoModal } = useDemoModal();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PT Exaque Mandiri Makmur",
    url: "https://exaque.com",
    logo: "https://exaque.com/logo-helmet.svg",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+62-815-8176181",
      contactType: "customer service",
    },
    sameAs: ["https://www.linkedin.com/company/exaque"],
  };

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Sistem antrean dan manajemen perjalanan pelanggan | Exaque"
        description="Atur antrean, kelola perjalanan pelanggan, dan kendalikan waktu tunggu dengan solusi yang sesuai kebutuhan dan skala bisnis Anda."
        url="https://exaque.com"
        exactTitle={true}
        schemas={organizationSchema}
      />

      {/* 1. Hero */}
      <section className="bg-soft-2027 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_1.07fr] items-center gap-10 lg:gap-[54px]">
          <HeroReveal className="min-w-0">
            <h1 className="text-[clamp(34px,3.82vw,56px)] font-extrabold leading-[1.14] tracking-[-0.045em] text-ink">
              <span className="block">Sistem antrean andal.</span>
              <span className="block">Kinerja cabang terukur.</span>
              <span className="block text-maroon">Operasional terkelola.</span>
            </h1>
            <p className="mt-6 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[530px]">
              Atur antrean, kelola perjalanan pelanggan, dan kendalikan waktu
              tunggu dengan solusi yang sesuai kebutuhan dan skala bisnis Anda.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openDemoModal()}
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
                href="#solusi"
                className="inline-flex items-center justify-center min-h-[54px] px-6 py-3 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
              >
                Temukan Solusi Anda
              </a>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.14} direction="right" className="min-w-0">
            <div className="overflow-hidden rounded-[8px] shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
              <img
                src={heroImg}
                alt="Pelanggan mengambil nomor antrean melalui ponsel"
                fetchPriority="high"
                className="w-full aspect-[1.21] object-cover object-[52%_center] block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. Client Logos Trust Strip (Infinite Marquee) */}
      <div className="border-b border-line-2027 bg-white overflow-hidden">
        <div
          aria-label="Logo klien Exaque"
          className="relative max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="flex w-max animate-logo-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex items-center shrink-0 gap-10 sm:gap-14 lg:gap-16 pr-10 sm:pr-14 lg:pr-16"
              >
                {CLIENT_LOGOS.map((logo) => (
                  <img
                    key={`${dupIdx}-${logo.alt}`}
                    src={logo.src}
                    alt={dupIdx === 0 ? logo.alt : ""}
                    loading="lazy"
                    className={`${logo.sizeClass || "h-9 sm:h-10 lg:h-11"} w-auto max-w-[155px] object-contain shrink-0 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Apa yang Anda butuhkan? (3 Pillars) */}
      <section id="solusi" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10 lg:mb-12">
            <h2 className="text-[clamp(28px,3.35vw,46px)] font-extrabold tracking-[-0.045em] leading-[1.14] text-ink">
              Apa yang Anda butuhkan?
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Temukan solusi yang paling relevan dengan kebutuhan operasional
              Anda.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <StaggerItem
                key={pillar.key}
                as="article"
                className="flex flex-col justify-between p-7 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-all duration-200"
              >
                <div>
                  <img
                    src={pillar.icon}
                    alt=""
                    aria-hidden="true"
                    width={52}
                    height={52}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 object-contain mb-4 block"
                  />
                  <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-ink mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[15.5px] font-bold text-maroon leading-[1.45] mb-3">
                    {pillar.question}
                  </p>
                  <p className="text-[15px] leading-[1.7] text-ink-secondary">
                    {pillar.desc}
                  </p>
                </div>
                <Link
                  to={pillar.to}
                  className="group mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                >
                  <span>{pillar.cta}</span>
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

      {/* 4. Dua produk. Kebutuhan yang berbeda. */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Dua produk. Kebutuhan yang berbeda.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pilih sistem antrean praktis atau solusi manajemen perjalanan
              pelanggan yang lebih komprehensif, sesuai kebutuhan bisnis Anda.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRODUCTS.map((prod) => (
              <StaggerItem
                key={prod.title}
                as="article"
                className="p-7 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <img
                    src={prod.icon}
                    alt=""
                    aria-hidden="true"
                    width={52}
                    height={52}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 object-contain mb-4 block"
                  />
                  <h3 className="text-[22px] font-extrabold text-ink mb-2.5">
                    {prod.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-ink-secondary">
                    {prod.desc}
                  </p>
                </div>
                <Link
                  to={prod.to}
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
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Connected */}
      <section id="connected" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
          <Reveal direction="left">
            <div className="overflow-hidden rounded-[8px] border border-line-2027 bg-soft-2027 group">
              <img
                src={connectedNewImg}
                alt="Pelanggan menuju titik layanan setelah mengetahui giliran antrean"
                loading="lazy"
                className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} direction="right">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
              <em>Connected</em>
            </p>
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Hubungkan pelanggan dan layanan dalam satu alur antrean.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Mulai dari pengambilan nomor, informasi giliran, hingga
              pemanggilan ke konter. Atur aliran pelanggan dan bantu
              mengendalikan waktu tunggu melalui antrean digital, tiket fisik,
              atau kombinasi keduanya.
            </p>
            <Link
              to="/solusi/manajemen-antrean"
              className="group mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Kenali Manajemen Antrean</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Measured */}
      <section
        id="measured"
        className="py-16 lg:py-24 bg-white border-t border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[1fr_1.08fr] gap-10 lg:gap-14 items-center">
          <Reveal direction="left">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
              <em>Measured</em>
            </p>
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Data pelayanan yang membantu Anda mengambil keputusan.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pahami waktu tunggu, volume kunjungan, pencapaian target layanan,
              serta distribusi aktivitas konter.
            </p>
            <Link
              to="/solusi/manajemen-perjalanan-pelanggan"
              className="group mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Kenali Manajemen Perjalanan Pelanggan</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.1} direction="right">
            <div className="overflow-hidden rounded-[8px] border border-line-2027 bg-white shadow-[0_12px_32px_rgba(33,31,35,0.08)] group">
              <img
                src={dashboardImg}
                alt="Dashboard kinerja cabang Exaque"
                loading="lazy"
                className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Managed */}
      <section
        id="managed"
        className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
          <Reveal direction="left">
            <div className="overflow-hidden rounded-[8px] border border-line-2027 bg-white group">
              <img
                src={managedNewImg}
                alt="Tim pengelolaan layanan memantau jaringan cabang nasional"
                loading="lazy"
                className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} direction="right">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
              <em>Managed</em>
            </p>
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Pengelolaan sistem tanpa menambah beban tim internal.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pilih layanan yang disesuaikan dengan kebutuhan operasional,
              anggaran, dan kesinambungan sistem Anda.
            </p>
            <Link
              to="/solusi/managed-services"
              className="group mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>
                Kenali <em>Managed Service</em>
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 8. Industri */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.045em] leading-[1.14] text-ink">
              Beragam industri, satu fokus: waktu tunggu.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INDUSTRIES.map((sector, idx) => (
              <StaggerItem
                key={idx}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <img
                  src={sector.icon}
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="w-11 h-11 object-contain mb-3.5 block"
                />
                <h3 className="text-[19px] font-extrabold text-ink mb-2">
                  {sector.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  {sector.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. Studi Kasus Highlight */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
          <Reveal direction="left">
            <div className="overflow-hidden rounded-[8px] shadow-[0_12px_30px_rgba(33,31,35,0.08)] group">
              <img
                src={qrImg}
                alt="Tiket digital di cabang"
                loading="lazy"
                className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} direction="right">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
              Studi Kasus
            </p>
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Menunggu tidak harus di ruang tunggu.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Kenali pengalaman implementasi tiket ponsel di jaringan layanan
              nasional.
            </p>
            <Link
              to="/informasi/studi-kasus"
              className="group mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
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
        </div>
      </section>

      {/* 10. Keamanan */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Keamanan dan kesinambungan sistem.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Kebutuhan teknis ditinjau sesuai kebijakan institusi Anda.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECURITY_ITEMS.map((item) => (
              <StaggerItem
                key={item.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <h3 className="text-[18px] font-extrabold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                  {item.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 11. Tentang Exaque (Podcast) */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[1.12fr_1fr] gap-10 lg:gap-14 items-center">
          <Reveal direction="left">
            <video
              controls
              playsInline
              preload="none"
              poster={founderPoster}
              aria-label="Podcast founder Exaque"
              className="w-full aspect-video rounded-[8px] bg-black object-cover shadow-[0_12px_32px_rgba(33,31,35,0.14)]"
            >
              <source src={podcastVideo} type="video/mp4" />
              Video tidak dapat diputar.
            </video>
          </Reveal>

          <Reveal delay={0.1} direction="right">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-3">
              Tentang Exaque
            </p>
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Pengalaman sejak 2016.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Kenali perjalanan Exaque dan perspektif <em>founder</em> mengenai
              teknologi serta kualitas layanan pelanggan.
            </p>
            <Link
              to="/informasi/tentang-exaque"
              className="group mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Tentang Exaque</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 12. FAQ */}
      <FaqAccordion2027
        id="faq"
        linkTo="/informasi/faq"
        linkLabel="Lihat semua FAQ"
        items={HOME_FAQS_V11}
      />

      {/* 13. CTA Minta Demo */}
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
            onClick={() => openDemoModal()}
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
