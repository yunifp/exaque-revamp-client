import React from "react";
import SEOMeta from "../../../components/common/SEOMeta";
import {
  BridgeBanner2027,
  ConceptHero2027,
  ContactBanner2027,
} from "../../../components/v2027/PageBlocks2027";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";
import journeyBeforeImg from "../../../assets/v2027/asset10.jpg";

export default function SolusiManajemenPerjalanan() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Manajemen Perjalanan Pelanggan — Customer Journey Management | Exaque"
        description="Kelola tahapan sebelum pelanggan datang, selama pelayanan berlangsung, hingga setelah layanan selesai."
        url="https://exaque.com/solusi/manajemen-perjalanan-pelanggan"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Solusi"
        pageName="Manajemen Perjalanan Pelanggan"
        label="Customer Journey Management"
        title="Manajemen Perjalanan Pelanggan"
        lead="Kelola tahapan sebelum pelanggan datang, selama pelayanan berlangsung, hingga setelah layanan selesai."
        primaryAction={{
          label: "Pelajari Exaque Enterprise",
          to: "/produk/exaque-enterprise",
        }}
        secondaryAction={{ label: "Konsultasi", to: "/kontak" }}
        visual={{
          src: journeyBeforeImg,
          alt: "Pelanggan menjadwalkan kunjungan menggunakan ponsel dari rumah",
        }}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Pahami setiap tahap perjalanan pelanggan.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Sistem membantu institusi menata alur interaksi yang relevan
              dengan layanan cabang.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Sebelum datang",
                desc: "Rencanakan kunjungan melalui janji temu atau antrean virtual sesuai konfigurasi.",
              },
              {
                title: "Di cabang",
                desc: "Kelola registrasi, antrean, dan pelayanan di konter.",
              },
              {
                title: "Setelah pelayanan",
                desc: "Kumpulkan umpan balik dan gunakan data yang tersedia untuk mengevaluasi layanan.",
              },
            ].map((item) => (
              <StaggerItem
                key={item.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <h3 className="text-[19px] font-extrabold text-ink mb-2">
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

      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink max-w-[720px] mb-8">
              Pengukuran melengkapi pengelolaan perjalanan pelanggan.
            </h2>
          </Reveal>
          <BridgeBanner2027
            title="Branch Intelligence"
            description="Pahami pola kunjungan, waktu pelayanan, dan perbandingan kinerja cabang."
            to="/solusi/branch-intelligence"
            linkLabel="Pelajari Branch Intelligence"
          />
        </div>
      </section>

      <ContactBanner2027
        title="Diskusikan alur layanan yang dibutuhkan."
        description="Sesuaikan modul dan konfigurasi dengan kebutuhan institusi."
      />
    </div>
  );
}
