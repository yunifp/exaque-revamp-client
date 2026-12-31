import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import { useDemoModal } from "../../../components/v2027/DemoModalContext";
import {
  HeroReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";
import aboutHeroImg from "../../../assets/v2027/v23-hero-tentang-exaque.jpg";
import teamExaqueImg from "../../../assets/v2027/team-exaque.webp";
import founderImg from "../../../assets/v2027/v19-founder-poster.webp";
import podcastVideo from "../../../assets/v2027/podcast.mp4";
import iconConnected from "../../../assets/v2027/v17b-index-2.png";
import iconMeasured from "../../../assets/v2027/v17b-index-3.png";
import iconManaged from "../../../assets/v2027/v17b-index-4.png";
import icoPengalaman from "../../../assets/v2027/icons/tentang-exaque/pengalaman.png";
import icoSolusi from "../../../assets/v2027/icons/tentang-exaque/solusi.png";
import icoKesinambungan from "../../../assets/v2027/icons/tentang-exaque/kesinambungan-1.png";
import icoKomitmen from "../../../assets/v2027/icons/tentang-exaque/komitmen.png";
import icoIntegritas from "../../../assets/v2027/icons/tentang-exaque/integritas.png";
import icoKeahlian from "../../../assets/v2027/icons/tentang-exaque/keahlian.png";
import icoTimKerja from "../../../assets/v2027/icons/tentang-exaque/tim-kerja.png";

const MILESTONES = [
  {
    year: "1990-an",
    desc: "Awal pengalaman tim pendiri di industri sistem antrean.",
  },
  {
    year: "2016",
    desc: "PT Exaque Mandiri Makmur didirikan.",
  },
  {
    year: "2026",
    desc: "Satu dekade perjalanan Exaque.",
  },
];

const WHY_EXAQUE = [
  {
    icon: icoPengalaman,
    title: "Pengalaman menghadapi kebutuhan nyata.",
    desc: "Pengalaman di berbagai lingkungan cabang membantu kami memahami perbedaan alur, karakter pelanggan, kebijakan organisasi dan kebutuhan petugas pelayanan.",
  },
  {
    icon: icoSolusi,
    title: "Solusi sesuai kebutuhan.",
    desc: "Dari sistem antrean praktis hingga manajemen perjalanan pelanggan lintas cabang, kami membantu memilih cakupan teknologi berdasarkan tujuan operasional, bukan sekadar kelengkapan fitur.",
  },
  {
    icon: icoKesinambungan,
    title: "Kesinambungan setelah implementasi.",
    desc: (
      <>
        Pemeliharaan, dukungan teknis dan pengelolaan melalui{" "}
        <em>Managed Service</em> membantu institusi menjaga sistem tetap
        berfungsi sesuai ruang lingkup layanan yang disepakati.
      </>
    ),
  },
];

const PILLARS = [
  {
    icon: iconConnected,
    title: <em>Connected</em>,
    desc: "Hubungkan pelanggan dan layanan dalam satu alur antrean.",
    to: "/solusi/manajemen-antrean",
    linkLabel: "Manajemen Antrean",
  },
  {
    icon: iconMeasured,
    title: <em>Measured</em>,
    desc: "Ukur perjalanan pelanggan dan kinerja pelayanan untuk menentukan prioritas perbaikan.",
    to: "/solusi/manajemen-perjalanan-pelanggan",
    linkLabel: "Manajemen Perjalanan Pelanggan",
  },
  {
    icon: iconManaged,
    title: <em>Managed</em>,
    desc: "Kelola sistem dan dukungan teknis agar organisasi dapat berfokus pada pelayanan.",
    to: "/solusi/managed-services",
    linkLabel: <em>Managed Service</em>,
  },
];

const VALUES = [
  {
    icon: icoKomitmen,
    title: "Komitmen",
    desc: "Menjaga tanggung jawab terhadap kebutuhan dan kesinambungan layanan pelanggan sesuai kesepakatan.",
  },
  {
    icon: icoIntegritas,
    title: "Integritas",
    desc: "Menyampaikan kondisi, kemampuan dan batasan solusi secara terbuka, serta menjaga kepercayaan dalam setiap hubungan kerja.",
  },
  {
    icon: icoKeahlian,
    title: "Keahlian",
    desc: "Menggunakan pengalaman teknis dan pemahaman proses pelayanan untuk merancang solusi yang tepat guna.",
  },
  {
    icon: icoTimKerja,
    title: "Tim Kerja",
    desc: "Mengutamakan koordinasi antara tim Exaque dan tim pelanggan agar penerapan serta pengelolaan sistem berjalan terarah.",
  },
];

export default function InformasiTentangExaque() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Tentang Exaque | Exaque"
        description="Mengelola waktu tunggu. Membangun kepercayaan. Kami membantu organisasi mengelola antrean, memahami kinerja pelayanan dan menjaga kesinambungan sistem di cabang."
        url="https://exaque.com/informasi/tentang-exaque"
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
              <span className="text-ink font-semibold">Tentang Exaque</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-maroon mb-3">
                  Tentang Exaque
                </p>
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Mengelola waktu tunggu.
                  <span className="text-maroon block mt-1">
                    Membangun kepercayaan.
                  </span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-3">
                  Kami membantu organisasi mengelola antrean, memahami kinerja
                  pelayanan dan menjaga kesinambungan sistem di cabang.
                </p>
                <p className="text-[13.5px] font-semibold text-ink-secondary mb-7">
                  PT Exaque Mandiri Makmur · Berdiri sejak 2016
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#perjalanan-exaque"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Kenali Exaque
                  </a>
                  <button
                    type="button"
                    onClick={() => openDemoModal("")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)]">
                  <img
                    src={aboutHeroImg}
                    alt="Profesional berkolaborasi dalam penerapan sistem pelayanan cabang"
                    className="w-full h-auto block object-cover"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. PERJALANAN KAMI */}
      <section id="perjalanan-exaque" className="py-16 md:py-22 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-6">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Perjalanan kami
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-4">
                Berawal dari pemahaman tentang antrean.
              </h2>
              <p className="text-[16px] md:text-[17px] text-ink font-medium leading-[1.68] mb-5">
                Bagi kami, waktu pelanggan berharga. Teknologi seharusnya
                membantu organisasi memberikan pelayanan yang lebih teratur,
                terukur dan dapat diandalkan.
              </p>
              <div className="space-y-4 text-[15px] text-ink-secondary leading-[1.72]">
                <p>
                  Sejak dekade 1990-an, tim pendiri Exaque telah terlibat dalam
                  pengenalan sistem antrean digital di Indonesia. Pengalaman
                  tersebut membentuk pemahaman kami bahwa kualitas pelayanan
                  tidak hanya bergantung pada perangkat, tetapi juga pada
                  bagaimana proses dan sumber daya dikelola.
                </p>
                <p>
                  PT Exaque Mandiri Makmur berdiri pada 10 November 2016. Dari
                  fondasi itu, kami terus mengembangkan pendekatan yang
                  menghubungkan pengelolaan antrean, pemanfaatan data dan
                  dukungan operasional.
                </p>
                <p>
                  Kini, Exaque mendampingi organisasi di sektor keuangan,
                  telekomunikasi dan layanan publik dengan solusi yang
                  disesuaikan dengan kebutuhan lingkungan pelayanan mereka.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
              <div className="rounded-xl overflow-hidden border border-line-2027 bg-soft-2027 shadow-sm">
                <img
                  src={teamExaqueImg}
                  alt="Dokumentasi tim awal Exaque saat bekerja dengan perangkat sistem antrean"
                  loading="lazy"
                  className="w-full h-auto block object-contain"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {MILESTONES.map((m) => (
                  <div
                    key={m.year}
                    className="p-4 rounded-xl bg-soft-2027 border border-line-2027"
                  >
                    <strong className="block text-[20px] font-extrabold text-maroon mb-1">
                      {m.year}
                    </strong>
                    <span className="text-[13px] text-ink-secondary leading-[1.55] block">
                      {m.desc}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. MENGAPA EXAQUE */}
      <section
        id="mengapa-exaque"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[780px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Mengapa Exaque?
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Nilai yang kami bawa tidak berhenti pada pemasangan sistem. Kami
                memahami bahwa kebutuhan pelayanan berubah, sementara
                operasional harus tetap berjalan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_EXAQUE.map((item) => (
              <StaggerItem key={item.title}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 rounded-xl object-contain mb-4 block"
                  />
                  <h3 className="text-[18.5px] font-bold text-ink mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.68]">
                    {item.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. TIGA PILAR */}
      <section id="pilar-exaque" className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Tiga pilar. Satu tujuan pelayanan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Pendekatan Exaque untuk membantu organisasi mengelola waktu
                tunggu dan operasional cabang.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <StaggerItem key={pillar.to}>
                <article className="h-full p-7 rounded-[8px] border border-line-2027 bg-white flex flex-col justify-between hover:border-maroon/40 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-all duration-200">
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
                    <h3 className="text-[22px] font-extrabold tracking-[-0.03em] text-ink mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] text-ink-secondary leading-[1.7] mb-5">
                      {pillar.desc}
                    </p>
                  </div>
                  <Link
                    to={pillar.to}
                    className="group mt-auto inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
                  >
                    <span>{pillar.linkLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. FONDASI KEMITRAAN (4 NILAI) */}
      <section
        id="fondasi-kemitraan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Fondasi kemitraan Exaque
              </p>
              <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3.5">
                Kepercayaan dibangun melalui cara kami bekerja.
              </h2>
              <p className="text-[15.5px] text-ink-secondary leading-[1.68]">
                Empat nilai yang menjadi dasar dalam mendampingi pelanggan,
                sejak perencanaan hingga pengelolaan solusi.
              </p>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUES.map((val) => (
                <StaggerItem key={val.title}>
                  <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                    <img
                      src={val.icon}
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-xl object-contain mb-3.5 block"
                    />
                    <h3 className="text-[18px] font-bold text-ink mb-2">
                      {val.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                      {val.desc}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 6. PERSPEKTIF FOUNDER (PODCAST) */}
      <section id="perspektif-founder" className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Perspektif <em>founder</em>
                </p>
                <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3.5">
                  Di balik satu dekade perjalanan Exaque.
                </h2>
                <p className="text-[15.5px] text-ink-secondary leading-[1.7] mb-3">
                  Mengenal perjalanan perusahaan, perubahan kebutuhan pelayanan
                  tatap muka, dan pandangan pendiri Exaque mengenai masa depan
                  industri sistem antrean.
                </p>
                <p className="text-[14px] text-ink-secondary mb-5">
                  Cuplikan podcast perayaan 10 tahun Exaque.
                </p>
                <a
                  href="https://10anniversary.exaque.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-maroon hover:text-wine"
                >
                  Jelajahi perjalanan Exaque <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-black shadow-sm">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={founderImg}
                    aria-label="Cuplikan podcast perayaan 10 tahun Exaque"
                    className="w-full h-auto block"
                  >
                    <source src={podcastVideo} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Kenali solusi Exaque lebih dekat.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Lihat bagaimana teknologi kami dapat diterapkan pada kebutuhan
              pelayanan Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
