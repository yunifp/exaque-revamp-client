import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import {
  BridgeBanner2027,
  ConceptHero2027,
  ContactBanner2027,
} from "../../../components/v2027/PageBlocks2027";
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
          alt: "Ilustrasi pelanggan memindai QR untuk mengambil nomor lewat ponsel",
          caption: "Ilustrasi pengambilan nomor melalui ponsel.",
        }}
      />

      {/* Cara Kerja */}
      <section id="cara-kerja" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Dari mengambil nomor hingga dilayani.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pahami alur dasar sistem antrean tanpa harus menentukan produk
              terlebih dahulu.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <article
                key={item.title}
                className="p-6 rounded-[8px] border border-line-2027 bg-white"
              >
                <h3 className="text-[19px] font-extrabold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Relevansi */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink max-w-[720px] mb-10">
            Apa yang membuat sistem antrean relevan bagi cabang?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <article
                key={item.title}
                className="p-6 rounded-[8px] border border-line-2027 bg-white"
              >
                <h3 className="text-[19px] font-extrabold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pilihan Produk */}
      <section id="pilihan-produk" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="max-w-[700px] mb-10">
            <h2 className="text-[clamp(28px,3.2vw,42px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Pilih produk sesuai kebutuhan operasional.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              AntrePintar dan Exaque Enterprise sama-sama mendukung kebutuhan
              antrean. Pembeda utamanya adalah kompleksitas alur layanan dan
              kebutuhan pengukuran.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <article className="rounded-[8px] border border-line-2027 overflow-hidden bg-white flex flex-col">
              <figure>
                <img
                  src={antrePintarImg}
                  alt="Ilustrasi pelanggan mengambil tiket antrean dari kios di cabang layanan"
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover block"
                />
                <figcaption className="text-[11px] px-5 pt-2 text-[#706b70] text-right">
                  Ilustrasi penggunaan AntrePintar.
                </figcaption>
              </figure>
              <div className="p-6 pt-3 flex-1 flex flex-col justify-between">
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
                  className="mt-6 inline-flex items-center justify-center gap-3 min-h-[48px] px-5 py-2.5 rounded-[4px] bg-maroon hover:bg-wine text-white text-[14px] font-bold transition-colors no-underline self-start"
                >
                  <span>Pelajari AntrePintar</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            <article className="rounded-[8px] border border-line-2027 overflow-hidden bg-white flex flex-col">
              <figure>
                <img
                  src={enterpriseImg}
                  alt="Ilustrasi pelanggan menggunakan antrean ponsel di area layanan cabang"
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover block"
                />
                <figcaption className="text-[11px] px-5 pt-2 text-[#706b70] text-right">
                  Ilustrasi layanan cabang Exaque Enterprise.
                </figcaption>
              </figure>
              <div className="p-6 pt-3 flex-1 flex flex-col justify-between">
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
                  className="mt-6 inline-flex items-center justify-center gap-3 min-h-[48px] px-5 py-2.5 rounded-[4px] bg-maroon hover:bg-wine text-white text-[14px] font-bold transition-colors no-underline self-start"
                >
                  <span>Pelajari Exaque Enterprise</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </div>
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
