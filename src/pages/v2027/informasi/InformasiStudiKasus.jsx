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
import StoryMainSection from "../../../components/informasi/storymainsection";
import indosatLogo from "../../../assets/v2027/indosat.png";
import indosatHeroImg from "../../../assets/v2027/indosat-case-hero-v11.png";
import qrImg from "../../../assets/v2027/qr.jpg";
import apTiketImg from "../../../assets/v2027/ap-tiket-digital.webp";
import apDilayaniImg from "../../../assets/v2027/ap-dilayani.webp";

const CASE_METRICS = [
  {
    value: "220",
    unit: "gerai",
    title: "Skala implementasi",
    desc: "Perluasan penerapan dilakukan dalam waktu kurang dari empat bulan.",
  },
  {
    value: "1,6 juta+",
    unit: "",
    title: "Tiket layanan",
    desc: "Tiket yang tercatat sejak 2024 hingga periode laporan.",
  },
  {
    value: "0",
    unit: "insiden",
    title: "Insiden bersumber dari aplikasi",
    desc: "Sejak April 2023 hingga periode laporan November 2026.",
  },
];

const MOBILE_TICKET_FLOW = [
  {
    img: qrImg,
    alt: "Pelanggan memperoleh tiket antrean ponsel",
    title: "Ambil nomor antrean",
    desc: "Pelanggan memperoleh nomor antrean melalui ponsel.",
  },
  {
    img: apTiketImg,
    alt: "Tampilan tiket digital di ponsel",
    title: "Pantau giliran",
    desc: "Pelanggan dapat melihat informasi status antrean dan menunggu lebih fleksibel.",
  },
  {
    img: apDilayaniImg,
    alt: "Pelayanan pelanggan di konter",
    title: "Datang saat giliran tiba",
    desc: "Pelanggan menuju konter yang sesuai ketika nomor antreannya dipanggil.",
  },
];

const KEY_LESSONS = [
  {
    title: "Pengalaman pelanggan",
    desc: "Evaluasi apakah informasi giliran mudah dipahami dan membantu pelanggan menunggu secara fleksibel.",
  },
  {
    title: "Keselarasan dengan pelayanan",
    desc: "Pastikan status tiket dan proses pemanggilan pelanggan di konter dapat berjalan selaras.",
  },
  {
    title: "Keandalan di banyak lokasi",
    desc: "Perhatikan rekam jejak implementasi dan cakupan dukungan ketika solusi diterapkan pada jaringan gerai.",
  },
];

export default function InformasiStudiKasus() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="Studi Kasus Mobile Ticket Indosat | Exaque"
        description="Studi kasus implementasi Mobile Ticket Exaque di jaringan gerai Indosat, dengan fokus skala penerapan dan keandalan aplikasi."
        url="https://exaque.com/informasi/studi-kasus"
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
              <span>Sumber Daya</span>
              <span>/</span>
              <span className="text-ink font-semibold">Studi Kasus</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={indosatLogo}
                    alt="Indosat Ooredoo Hutchison"
                    className="h-10 md:h-11 w-auto object-contain"
                  />
                  <div className="border-l border-line-2027 pl-4">
                    <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-maroon">
                      Studi kasus · Telekomunikasi
                    </p>
                    <p className="text-[14px] font-bold text-ink">
                      Mobile Ticket Indosat
                    </p>
                  </div>
                </div>

                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Tiga tahun tanpa{" "}
                  <span className="text-maroon">insiden aplikasi.</span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Penerapan Mobile Ticket yang terintegrasi dengan Qmatic
                  Orchestra di jaringan gerai layanan nasional Indosat.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#hasil"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5"
                  >
                    Lihat hasil penerapan <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)] aspect-video">
                  <img
                    src={indosatHeroImg}
                    alt="Pelanggan menggunakan tiket antrean ponsel di gerai layanan telekomunikasi"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. HASIL PENERAPAN */}
      <section id="hasil" className="py-16 md:py-20 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-2.5">
                Hasil penerapan Mobile Ticket.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Skala implementasi dan keandalan yang tercatat dalam studi kasus
                Exaque.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_METRICS.map((m) => (
              <StaggerItem key={m.title}>
                <div className="h-full p-7 rounded-xl border border-line-2027 bg-soft-2027">
                  <div className="text-[40px] md:text-[46px] font-extrabold tracking-[-0.035em] leading-none text-maroon mb-4">
                    {m.value}{" "}
                    {m.unit && (
                      <span className="text-[18px] font-bold text-ink">
                        {m.unit}
                      </span>
                    )}
                  </div>
                  <strong className="block text-[16px] font-bold text-ink mb-1.5">
                    {m.title}
                  </strong>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.6]">
                    {m.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Sumber: laporan studi kasus Exaque, 19 November 2026. Nol insiden
            mengacu pada aplikasi Mobile Ticket, bukan seluruh jaringan atau
            infrastruktur layanan.
          </p>
        </div>
      </section>

      {/* 3. TANTANGAN, SOLUSI & ALUR */}
      <section
        id="penerapan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-8">
              Antrean ponsel yang andal di jaringan gerai.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Tantangan
                </p>
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Memberikan kepastian ketika pelanggan menunggu.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Bagi jaringan layanan dengan banyak gerai, digitalisasi
                  antrean tidak hanya soal mengambil nomor melalui ponsel.
                  Informasi giliran juga perlu selaras dengan pelayanan di
                  konter, sehingga pelanggan dapat menunggu dengan lebih
                  fleksibel.
                </p>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Solusi
                </p>
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Mobile Ticket terintegrasi dengan Qmatic Orchestra.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Penerapan Mobile Ticket memungkinkan pelanggan mendapatkan
                  nomor antrean melalui ponsel dan memperoleh informasi status
                  giliran. Informasi antrean terhubung dengan sistem layanan
                  yang digunakan di gerai.
                </p>
              </article>
            </StaggerItem>
          </StaggerGrid>

          <Reveal>
            <h3 className="text-[22px] font-extrabold text-ink mb-6">
              Bagaimana pelanggan menggunakan Mobile Ticket
            </h3>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOBILE_TICKET_FLOW.map((step) => (
              <StaggerItem key={step.title}>
                <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-soft-2027">
                    <img
                      src={step.img}
                      alt={step.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="text-[17.5px] font-bold text-ink mb-1.5">
                      {step.title}
                    </h4>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.6]">
                      {step.desc}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. PELAJARAN UTAMA */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5">
              <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3.5">
                Keandalan lebih dari sekadar tiket digital.
              </h2>
              <p className="text-[15.5px] text-ink-secondary leading-[1.68] mb-5">
                Bagi institusi yang mengelola banyak lokasi layanan, kasus ini
                menunjukkan pentingnya mempertimbangkan keandalan aplikasi,
                integrasi sistem antrean, serta dukungan operasional.
              </p>
              <Link
                to="/solusi/manajemen-antrean"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
              >
                Pelajari solusi Manajemen Antrean{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 space-y-4">
              {KEY_LESSONS.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="p-5 rounded-xl border border-line-2027 bg-soft-2027">
                    <h3 className="text-[17.5px] font-bold text-ink mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.62]">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. KISAH PELANGGAN CMS (TETAP TERHUBUNG KE API BACKEND) */}
      <section className="py-16 md:py-20 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 mb-4">
          <Reveal>
            <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
              Kisah Pelanggan Lainnya
            </p>
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.025em] text-ink">
              Pengalaman implementasi di berbagai institusi.
            </h2>
          </Reveal>
        </div>
        <StoryMainSection />
      </section>

      {/* 6. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Diskusikan kebutuhan antrean ponsel Anda.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali solusi Exaque dan cara penerapannya sesuai kebutuhan
              jaringan layanan Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Manajemen Antrean")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
