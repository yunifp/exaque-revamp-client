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
import founderImg from "../../../assets/v2027/founder.jpg";
import podcastVideo from "../../../assets/v2027/podcast.mp4";
import teamExaqueImg from "../../../assets/v2027/team-exaque.webp";

const PILLARS = [
  {
    symbol: "↔",
    title: "Connected",
    desc: "Atur giliran, hubungkan pelanggan dengan petugas, dan kendalikan waktu tunggu.",
    to: "/solusi/manajemen-antrean",
    linkLabel: "Manajemen Antrean",
  },
  {
    symbol: "▥",
    title: "Measured",
    desc: "Kelola perjalanan pelanggan dan manfaatkan data pelayanan untuk menentukan prioritas perbaikan.",
    to: "/solusi/manajemen-perjalanan-pelanggan",
    linkLabel: "Manajemen Perjalanan Pelanggan",
  },
  {
    symbol: "⚙",
    title: "Managed",
    desc: "Percayakan pengelolaan infrastruktur, aplikasi, dan dukungan teknis pada Exaque.",
    to: "/solusi/managed-services",
    linkLabel: "Managed Service",
  },
];

export default function InformasiTentangExaque() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="Tentang Exaque | Exaque"
        description="PT Exaque Mandiri Makmur berfokus pada sistem antrean, manajemen perjalanan pelanggan, serta pengelolaan sistem untuk layanan tatap muka sejak 2016."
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
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Mendampingi perjalanan pelanggan{" "}
                  <span className="text-maroon block mt-1">sejak 2016.</span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  PT Exaque Mandiri Makmur berfokus pada sistem antrean,
                  manajemen perjalanan pelanggan, serta pengelolaan sistem untuk
                  layanan tatap muka.
                </p>
                <button
                  type="button"
                  onClick={() => openDemoModal("")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  Minta Demo <span aria-hidden="true">→</span>
                </button>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)]">
                  <img
                    src={founderImg}
                    alt="Dokumentasi podcast founder Exaque"
                    className="w-full h-auto block object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. CONNECTED. MEASURED. MANAGED. */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Connected. Measured. Managed.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Tiga pilar yang membentuk cara kami menjawab kebutuhan
                operasional pelanggan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-lg bg-rose-2027 text-maroon flex items-center justify-center text-[20px] font-bold mb-5"
                  >
                    {pillar.symbol}
                  </div>
                  <h3 className="text-[20px] font-bold text-ink mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] text-ink-secondary leading-[1.65] mb-5">
                    {pillar.desc}
                  </p>
                  <Link
                    to={pillar.to}
                    className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                  >
                    {pillar.linkLabel} <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. DI BALIK PERJALANAN EXAQUE (VIDEO PODCAST) */}
      <section className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-8">
              Di balik perjalanan Exaque.
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-black shadow-sm">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={founderImg}
                    className="w-full h-auto block"
                  >
                    <source src={podcastVideo} type="video/mp4" />
                  </video>
                </div>
              </div>
              <div className="lg:col-span-5">
                <h3 className="text-[22px] font-bold text-ink mb-3">
                  Perspektif founder
                </h3>
                <p className="text-[15.5px] text-ink-secondary leading-[1.7] mb-5">
                  Perjalanan Exaque, perubahan kebutuhan layanan pelanggan, dan
                  peran teknologi dalam membantu pelayanan tatap muka.
                </p>
                <a
                  href="https://10anniversary.exaque.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-maroon hover:text-wine"
                >
                  Kenali perjalanan Exaque <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. TIM EXAQUE */}
      <section id="tim-exaque" className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Tim Exaque
                </p>
                <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3.5">
                  Tim yang mendukung operasional pelanggan.
                </h2>
                <p className="text-[15.5px] text-ink-secondary leading-[1.7]">
                  Tim Exaque mendampingi penerapan dan pengelolaan solusi sesuai
                  ruang lingkup yang disepakati.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-soft-2027 shadow-sm">
                  <img
                    src={teamExaqueImg}
                    alt="Dokumentasi tim pertama Exaque saat bekerja dengan perangkat sistem antrean"
                    loading="lazy"
                    className="w-full h-auto block object-contain"
                  />
                </div>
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
              Lihat langsung bagaimana solusi Exaque bekerja.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali produk dan cara penerapannya di lingkungan pelayanan Anda.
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
