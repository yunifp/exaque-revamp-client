import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../components/common/SEOMeta";
import FaqAccordion2027 from "../../components/v2027/FaqAccordion2027";
import {
  HeroReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../components/v2027/Motion2027";
import {
  HOME_FAQS,
  HOME_MANAGED_TABLE,
  HOME_MEASURED_ITEMS,
  HOME_METRICS,
  HOME_PILLARS,
  HOME_SECTORS,
  HOME_SECURITY_ITEMS,
} from "../../data/v2027/pagesData";

import heroVisualImg from "../../assets/v2027/asset0.webp";
import logoIndosat from "../../assets/v2027/asset1.png";
import logoBcaFinance from "../../assets/v2027/asset2.png";
import logoAllianz from "../../assets/v2027/asset3.png";
import logoAxaMandiri from "../../assets/v2027/asset4.png";
import logoManulife from "../../assets/v2027/asset5.png";
import logoPrudential from "../../assets/v2027/asset6.png";
import podcastPoster from "../../assets/v2027/asset7.jpg";
import podcastVideo from "../../assets/v2027/asset8.mp4";

const CLIENT_LOGOS = [
  { src: logoIndosat, alt: "Indosat Ooredoo Hutchison" },
  { src: logoBcaFinance, alt: "BCA Finance" },
  { src: logoAllianz, alt: "Allianz" },
  { src: logoAxaMandiri, alt: "AXA Mandiri" },
  { src: logoManulife, alt: "Manulife" },
  { src: logoPrudential, alt: "Prudential" },
];

export default function Home2027() {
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
        title="Exaque - Sistem Manajemen Antrian & Solusi Perjalanan Pelanggan"
        description="Solusi sistem antrean, manajemen perjalanan pelanggan, dan pengelolaan operasional yang disesuaikan dengan kebutuhan dan skala bisnis Anda."
        url="https://exaque.com"
        exactTitle={true}
        schemas={organizationSchema}
      />

      {/* 1. Hero Section */}
      <section className="bg-soft-2027 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_1.07fr] items-center gap-10 lg:gap-[54px]">
          <HeroReveal className="min-w-0">
            <h1 className="text-[clamp(34px,3.82vw,56px)] font-extrabold leading-[1.14] tracking-[-0.045em] text-ink">
              <span className="block">Sistem antrean andal.</span>
              <span className="block">Kinerja cabang terukur.</span>
              <span className="block text-maroon">Operasional terkelola.</span>
            </h1>
            <p className="mt-6 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[530px]">
              Solusi sistem antrean, manajemen perjalanan pelanggan, dan
              pengelolaan operasional yang disesuaikan dengan kebutuhan dan
              skala bisnis Anda.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#solusi"
                className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(169,2,58,0.22)] no-underline"
              >
                <span>Temukan solusi Anda</span>
                <span
                  aria-hidden="true"
                  className="text-[18px] leading-none transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center min-h-[54px] px-6 py-3 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
              >
                Diskusikan kebutuhan
              </a>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.14} direction="right" className="min-w-0">
            <div className="overflow-hidden rounded-[8px] shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
              <img
                src={heroVisualImg}
                alt="Pengunjung memperoleh nomor antrean melalui ponsel di area layanan cabang"
                fetchPriority="high"
                className="w-full aspect-[1.21] object-cover object-[52%_center] block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. Client Logos Trust Strip (Seamless Infinite Marquee) */}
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
                    className="h-9 sm:h-10 lg:h-11 w-auto max-w-[155px] object-contain shrink-0 opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-200"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Pillars: Connected / Measured / Managed */}
      <section id="solusi" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-11 mb-10 lg:mb-11">
            <h2 className="text-[clamp(28px,3.35vw,46px)] font-extrabold tracking-[-0.045em] leading-[1.14] text-ink">
              Apa yang Anda butuhkan?
            </h2>
            <p className="text-[16px] leading-[1.7] text-ink-secondary max-w-[460px]">
              Tentukan kebutuhan Anda hari ini. Kembangkan solusi ketika bisnis
              Anda membutuhkannya.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_PILLARS.map((pillar) => (
              <StaggerItem
                key={pillar.title}
                as="article"
                className="flex flex-col justify-between p-7 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-colors transition-shadow duration-200"
              >
                <div>
                  <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-maroon mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-[16px] font-bold text-ink leading-[1.45] mb-3">
                    {pillar.need}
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

          <Reveal delay={0.12}>
            <p className="mt-8 text-[15px] text-ink-secondary">
              Belum yakin solusi yang tepat?{" "}
              <a
                href="#kontak"
                className="font-bold text-maroon hover:underline underline-offset-4 inline-flex items-center gap-1.5"
              >
                Mari diskusikan kebutuhan Anda →
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Proof / Case Study Indosat */}
      <section
        id="studi-kasus"
        className="py-16 lg:py-20 bg-wine-dark text-white scroll-mt-24"
      >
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

      {/* 5. Measured · Customer Journey Management */}
      <section id="measured" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
          <Reveal className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-4">
              Measured · Customer Journey Management
            </p>
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Kelola perjalanan pelanggan. Tingkatkan kinerja cabang.
            </h2>
            <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[540px]">
              Kelola setiap tahapan perjalanan pelanggan di cabang, pantau alur
              layanan, dan manfaatkan data untuk mengevaluasi kinerja
              operasional.
            </p>
            <a
              href="#kontak"
              className="group mt-7 inline-flex items-center gap-3 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Diskusikan Customer Journey Management</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </Reveal>

          <StaggerGrid className="min-w-0 grid gap-5">
            {HOME_MEASURED_ITEMS.map((item) => (
              <StaggerItem
                key={item.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-soft-2027 hover:border-maroon/35 hover:bg-white hover:shadow-[0_10px_28px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <h3 className="text-[19px] font-extrabold tracking-[-0.025em] text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  {item.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. Managed · Managed Services + Comparison Table */}
      <section
        id="managed"
        className="py-16 lg:py-24 bg-soft-2027 scroll-mt-24"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-10 lg:gap-14 items-start">
          <Reveal className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-4">
              Managed · Managed Services
            </p>
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Investasi yang relevan. Operasional yang terkelola.
            </h2>
            <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pertahankan aset dan sistem yang masih sesuai, atau pilih model
              pengelolaan berlangganan berdasarkan kebutuhan cabang Anda.{" "}
              <span id="business-support">
                Business Support dapat ditambahkan sesuai lingkup kerja sama.
              </span>
            </p>
            <Link
              to="/solusi/managed-services"
              className="group mt-7 inline-flex items-center gap-3 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Pelajari model layanan</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </Reveal>

          <Reveal
            delay={0.12}
            className="min-w-0 bg-white border border-line-2027 rounded-[8px] p-5 sm:p-6 shadow-[0_6px_22px_rgba(33,31,35,0.04)]"
          >
            <h3 className="text-[18px] font-extrabold text-ink mb-4">
              Pilihan model pengelolaan
            </h3>
            <div
              className="overflow-x-auto"
              tabIndex={0}
              aria-label="Tabel model pengelolaan"
            >
              <table className="w-full min-w-[520px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="border-b-2 border-line-2027 text-ink">
                    <th scope="col" className="py-2.5 pr-3 font-bold">
                      Aspek
                    </th>
                    <th scope="col" className="py-2.5 px-3 font-bold">
                      Bangun sendiri
                    </th>
                    <th scope="col" className="py-2.5 px-3 font-bold">
                      Beli putus
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 pl-3 font-bold text-maroon"
                    >
                      Managed
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-2027 text-ink-secondary">
                  {HOME_MANAGED_TABLE.map((row) => (
                    <tr
                      key={row.aspect}
                      className="hover:bg-soft-2027/70 transition-colors"
                    >
                      <td className="py-3 pr-3 font-semibold text-ink">
                        {row.aspect}
                      </td>
                      <td className="py-3 px-3">{row.build}</td>
                      <td className="py-3 px-3">{row.buy}</td>
                      <td className="py-3 pl-3 font-medium text-ink bg-rose-2027/45">
                        {row.managed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[12.5px] leading-[1.6] text-ink-secondary">
              Perbandingan bersifat umum. Cakupan, investasi, biaya, dan SLA
              mengikuti konfigurasi serta kontrak.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. Industries */}
      <section id="industri" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10 lg:mb-12">
            <h2 className="text-[clamp(28px,3.35vw,46px)] font-extrabold tracking-[-0.045em] leading-[1.14] text-ink">
              Beragam industri, satu fokus: layanan yang lebih baik.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Solusi yang menyesuaikan karakteristik dan kebutuhan setiap
              jaringan cabang.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOME_SECTORS.map((sector) => (
              <StaggerItem
                key={sector.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[19px] font-extrabold tracking-[-0.025em] text-ink mb-2">
                    {sector.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-ink-secondary">
                    {sector.desc}
                  </p>
                </div>
                {sector.to && (
                  <Link
                    to={sector.to}
                    className="group mt-4 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                  >
                    <span>{sector.cta}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                )}
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 8. Security & Continuity */}
      <section
        id="keamanan"
        className="py-16 lg:py-24 bg-soft-2027 scroll-mt-24"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
          <Reveal className="min-w-0">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Keamanan dan kesinambungan sistem.
            </h2>
            <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Kebutuhan teknis dan operasional dievaluasi sejak awal untuk
              menyesuaikan solusi dengan kebijakan institusi Anda.
            </p>
            <a
              href="#kontak"
              className="group mt-7 inline-flex items-center gap-2.5 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Diskusikan dengan tim teknis kami</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </Reveal>

          <StaggerGrid className="min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {HOME_SECURITY_ITEMS.map((item) => (
              <StaggerItem
                key={item.title}
                className="p-6 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <h3 className="text-[17px] font-extrabold text-ink mb-2">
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

      {/* 9. About / Founder Podcast */}
      <section id="tentang" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-[1.12fr_1fr] gap-10 lg:gap-14 items-center">
          <Reveal direction="left">
            <video
              controls
              playsInline
              preload="none"
              poster={podcastPoster}
              aria-label="Podcast founder Exaque"
              className="w-full aspect-video rounded-[8px] bg-black object-cover shadow-[0_12px_32px_rgba(33,31,35,0.14)]"
            >
              <source src={podcastVideo} type="video/mp4" />
              Video tidak dapat diputar pada browser Anda.
            </video>
          </Reveal>

          <Reveal delay={0.1} direction="right" className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.095em] text-maroon mb-4">
              Tentang Exaque
            </p>
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Di balik perjalanan Exaque.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Perspektif founder tentang perjalanan industri sistem antrean,
              customer journey, dan peran teknologi dalam kualitas layanan
              pelanggan.
            </p>
            <div className="mt-6 pl-4 border-l-[3px] border-maroon">
              <strong className="block text-[18px] font-extrabold text-ink">
                Sejak 2016
              </strong>
              <p className="text-[14.5px] text-ink-secondary mt-0.5">
                Mendampingi institusi dalam mengelola layanan pelanggan.
              </p>
            </div>
            <a
              href="https://10anniversary.exaque.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-3 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
            >
              <span>Kenali perjalanan Exaque</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* 10. FAQ */}
      <FaqAccordion2027
        id="faq"
        lead="Informasi awal untuk membantu Anda memilih solusi."
        linkTo="/sistem-manajemen-antrian"
        linkLabel="Panduan sistem antrean"
        items={HOME_FAQS}
      />

      {/* 11. Contact CTA */}
      <section id="kontak" className="py-16 bg-ink text-white scroll-mt-24">
        <Reveal className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[640px]">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-white">
              Temukan solusi yang tepat untuk cabang Anda.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-white/80">
              Ceritakan kebutuhan Anda. Kami siap membantu menentukan langkah
              yang relevan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/kontak"
              className="group inline-flex items-center justify-center gap-4 min-h-[54px] px-6 py-3 rounded-[4px] bg-maroon hover:bg-wine border border-maroon hover:border-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(169,2,58,0.35)] no-underline"
            >
              <span>Diskusikan kebutuhan Anda</span>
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
