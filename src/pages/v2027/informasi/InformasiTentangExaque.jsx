import React from "react";
import SEOMeta from "../../../components/common/SEOMeta";
import { ConceptHero2027 } from "../../../components/v2027/PageBlocks2027";
import { Reveal } from "../../../components/v2027/Motion2027";
import podcastPoster from "../../../assets/v2027/asset7.jpg";
import podcastVideo from "../../../assets/v2027/asset8.mp4";

export default function InformasiTentangExaque() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Tentang Exaque — Profil & Perjalanan | Exaque"
        description="Mengenal Exaque dan perjalanannya dalam mendampingi institusi mengelola layanan pelanggan sejak 2016."
        url="https://exaque.com/informasi/tentang-exaque"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Informasi"
        pageName="Tentang Exaque"
        title="Tentang Exaque"
        lead="Mengenal Exaque dan perjalanannya dalam mendampingi institusi mengelola layanan pelanggan."
        primaryAction={{ label: "Konsultasi", to: "/kontak" }}
      />

      <section id="tentang" className="py-16 lg:py-24 bg-white">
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
    </div>
  );
}
