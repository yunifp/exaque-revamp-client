import React from "react";
import { Link } from "react-router-dom";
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
import qrImg from "../../../assets/v2027/asset18.jpg";
import antrePintarImg from "../../../assets/v2027/asset17.jpg";
import enterpriseImg from "../../../assets/v2027/asset9.jpg";

export default function SolusiManajemenAntrean() {
  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Manajemen Antrean — Solusi Connected | Exaque"
        description="Hubungkan pelanggan dengan pelayanan cabang melalui sistem antrean yang membantu proses pengambilan nomor, pemanggilan, dan pelayanan berjalan lebih tertata."
        url="https://exaque.com/solusi/manajemen-antrean"
        exactTitle={true}
      />

      <ConceptHero2027
        sectionName="Solusi"
        pageName="Manajemen Antrean"
        label="Connected"
        title="Manajemen Antrean"
        lead="Hubungkan pelanggan dengan pelayanan cabang melalui sistem antrean yang membantu proses pengambilan nomor, pemanggilan, dan pelayanan berjalan lebih tertata."
        primaryAction={{ label: "Bandingkan produk", href: "#pilihan-produk" }}
        secondaryAction={{ label: "Diskusikan kebutuhan", to: "/kontak" }}
        visual={{
          src: qrImg,
          alt: "Pelanggan memindai QR untuk mengambil nomor lewat ponsel",
        }}
      />

      {/* Cara Kerja */}
      <section id="cara-kerja" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Dari mengambil nomor hingga dilayani.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pahami alur dasar sistem antrean tanpa harus menentukan produk
              terlebih dahulu.
            </p>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Ambil nomor",
                desc: "Pelanggan mengambil nomor melalui kios atau ponsel sesuai konfigurasi.",
              },
              {
                title: "Tunggu & dipanggil",
                desc: "Nomor dan konter tujuan diinformasikan melalui media display dan panggilan suara.",
              },
              {
                title: "Dilayani di konter",
                desc: "Petugas memanggil serta menyelesaikan layanan melalui aplikasi konter.",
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

      {/* Relevansi */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink max-w-[720px] mb-10">
              Apa yang membuat sistem antrean relevan bagi cabang?
            </h2>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Kemudahan akses",
                desc: "Pilihan kanal pengambilan nomor mengikuti kebutuhan pelanggan dan cabang.",
              },
              {
                title: "Kesinambungan pelayanan",
                desc: "Rancangan sistem dan dukungan operasional disesuaikan dengan kebutuhan institusi.",
              },
              {
                title: "Data pelayanan",
                desc: "Aktivitas yang tercatat dapat digunakan sebagai dasar pengukuran kinerja sesuai kemampuan produk.",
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

      {/* Pilihan Produk */}
      <section
        id="pilihan-produk"
        className="py-16 lg:py-24 bg-white scroll-mt-24"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[700px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Pilih produk sesuai kebutuhan operasional.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              AntrePintar dan Exaque Enterprise sama-sama mendukung kebutuhan
              antrean. Pembeda utamanya adalah kompleksitas alur layanan dan
              kebutuhan pengukuran.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <StaggerItem
              as="article"
              className="group rounded-[8px] border border-line-2027 overflow-hidden bg-white hover:border-maroon/35 hover:shadow-[0_14px_34px_rgba(33,31,35,0.08)] transition-all duration-200 flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={antrePintarImg}
                  alt="Pelanggan mengambil tiket antrean dari kios di cabang layanan"
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[22px] font-extrabold text-ink">
                    AntrePintar
                  </h3>
                  <p className="mt-1 text-[14.5px] font-bold text-maroon">
                    Sistem antrean praktis
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
                    Untuk kebutuhan pengambilan nomor, pemanggilan, dan
                    pengelolaan antrean dengan konfigurasi lebih sederhana.
                  </p>
                </div>
                <Link
                  to="/produk/antrepintar"
                  className="mt-6 inline-flex items-center justify-center gap-3 min-h-[48px] px-5 py-2.5 rounded-[4px] bg-maroon hover:bg-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline self-start"
                >
                  <span>Pelajari AntrePintar</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="group rounded-[8px] border border-line-2027 overflow-hidden bg-white hover:border-maroon/35 hover:shadow-[0_14px_34px_rgba(33,31,35,0.08)] transition-all duration-200 flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={enterpriseImg}
                  alt="Pelanggan menggunakan antrean ponsel di area layanan cabang"
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[22px] font-extrabold text-ink">
                    Exaque Enterprise
                  </h3>
                  <p className="mt-1 text-[14.5px] font-bold text-maroon">
                    Antrean &amp; perjalanan pelanggan
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.7] text-ink-secondary">
                    Untuk institusi yang membutuhkan alur layanan dan pengukuran
                    kinerja cabang yang lebih terstruktur.
                  </p>
                </div>
                <Link
                  to="/produk/exaque-enterprise"
                  className="mt-6 inline-flex items-center justify-center gap-3 min-h-[48px] px-5 py-2.5 rounded-[4px] bg-maroon hover:bg-wine text-white text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline self-start"
                >
                  <span>Pelajari Exaque Enterprise</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Bridge */}
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 pb-16">
        <BridgeBanner2027
          title="Ingin mengukur kinerja pelayanan cabang?"
          description="Pelajari bagaimana data dari perjalanan pelanggan membantu evaluasi layanan."
          to="/solusi/branch-intelligence"
          linkLabel="Branch Intelligence"
        />
      </div>

      <ContactBanner2027
        title="Temukan konfigurasi antrean yang sesuai."
        description="Ceritakan kebutuhan dan karakteristik operasional cabang Anda."
      />
    </div>
  );
}
