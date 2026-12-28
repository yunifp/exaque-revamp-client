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

import apHeroImg from "../../assets/v2027/ap-hero.webp";
import apAmbilNomorImg from "../../assets/v2027/ap-ambil-nomor.webp";
import apTungguImg from "../../assets/v2027/ap-tunggu.webp";
import apDilayaniImg from "../../assets/v2027/ap-dilayani.webp";
import apTiketDigitalImg from "../../assets/v2027/ap-tiket-digital.webp";
import apAllInOneImg from "../../assets/v2027/ap-all-in-one.webp";
import monitorImg from "../../assets/v2027/monitor.png";

const STEPS = [
  {
    title: "Ambil Nomor Antrean",
    desc: "Pelanggan memindai QR melalui ponsel atau mengambil nomor melalui perangkat Android dengan opsi cetak tiket.",
    img: apAmbilNomorImg,
    alt: "Dua pilihan mengambil nomor antrean: pemindaian QR dan perangkat All-in-One",
    contain: true,
  },
  {
    title: "Tunggu dan Dipanggil",
    desc: "Monitor dan panggilan suara membantu pelanggan mengetahui giliran.",
    img: apTungguImg,
    alt: "Pelanggan menunggu dan melihat monitor panggilan antrean",
  },
  {
    title: "Dilayani di Konter",
    desc: "Petugas memanggil dan mengelola layanan melalui Pintar Counter.",
    img: apDilayaniImg,
    alt: "Petugas konter melayani pelanggan",
  },
];

const PACKAGE_ITEMS = [
  {
    symbol: "☁",
    title: "Managed Service",
    desc: "Hosting, pengelolaan aplikasi, dan dukungan teknis.",
  },
  {
    symbol: "▣",
    title: "Hardware — Exaque Hub",
    desc: "Mendukung pengoperasian mode hybrid dan berfungsi sebagai media display.",
  },
  {
    symbol: "▤",
    title: "Software",
    desc: "Pintar Mobile, Pintar Counter, Pintar Panel, Media Display, panggilan antrean dan tiga laporan standar.",
  },
  {
    symbol: "▯",
    title: "Perangkat opsional",
    desc: "Tablet atau ponsel Android dan printer Bluetooth. Dibeli terpisah sesuai kebutuhan.",
  },
];

const MONITOR_FEATURES = [
  {
    title: "Pintar Mobile",
    desc: "Pengambilan nomor dan informasi antrean di ponsel.",
  },
  {
    title: "Pintar Counter",
    desc: "Kelola panggilan layanan melalui browser.",
  },
  {
    title: "Pintar Panel",
    desc: "Pantau aktivitas antrean dan indikator pelayanan.",
  },
  {
    title: "Media Display & Panggilan Antrean",
    desc: "Tampilkan nomor, tujuan konter, dan panggilan suara.",
  },
];

const STANDARD_REPORTS = [
  {
    mini: "Bagaimana hasil pelayanan?",
    bars: [70, 48, 32, 90],
    title: "Ringkasan Antrean",
    desc: "Volume tiket dan status pelayanan, rata-rata waktu tunggu dan durasi pelayanan, serta rincian layanan.",
  },
  {
    mini: "Kapan kebutuhan layanan meningkat?",
    bars: [30, 62, 92, 70, 40],
    title: "Pola Layanan per Waktu",
    desc: "Jumlah tiket, waktu tunggu dan durasi pelayanan berdasarkan periode.",
  },
  {
    mini: "Bagaimana distribusi aktivitas staf?",
    bars: [75, 55, 85, 46],
    title: "Aktivitas Pelayanan Staf",
    desc: "Tiket yang dilayani, rata-rata serta total durasi pelayanan, dan jenis layanan per staf.",
  },
];

const SCHEME_ROWS = [
  {
    aspect: "Pengelolaan",
    managed: "Dikelola Exaque",
    buy: "Dikelola institusi, sesuai penawaran",
  },
  {
    aspect: "Pembayaran",
    managed: "Berlangganan sesuai kontrak",
    buy: "Pembelian sesuai penawaran",
  },
  {
    aspect: "Pengambilan nomor",
    managed: "Pintar Mobile dan opsi cetak",
    buy: "Sesuai konfigurasi",
  },
  {
    aspect: "Printer",
    managed: "Opsional, dibeli terpisah",
    buy: "Opsional, dibeli terpisah",
  },
];

const ANTREPINTAR_FAQS_V11 = [
  {
    q: "Apa saja yang didapat dari paket standar AntrePintar®?",
    a: "Hosting, pengelolaan aplikasi, dukungan teknis, Exaque Hub, Pintar Mobile, Pintar Counter, Pintar Panel, Media Display, panggilan antrean, dan tiga laporan standar. Tablet atau ponsel Android dan printer Bluetooth bersifat opsional.",
  },
  {
    q: "Apakah AntrePintar® bisa dibeli secara putus?",
    a: "Bisa. Skema default adalah Managed Service; opsi beli putus tersedia dengan cakupan sesuai penawaran.",
  },
  {
    q: "Apakah printer sudah termasuk paket?",
    a: "Tidak. Printer dapat diperoleh melalui Exaque atau melalui marketplace secara mandiri, dengan memperhatikan kompatibilitas.",
  },
  {
    q: "Apakah wajib mencetak tiket?",
    a: "Tidak. Pintar Mobile memungkinkan nomor antrean digital. Pencetakan tiket merupakan opsi sesuai kebutuhan cabang.",
  },
  {
    q: "Apa fungsi Exaque Hub?",
    a: "Exaque Hub mendukung mode hybrid dan berfungsi sebagai media display. Lingkup fungsi hybrid mengikuti rancangan penerapan.",
  },
];

export default function AntrePintar() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="AntrePintar® | Exaque"
        description="Sistem manajemen antrean hybrid yang terkelola, mulai dari satu cabang. Pilih perangkat dan cara pengambilan nomor sesuai kebutuhan Anda."
        url="https://exaque.com/produk/antrepintar"
        exactTitle={true}
      />

      {/* 1. Hero */}
      <section className="bg-soft-2027 overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
          <HeroReveal>
            <p className="text-[13px] font-semibold text-ink-secondary mb-5 flex items-center gap-2 flex-wrap">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span aria-hidden="true">/</span>
              <span>Produk</span>
              <span aria-hidden="true">/</span>
              <span className="text-ink">AntrePintar®</span>
            </p>
          </HeroReveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.07fr] items-center gap-10 lg:gap-[54px]">
            <HeroReveal className="min-w-0">
              <h1 className="text-[clamp(34px,3.6vw,52px)] font-extrabold leading-[1.13] tracking-[-0.045em] text-ink">
                <span className="block">AntrePintar®</span>
                <span className="block text-maroon mt-1">
                  Antrean tertata. Pelayanan lebih praktis.
                </span>
              </h1>
              <p className="mt-5 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary max-w-[530px]">
                Sistem manajemen antrean hybrid yang terkelola, mulai dari satu
                cabang. Pilih perangkat dan cara pengambilan nomor sesuai
                kebutuhan Anda.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openDemoModal("AntrePintar®")}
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
                  href="#paket"
                  className="inline-flex items-center justify-center min-h-[54px] px-6 py-3 rounded-[4px] bg-transparent hover:bg-[#f3e9ec] border border-[#c9bfc3] hover:border-[#b792a0] text-ink text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5 no-underline"
                >
                  Lihat cakupan paket
                </a>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.14} direction="right" className="min-w-0">
              <div className="overflow-hidden rounded-[8px] bg-white border border-line-2027 shadow-[0_14px_34px_rgba(33,31,35,0.08)] group">
                <img
                  src={apHeroImg}
                  alt="Pelanggan memilih layanan dari perangkat All-in-One di cabang AntrePintar"
                  fetchPriority="high"
                  className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 2. Cara kerja AntrePintar® */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Cara kerja AntrePintar®
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <StaggerItem
                key={step.title}
                as="article"
                className="group rounded-[8px] border border-line-2027 overflow-hidden bg-white hover:border-maroon/35 hover:shadow-[0_14px_32px_rgba(33,31,35,0.08)] transition-all duration-200 flex flex-col"
              >
                <div className="overflow-hidden bg-[#f7f3f1]">
                  <img
                    src={step.img}
                    alt={step.alt}
                    loading="lazy"
                    className={`w-full aspect-[3/2] block transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                      step.contain ? "object-contain" : "object-cover"
                    }`}
                  />
                </div>
                <div className="p-6 flex-1">
                  <h3 className="text-[20px] font-extrabold text-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                    {step.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Perangkat fleksibel */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[700px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Perangkat fleksibel. Investasi sesuai kebutuhan.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Pilih tiket digital, cetak tiket, atau kombinasi keduanya tanpa
              mewajibkan perangkat khusus.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem
              as="article"
              className="group rounded-[8px] border border-line-2027 overflow-hidden bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.07)] transition-all duration-200 flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={apTiketDigitalImg}
                  alt="Tiket antrean digital pada ponsel pelanggan"
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-[19px] font-extrabold text-ink mb-2">
                  Tiket Digital
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                  Ambil nomor dari ponsel melalui Pintar Mobile tanpa cetak
                  tiket.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.07)] transition-all duration-200 flex flex-col justify-center"
            >
              <span
                aria-hidden="true"
                className="w-11 h-11 rounded-[6px] bg-rose-2027 text-maroon font-bold text-[20px] grid place-items-center mb-4"
              >
                ▯
              </span>
              <h3 className="text-[19px] font-extrabold text-ink mb-2">
                Tablet atau Ponsel Android + Printer Bluetooth
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                Gunakan perangkat Android dan printer Bluetooth yang kompatibel,
                sesuai anggaran. Perangkat dapat dibeli secara terpisah.
              </p>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="group rounded-[8px] border border-line-2027 overflow-hidden bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.07)] transition-all duration-200 flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={apAllInOneImg}
                  alt="Perangkat All-in-One dengan casing hitam matte dan antarmuka AntrePintar"
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-[19px] font-extrabold text-ink mb-2">
                  Perangkat All-in-One
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                  Opsi perangkat Android ringkas dengan printer terintegrasi.
                  Kompatibilitas perlu dipastikan.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>

          <Reveal className="mt-7 p-5 rounded-[8px] bg-white border-l-4 border-maroon text-[14.5px] leading-[1.7] text-ink-secondary shadow-2xs">
            <strong className="text-ink">
              Bebas menentukan pilihan perangkat.
            </strong>{" "}
            Perangkat yang kompatibel dapat diperoleh melalui Exaque atau
            marketplace pilihan Anda.
          </Reveal>
        </div>
      </section>

      {/* 4. Paket standar Managed Service */}
      <section id="paket" className="py-16 lg:py-24 bg-white scroll-mt-24">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Paket standar Managed Service
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Satu paket untuk mendukung pengelolaan antrean cabang.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PACKAGE_ITEMS.map((item) => (
              <StaggerItem
                key={item.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_10px_26px_rgba(33,31,35,0.06)] transition-all duration-200"
              >
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-[6px] bg-rose-2027 text-maroon font-bold text-[18px] grid place-items-center mb-4"
                >
                  {item.symbol}
                </span>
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

      {/* 5. Terpantau dari ruang tunggu hingga konter */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Terpantau dari ruang tunggu hingga konter.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center">
            <Reveal direction="left">
              <div className="overflow-hidden rounded-[8px] border border-line-2027 bg-white shadow-sm group">
                <img
                  src={monitorImg}
                  alt="Contoh monitor panggilan antrean"
                  loading="lazy"
                  className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </Reveal>

            <StaggerGrid className="grid gap-4">
              {MONITOR_FEATURES.map((f) => (
                <StaggerItem
                  key={f.title}
                  className="p-5 rounded-[8px] bg-white border border-line-2027 hover:border-maroon/35 hover:shadow-[0_10px_24px_rgba(33,31,35,0.06)] transition-all duration-200"
                >
                  <h3 className="text-[18px] font-extrabold text-ink mb-1.5">
                    {f.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                    {f.desc}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 6. Tiga laporan standar */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[680px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Tiga laporan standar.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Informasi untuk membantu supervisor meninjau kondisi pelayanan.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STANDARD_REPORTS.map((rep) => (
              <StaggerItem
                key={rep.title}
                as="article"
                className="p-6 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.07)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="p-4 rounded-[6px] bg-soft-2027 border border-line-2027 mb-5">
                    <p className="text-[12px] font-semibold text-ink-secondary mb-3">
                      {rep.mini}
                    </p>
                    <div
                      aria-hidden="true"
                      className="h-16 flex items-end gap-2.5"
                    >
                      {rep.bars.map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}%` }}
                          className={`flex-1 rounded-t-[3px] ${
                            h >= 85 ? "bg-maroon" : "bg-maroon/30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-[19px] font-extrabold text-ink mb-2">
                    {rep.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                    {rep.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Pilih skema yang sesuai */}
      <section className="py-16 lg:py-24 bg-soft-2027 border-t border-line-2027">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="max-w-[700px] mb-10">
            <h2 className="text-[clamp(28px,3.35vw,44px)] font-extrabold tracking-[-0.04em] leading-[1.14] text-ink">
              Pilih skema yang sesuai.
            </h2>
            <p className="mt-4 text-[16px] lg:text-[17px] leading-[1.8] text-ink-secondary">
              Managed Service merupakan skema default AntrePintar®. Beli putus
              tetap tersedia.
            </p>
          </Reveal>

          <Reveal className="rounded-[8px] border border-line-2027 bg-white p-5 sm:p-6 shadow-[0_6px_22px_rgba(33,31,35,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b-2 border-line-2027 text-ink">
                    <th scope="col" className="py-3 pr-4 font-bold w-[24%]">
                      Aspek
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-4 font-bold text-maroon w-[38%]"
                    >
                      Managed Service (default)
                    </th>
                    <th scope="col" className="py-3 pl-4 font-bold w-[38%]">
                      Beli putus
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-2027 text-ink-secondary">
                  {SCHEME_ROWS.map((row) => (
                    <tr
                      key={row.aspect}
                      className="hover:bg-soft-2027/70 transition-colors"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-ink">
                        {row.aspect}
                      </td>
                      <td className="py-3.5 px-4 text-ink bg-rose-2027/40 font-medium">
                        {row.managed}
                      </td>
                      <td className="py-3.5 pl-4">{row.buy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Cross-link */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-14">
          <Reveal className="mb-8">
            <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold tracking-[-0.04em] leading-[1.15] text-ink">
              Butuh manajemen perjalanan pelanggan yang lebih kompleks?
            </h2>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[21px] font-extrabold text-ink mb-2">
                  Exaque Enterprise
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  Dirancang untuk jaringan cabang dan analisis kinerja yang
                  lebih mendalam.
                </p>
              </div>
              <Link
                to="/produk/exaque-enterprise"
                className="group mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                <span>Lihat Exaque Enterprise</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </StaggerItem>

            <StaggerItem
              as="article"
              className="p-7 rounded-[8px] border border-line-2027 bg-white hover:border-maroon/35 hover:shadow-[0_12px_28px_rgba(33,31,35,0.06)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[21px] font-extrabold text-ink mb-2">
                  Manajemen Antrean
                </h3>
                <p className="text-[15px] leading-[1.7] text-ink-secondary">
                  Pahami bagaimana solusi antrean mendukung proses layanan.
                </p>
              </div>
              <Link
                to="/solusi/manajemen-antrean"
                className="group mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-maroon hover:underline underline-offset-4"
              >
                <span>Jelajahi solusi</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 9. FAQ */}
      <FaqAccordion2027 id="faq" items={ANTREPINTAR_FAQS_V11} />

      {/* 10. CTA Minta Demo */}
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
            onClick={() => openDemoModal("AntrePintar®")}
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
