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

import apHeroImg from "../../assets/v2027/v17b-antrepintar-1.webp";
import apAmbilNomorImg from "../../assets/v2027/v19u-flow-ambil-nomor.webp";
import apTungguImg from "../../assets/v2027/v19u-flow-menunggu.webp";
import apDilayaniImg from "../../assets/v2027/v19u-flow-dilayani.webp";
import apTiketDigitalImg from "../../assets/v2027/v19u-ap-tiket-digital.webp";
import apAndroidPrinterImg from "../../assets/v2027/v19u-ap-android-printer.webp";
import apAllInOneImg from "../../assets/v2027/ap-all-in-one.webp";
import apExaqueHubImg from "../../assets/v2027/v23-ap-exaque-hub.png";
import reportRingkasanImg from "../../assets/v2027/v19u-report-ringkasan.webp";
import reportPolaWaktuImg from "../../assets/v2027/v19u-report-pola-waktu.webp";
import reportAktivitasStafImg from "../../assets/v2027/v19u-report-aktivitas-staf.webp";
import iconEnterprise from "../../assets/v2027/v17b-index-6.png";
import iconMeasured from "../../assets/v2027/v17b-index-3.png";
import icoApServer from "../../assets/v2027/icons/antrepintar/server.png";
import icoApPeriode from "../../assets/v2027/icons/antrepintar/periode.png";
import icoApKapasitas from "../../assets/v2027/icons/antrepintar/kapasitas.png";
import icoApDipantau from "../../assets/v2027/icons/antrepintar/dipantau.png";
import icoApAmbilNomor from "../../assets/v2027/icons/antrepintar/ambil-nomor.png";
import icoApRuangTunggu from "../../assets/v2027/icons/antrepintar/ruang-tunggu.png";
import icoApPelayanan from "../../assets/v2027/icons/antrepintar/palayanan.png";
import icoApSupervisor from "../../assets/v2027/icons/antrepintar/supervisor.png";
import icoApEvaluasi from "../../assets/v2027/icons/antrepintar/evaluasi.png";

const HOW_IT_WORKS = [
  {
    img: apAmbilNomorImg,
    alt: "Dua pilihan mengambil nomor antrean: pemindaian QR dan perangkat All-in-One",
    title: "Ambil Nomor Antrean",
    desc: "Pelanggan memindai QR melalui ponsel atau mengambil nomor melalui perangkat Android dengan opsi cetak tiket.",
    contain: true,
  },
  {
    img: apTungguImg,
    alt: "Pelanggan menunggu dan melihat monitor panggilan antrean",
    title: "Tunggu dan Dipanggil",
    desc: "Monitor dan panggilan suara membantu pelanggan mengetahui giliran.",
  },
  {
    img: apDilayaniImg,
    alt: "Petugas konter melayani pelanggan",
    title: "Dilayani di Konter",
    desc: "Petugas memanggil dan mengelola layanan melalui Pintar Counter.",
  },
];

const DEVICES = [
  {
    img: apTiketDigitalImg,
    alt: "Tiket antrean digital pada ponsel pelanggan",
    title: "Tiket Digital",
    desc: "Ambil nomor dari ponsel melalui Pintar Mobile tanpa cetak tiket.",
  },
  {
    img: apAndroidPrinterImg,
    alt: "Tablet Android dan pencetak tiket Bluetooth sebagai dua perangkat terpisah",
    title: (
      <>
        Tablet atau Ponsel Android + <em>Printer</em> Bluetooth
        <a
          href="#catatan-perangkat"
          aria-label="Lihat catatan perangkat"
          className="text-maroon font-extrabold ml-0.5 hover:underline"
        >
          *
        </a>
      </>
    ),
    desc: (
      <>
        Gunakan perangkat Android dan <em>printer</em> Bluetooth dengan
        spesifikasi yang direkomendasikan Exaque, sesuai anggaran. Perangkat
        dapat dibeli secara terpisah.
      </>
    ),
  },
  {
    img: apAllInOneImg,
    alt: "Perangkat All-in-One dengan antarmuka AntrePintar",
    title: (
      <>
        Perangkat <em>All-in-One</em>
        <a
          href="#catatan-perangkat"
          aria-label="Lihat catatan perangkat"
          className="text-maroon font-extrabold ml-0.5 hover:underline"
        >
          *
        </a>
      </>
    ),
    desc: (
      <>
        Opsi perangkat Android ringkas dengan <em>printer</em> terintegrasi
        dengan spesifikasi yang direkomendasikan Exaque.
      </>
    ),
  },
];

const OPERATIONAL_REPORTS = [
  {
    img: reportRingkasanImg,
    alt: "Ilustrasi laporan Ringkasan Antrean",
    title: "Ringkasan Antrean",
    desc: "Volume tiket dan status pelayanan, rata-rata waktu tunggu dan waktu pelayanan, serta rincian layanan.",
  },
  {
    img: reportPolaWaktuImg,
    alt: "Ilustrasi laporan Pola Layanan per Waktu",
    title: "Pola Layanan per Waktu",
    desc: "Jumlah tiket, waktu tunggu dan waktu pelayanan berdasarkan periode.",
  },
  {
    img: reportAktivitasStafImg,
    alt: "Ilustrasi laporan Aktivitas Pelayanan Staf",
    title: "Aktivitas Pelayanan Staf",
    desc: "Tiket yang dilayani, rata-rata serta total waktu pelayanan, dan jenis layanan per staf.",
  },
];

const SCHEME_ROWS = [
  {
    aspek: "Pengelolaan",
    ms: "Dikelola Exaque",
    putus: "Dikelola institusi, sesuai penawaran",
  },
  {
    aspek: "Pembayaran",
    ms: "Berlangganan sesuai kontrak",
    putus: "Pembelian sesuai penawaran",
  },
  {
    aspek: "Pengambilan nomor",
    ms: "Pintar Mobile dan opsi cetak",
    putus: "Sesuai konfigurasi",
  },
  {
    aspek: <em>Printer</em>,
    ms: "Opsional, dibeli terpisah",
    putus: "Opsional, dibeli terpisah",
  },
];

const ANTREPINTAR_FAQS = [
  {
    q: "Apa itu AntrePintar?",
    a: "AntrePintar® adalah sistem manajemen antrean yang membantu Anda mengatur alur pelanggan, mulai dari pengambilan nomor antrean, pemanggilan, hingga pelayanan di konter. Sistem mendukung tiket virtual maupun tiket kertas serta menyediakan laporan operasional untuk meninjau aktivitas pelayanan.",
  },
  {
    q: "Berapa biayanya?",
    a: "Untuk informasi harga, silakan hubungi tim penjualan kami.",
  },
  {
    q: "Apakah AntrePintar bisa digunakan untuk banyak cabang?",
    a: "Bisa.",
  },
  {
    q: "Berapa jumlah konter maksimal untuk AntrePintar?",
    a: "Paket AntrePintar tersedia dalam 3 pilihan: Kecil (1–4 konter), Medium (5–7 konter), dan Besar (8–10 konter).",
  },
  {
    q: (
      <>
        Komponen perangkat keras apa saja yang didapatkan dalam paket
        AntrePintar® <em>Managed Service</em>?
      </>
    ),
    a: "Perangkat Exaque Hub akan dipinjamkan selama periode kontrak.",
  },
  {
    q: (
      <>
        Komponen perangkat keras apa saja yang diperlukan dalam paket
        AntrePintar® <em>stand-alone</em>?
      </>
    ),
    a: (
      <>
        Perangkat Exaque Hub wajib tersedia untuk skema <em>stand-alone</em>{" "}
        (beli putus). Perangkat tambahan yang umum digunakan meliputi kios,
        layar di ruang tunggu, dan pencetak tiket. Namun, perangkat tambahan
        tersebut tidak wajib jika Anda menggunakan sistem antrean virtual dengan
        tiket seluler.
      </>
    ),
  },
  {
    q: (
      <>
        Apakah opsi <em>stand-alone</em> (beli putus) bisa di-<em>upgrade</em>{" "}
        ke <em>Managed Service</em>?
      </>
    ),
    a: "Bisa.",
  },
  {
    q: (
      <>
        Apakah AntrePintar® dapat disesuaikan untuk keperluan <em>branding</em>?
      </>
    ),
    a: (
      <>
        AntrePintar® dapat disesuaikan agar selaras dengan pencitraan merek (
        <em>branding</em>) Anda. Antarmuka pengguna pada kios, tampilan media,
        maupun aplikasi seluler dapat diatur dengan menyertakan logo dan warna
        perusahaan, sehingga menghadirkan pengalaman yang konsisten dengan
        identitas merek bagi pelanggan.
      </>
    ),
  },
  {
    q: "Bagaimana AntrePintar berintegrasi dengan sistem yang sudah ada?",
    a: "Saat ini AntrePintar belum mendukung integrasi dengan sistem lain.",
  },
  {
    q: "Bagaimana cara menjadwalkan sesi demo?",
    a: "Hubungi tim penjualan kami untuk menjadwalkan demo.",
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

      {/* 1. HERO */}
      <section className="bg-soft-2027 border-b border-line-2027 py-14 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <HeroReveal>
            <nav className="text-[13px] text-ink-secondary mb-6 flex flex-wrap items-center gap-1.5">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span>/</span>
              <span>Produk</span>
              <span>/</span>
              <span className="text-ink font-semibold">
                AntrePintar<sup className="text-[0.65em]">®</sup>
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  AntrePintar<sup className="text-[0.55em] ml-0.5">®</sup>
                  <span className="text-maroon block mt-1.5">
                    Antrean tertata. Pelayanan lebih praktis.
                  </span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Sistem manajemen antrean <em>hybrid</em> yang terkelola, mulai
                  dari satu cabang. Pilih perangkat dan cara pengambilan nomor
                  sesuai kebutuhan Anda.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDemoModal("AntrePintar®")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href="#paket"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Lihat cakupan paket
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)]">
                  <img
                    src={apHeroImg}
                    alt="Pelanggan memilih layanan dari perangkat All-in-One di cabang AntrePintar"
                    className="w-full h-auto block object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. CARA KERJA */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-9">
              Cara kerja AntrePintar<sup className="text-[0.55em]">®</sup>
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((step) => (
              <StaggerItem key={step.title}>
                <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#f7f3f1] border-b border-line-2027">
                    <img
                      src={step.img}
                      alt={step.alt}
                      loading="lazy"
                      className={`w-full h-full ${
                        step.contain ? "object-contain" : "object-cover"
                      }`}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-[18.5px] font-bold text-ink mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                      {step.desc}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. PERANGKAT FLEKSIBEL */}
      <section
        id="perangkat-antrepintar"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Perangkat fleksibel. Investasi sesuai kebutuhan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Pilih tiket digital, cetak tiket, atau kombinasi keduanya tanpa
                mewajibkan perangkat khusus.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-7">
            {DEVICES.map((dev, idx) => (
              <StaggerItem key={idx}>
                <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <div className="aspect-[3/2] w-full overflow-hidden bg-soft-2027 border-b border-line-2027">
                    <img
                      src={dev.img}
                      alt={dev.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-[18.5px] font-bold text-ink mb-2">
                      {dev.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                      {dev.desc}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div
            id="catatan-perangkat"
            className="p-5 rounded-xl bg-white border-l-4 border-maroon text-[14.5px] text-ink-secondary leading-[1.65] scroll-mt-28"
          >
            <span aria-hidden="true" className="text-maroon font-extrabold mr-1">
              *
            </span>
            <strong className="text-ink">
              Bebas menentukan pilihan perangkat.
            </strong>{" "}
            Perangkat dengan spesifikasi yang direkomendasikan Exaque dapat
            diperoleh melalui Exaque atau <em>marketplace</em> pilihan Anda.
          </div>
        </div>
      </section>

      {/* 4. PAKET YANG DIREKOMENDASIKAN (MANAGED SERVICE + EXAQUE HUB + APLIKASI) */}
      <section id="paket" className="py-16 md:py-22 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[820px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Paket yang direkomendasikan{" "}
                <span className="text-maroon">
                  – AntrePintar<sup className="text-[0.55em]">®</sup>{" "}
                  <em>Managed Service</em>
                </span>
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Sistem antrean yang dikelola Exaque tanpa perlu menyediakan{" "}
                <em>server</em> sendiri. Pilih cakupan sesuai kebutuhan saat ini
                dan sesuaikan seiring perkembangan layanan Anda.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Card 1: Managed Service */}
            <Reveal>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-maroon mb-2">
                  <em>Managed Service</em>
                </p>
                <h3 className="text-[22px] font-extrabold text-ink leading-[1.2] mb-3">
                  Anda fokus pada pelayanan.
                  <br />
                  Exaque mengelola sistem.
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-6">
                  Pengelolaan aplikasi, <em>hosting</em>, dan dukungan teknis
                  menjadi bagian dari layanan yang Anda gunakan.
                </p>
                <ul className="space-y-4">
                  {[
                    {
                      icon: icoApServer,
                      t: (
                        <>
                          Tanpa <em>server</em> sendiri
                        </>
                      ),
                      d: (
                        <>
                          Tidak perlu menyediakan dan mengelola <em>server</em>{" "}
                          aplikasi di perusahaan Anda.
                        </>
                      ),
                    },
                    {
                      icon: icoApPeriode,
                      t: "Periode berlangganan fleksibel",
                      d: "Pilih periode berlangganan 3, 6, atau 12 bulan sesuai kebutuhan Anda.",
                    },
                    {
                      icon: icoApKapasitas,
                      t: "Kapasitas sesuai kebutuhan",
                      d: "Mulai dari skala yang Anda perlukan hari ini. Tingkatkan paket ketika kebutuhan pelayanan berkembang.",
                    },
                    {
                      icon: icoApDipantau,
                      t: "Sistem dipantau oleh Exaque",
                      d: "Pemantauan dilakukan secara berkelanjutan. Waktu respons dan penanganan gangguan mengikuti kesepakatan tingkat layanan (SLA) dalam perjanjian.",
                    },
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 rounded-lg bg-soft-2027 border border-line-2027 flex items-start gap-3.5"
                    >
                      <img
                        src={item.icon}
                        alt=""
                        aria-hidden="true"
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="w-10 h-10 rounded-lg object-contain shrink-0 mt-0.5"
                      />
                      <div>
                        <strong className="block text-[14.5px] font-bold text-ink mb-0.5">
                          {item.t}
                        </strong>
                        <span className="text-[13.5px] text-ink-secondary leading-[1.55]">
                          {item.d}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            {/* Card 2: Perangkat Exaque Hub + Diagram */}
            <Reveal delay={0.08}>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-maroon mb-2">
                  Perangkat Exaque Hub
                </p>
                <h3 className="text-[22px] font-extrabold text-ink leading-[1.2] mb-3">
                  Operasional cabang tetap berjalan saat internet terputus.
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-5">
                  Exaque Hub menghubungkan sistem pusat Exaque dengan perangkat
                  antrean melalui LAN cabang dan menampilkan informasi antrean
                  pada layar TV melalui koneksi HDMI langsung.
                </p>

                {/* Hub Architecture Diagram Image (PNG berlatar putih) */}
                <div className="rounded-xl overflow-hidden bg-white border border-line-2027 mb-5 p-2">
                  <img
                    src={apExaqueHubImg}
                    alt="Diagram koneksi Server Exaque di cloud melalui internet ke Exaque Hub, lalu ke layar TV melalui HDMI dan perangkat cabang melalui LAN"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block object-contain bg-white"
                  />
                </div>

                <ul className="space-y-3 text-[13.5px] text-ink-secondary">
                  <li>
                    <strong className="text-ink">
                      Operasional lokal hingga 24 jam:
                    </strong>{" "}
                    Fungsi yang didukung mode mandiri dapat berjalan ketika
                    koneksi internet terputus, selama perangkat dan jaringan
                    lokal berfungsi.
                  </li>
                  <li>
                    <strong className="text-ink">
                      Sinkronisasi setelah koneksi pulih:
                    </strong>{" "}
                    Data dan konfigurasi disinkronkan kembali setelah koneksi
                    pulih.
                  </li>
                  <li>
                    <strong className="text-ink">
                      Jaringan dapat dipisahkan:
                    </strong>{" "}
                    Perangkat Exaque dapat menggunakan LAN terpisah dari
                    jaringan internal perusahaan, dengan pemisahan konektivitas
                    melalui <em>firewall</em> sesuai rancangan.
                  </li>
                </ul>
              </article>
            </Reveal>
          </div>

          {/* Card 3: Aplikasi AntrePintar (Full width) */}
          <Reveal>
            <article className="p-7 rounded-xl border border-line-2027 bg-white mb-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-maroon mb-2">
                Aplikasi AntrePintar<sup className="text-[0.65em]">®</sup>
              </p>
              <h3 className="text-[22px] font-extrabold text-ink mb-2">
                Aplikasi untuk menjalankan antrean dari awal hingga akhir.
              </h3>
              <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-6">
                Aplikasi untuk pelanggan, petugas layanan, ruang tunggu dan
                pengelola cabang bekerja sebagai satu sistem.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                {[
                  {
                    icon: icoApAmbilNomor,
                    role: "Pelanggan",
                    title: "Ambil nomor antrean",
                    desc: "Tiket virtual dari ponsel atau tiket kertas menggunakan perangkat dengan spesifikasi yang direkomendasikan Exaque.",
                    app: "Pintar Mobile untuk tiket virtual",
                  },
                  {
                    icon: icoApRuangTunggu,
                    role: "Ruang tunggu",
                    title: "Ketahui giliran",
                    desc: "Layar TV menampilkan nomor dan konter tujuan, disertai panggilan suara.",
                    app: (
                      <>
                        <em>Media Display</em> &amp; Panggilan Antrean
                      </>
                    ),
                  },
                  {
                    icon: icoApPelayanan,
                    role: "Petugas konter",
                    title: "Panggil dan layani",
                    desc: (
                      <>
                        Petugas mengelola panggilan dan penyelesaian pelayanan
                        melalui <em>browser</em>.
                      </>
                    ),
                    app: "Pintar Counter",
                  },
                ].map((step) => (
                  <div
                    key={step.role}
                    className="p-5 rounded-xl bg-soft-2027 border border-line-2027 flex flex-col"
                  >
                    <img
                      src={step.icon}
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-xl object-contain mb-3"
                    />
                    <span className="text-[11.5px] font-bold uppercase tracking-wider text-maroon mb-1">
                      {step.role}
                    </span>
                    <strong className="text-[16px] font-bold text-ink mb-1.5">
                      {step.title}
                    </strong>
                    <p className="text-[13.5px] text-ink-secondary leading-[1.58] mb-3">
                      {step.desc}
                    </p>
                    <small className="mt-auto text-[12px] font-semibold text-ink">
                      {step.app}
                    </small>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-soft-2027 border border-line-2027 flex items-start gap-4">
                  <img
                    src={icoApSupervisor}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-contain shrink-0"
                  />
                  <div>
                    <span className="text-[11.5px] font-bold uppercase tracking-wider text-maroon block mb-1">
                      <em>Supervisor</em> cabang
                    </span>
                    <strong className="block text-[16px] font-bold text-ink mb-1">
                      Pantau aktivitas antrean
                    </strong>
                    <p className="text-[13.5px] text-ink-secondary leading-[1.58] mb-2">
                      Lihat kondisi antrean dan aktivitas pelayanan untuk
                      mengetahui hal yang perlu diperhatikan.
                    </p>
                    <small className="text-[12px] font-semibold text-ink">
                      Pintar Panel
                    </small>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-soft-2027 border border-line-2027 flex items-start gap-4">
                  <img
                    src={icoApEvaluasi}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-contain shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="text-[11.5px] font-bold uppercase tracking-wider text-maroon block mb-1">
                      Evaluasi berkala
                    </span>
                    <strong className="block text-[16px] font-bold text-ink mb-1">
                      Tinjau hasil pelayanan
                    </strong>
                    <p className="text-[13.5px] text-ink-secondary leading-[1.58]">
                      Tiga laporan standar (format xlsx) akan dikirimkan melalui
                      email secara berkala.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Optional printer bar */}
          <div className="p-5 md:p-6 rounded-xl bg-soft-2027 border border-line-2027 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <strong className="block text-[16px] font-bold text-ink mb-1">
                Ingin mencetak tiket antrean?
              </strong>
              <p className="text-[14px] text-ink-secondary">
                Tambahkan perangkat Android dan <em>printer</em> Bluetooth
                dengan spesifikasi yang direkomendasikan Exaque sesuai
                kebutuhan. Perangkat cetak dibeli terpisah; tiket virtual tidak
                memerlukan <em>printer</em>.
              </p>
            </div>
            <a
              href="#perangkat-antrepintar"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-[9px] text-[14px] font-semibold bg-white text-maroon border border-line-2027 hover:border-maroon transition-colors shrink-0"
            >
              Lihat pilihan perangkat
            </a>
          </div>
        </div>
      </section>

      {/* 5. TIGA LAPORAN OPERASIONAL */}
      <section
        id="laporan-antrepintar"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-2.5">
                Tiga laporan operasional.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Informasi untuk membantu <em>supervisor</em> meninjau kondisi
                pelayanan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OPERATIONAL_REPORTS.map((rep) => (
              <StaggerItem key={rep.title}>
                <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-soft-2027 border-b border-line-2027">
                    <img
                      src={rep.img}
                      alt={rep.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-[18.5px] font-bold text-ink mb-2">
                      {rep.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                      {rep.desc}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Visual ilustratif, bukan data aktual. Aktivitas pelayanan bukan
            ukuran tunggal produktivitas staf.
          </p>
        </div>
      </section>

      {/* 6. PILIH SKEMA */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-8">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-2.5">
                Pilih skema yang sesuai.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                <em>Managed Service</em> adalah skema yang direkomendasikan
                untuk AntrePintar<sup className="text-[0.6em]">®</sup>. Opsi
                beli putus tetap tersedia.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-line-2027 bg-white">
              <table className="w-full text-left border-collapse text-[14.5px]">
                <thead>
                  <tr className="bg-soft-2027 border-b border-line-2027 text-ink">
                    <th className="py-3.5 px-5 font-bold">Aspek</th>
                    <th className="py-3.5 px-5 font-bold bg-rose-2027/70 text-maroon border-x border-maroon/20">
                      <em>Managed Service</em>{" "}
                      <span className="font-semibold text-[12.5px]">
                        (direkomendasikan)
                      </span>
                    </th>
                    <th className="py-3.5 px-5 font-bold">
                      <em>Stand-alone</em> (beli putus)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-2027">
                  {SCHEME_ROWS.map((row, i) => (
                    <tr key={i}>
                      <td className="py-4 px-5 font-semibold text-ink">
                        {row.aspek}
                      </td>
                      <td className="py-4 px-5 font-semibold text-maroon bg-rose-2027/35 border-x border-maroon/15">
                        {row.ms}
                      </td>
                      <td className="py-4 px-5 text-ink-secondary">
                        {row.putus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CROSS LINKS */}
      <section className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="text-[26px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-8">
              Butuh manajemen perjalanan pelanggan yang lebih kompleks?
            </h2>
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <img
                  src={iconEnterprise}
                  alt=""
                  aria-hidden="true"
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 object-contain mb-4 block"
                />
                <h3 className="text-[20px] font-bold text-ink mb-2">
                  Exaque Enterprise
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.65] mb-5">
                  Dirancang untuk jaringan cabang dan analisis kinerja yang
                  lebih mendalam.
                </p>
                <Link
                  to="/produk/exaque-enterprise"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Lihat produk <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <img
                  src={iconMeasured}
                  alt=""
                  aria-hidden="true"
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 object-contain mb-4 block"
                />
                <h3 className="text-[20px] font-bold text-ink mb-2">
                  Manajemen Perjalanan Pelanggan
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.65] mb-5">
                  Kelola perjalanan pelanggan sebelum, saat, dan setelah
                  pelayanan serta pahami kinerja jaringan cabang.
                </p>
                <Link
                  to="/solusi/manajemen-perjalanan-pelanggan"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Lihat solusi <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 8. FAQ */}
      <FaqAccordion2027
        id="faq-antrepintar"
        title="Pertanyaan yang sering diajukan"
        items={ANTREPINTAR_FAQS}
      />

      {/* 9. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Lihat langsung bagaimana produk AntrePintar
              <sup className="text-[0.55em]">®</sup> bekerja.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali produk dan cara penerapannya di lingkungan pelayanan Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("AntrePintar®")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
