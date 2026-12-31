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

import enterpriseEcosystemImg from "../../assets/v2027/v23-hero-enterprise.png";
import journeyBeforeImg from "../../assets/v2027/v19r-ee-sebelum-kunjungan.webp";
import alurJanjiTemuImg from "../../assets/v2027/v19r-ee-alur-janji-temu.webp";
import qrImg from "../../assets/v2027/v19r-ee-tiket-ponsel.webp";
import pendaftaranMandiriImg from "../../assets/v2027/v19r-ee-pendaftaran-mandiri.webp";
import waitingImg from "../../assets/v2027/v19r-ee-papan-digital.webp";
import panggilanSuaraImg from "../../assets/v2027/v19r-ee-panggilan-suara.webp";
import counterImg from "../../assets/v2027/v19r-ee-pelayanan-konter.webp";
import journeyAfterImg from "../../assets/v2027/v23-after-visit-4star.png";
import dashboardImg from "../../assets/v2027/v19r-ee-dashboard.webp";
import iconAntrePintar from "../../assets/v2027/v17b-index-5.png";
import iconEnterprise from "../../assets/v2027/v17b-index-6.png";
import icoEeSebelum from "../../assets/v2027/icons/enterprise/sebelum-kunjungan.png";
import icoEeSaat from "../../assets/v2027/icons/enterprise/saat-kunjungan.png";
import icoEeSetelah from "../../assets/v2027/icons/enterprise/setelah-kunjungan.png";
import icoEeJanjiTemu from "../../assets/v2027/icons/enterprise/management-janji-temu.png";
import icoEeKonfirmasi from "../../assets/v2027/icons/enterprise/konfirmasi-dan-pengingat.png";
import icoEeSumberDaya from "../../assets/v2027/icons/enterprise/perencanaan-sumber-daya.png";
import icoEeSurvei from "../../assets/v2027/icons/enterprise/survey-umpan-balik.png";
import icoEeHubungkan from "../../assets/v2027/icons/enterprise/hubungkan-umpan-balik-dan-kunjungan.png";
import icoEePerbandingan from "../../assets/v2027/icons/enterprise/perbandingan-cabang.png";
import icoEePola from "../../assets/v2027/icons/enterprise/pola-kedatangan.png";
import icoEeAktivitas from "../../assets/v2027/icons/enterprise/aktivitas-petugas.png";
import icoEeDistribusi from "../../assets/v2027/icons/enterprise/distribusi-waktu-tunggu.png";
import icoEePengalaman from "../../assets/v2027/icons/enterprise/pengalaman-pelanggan.png";
import icoEeLaporan from "../../assets/v2027/icons/enterprise/laporan-manajemen.png";
import icoEeKeamanan from "../../assets/v2027/icons/enterprise/keamanan-sistem.png";
import icoEeDukungan from "../../assets/v2027/icons/enterprise/dukungan-perangkat-lunak.png";

const JOURNEY_STAGES = [
  {
    icon: icoEeSebelum,
    stage: "Sebelum kunjungan",
    title: "Rencanakan kedatangan.",
    desc: "Atur janji temu dan kapasitas layanan agar kedatangan lebih terencana.",
    href: "#sebelum-kunjungan",
  },
  {
    icon: icoEeSaat,
    stage: "Saat kunjungan",
    title: "Kelola alur pelayanan.",
    desc: "Hubungkan pendaftaran, antrean, informasi giliran, dan petugas dalam satu sistem.",
    href: "#di-cabang",
  },
  {
    icon: icoEeSetelah,
    stage: "Setelah kunjungan",
    title: "Pahami pengalaman pelanggan.",
    desc: "Kumpulkan umpan balik dan gunakan data kunjungan untuk meninjau kualitas layanan.",
    href: "#setelah-kunjungan",
  },
];

const BEFORE_VISIT_CAPS = [
  {
    icon: icoEeJanjiTemu,
    title: "Manajemen janji temu",
    desc: "Pelanggan dapat memilih cabang, jenis layanan, tanggal dan waktu yang tersedia melalui halaman pemesanan. Tim cabang dapat melihat jadwal serta melakukan penyesuaian janji temu.",
  },
  {
    icon: icoEeKonfirmasi,
    title: "Konfirmasi dan pengingat otomatis",
    desc: "Informasikan jadwal kepada pelanggan sebelum kunjungan, termasuk konfirmasi, pengingat, atau perubahan jadwal melalui kanal pesan yang diaktifkan.",
  },
  {
    icon: icoEeSumberDaya,
    title: "Perencanaan sumber daya",
    desc: (
      <>
        Rencanakan kapasitas berdasarkan ketersediaan petugas, jenis layanan,
        dan <em>slot</em> waktu. Penjadwalan lanjutan untuk ruangan, peralatan,
        atau staf tertentu dievaluasi sesuai kebutuhan.
      </>
    ),
  },
];

const METRIC_TAGS = [
  "Pelanggan menunggu",
  "Pelanggan dilayani",
  "Waktu tunggu",
  "Waktu transaksi",
  "Nomor tidak hadir",
  "Pencapaian target layanan",
];

const ANALYSIS_CARDS = [
  {
    icon: icoEePerbandingan,
    title: "Perbandingan cabang",
    desc: "Bandingkan volume kunjungan, tingkat layanan dan waktu tunggu untuk menemukan perbedaan kinerja.",
  },
  {
    icon: icoEePola,
    title: "Pola kedatangan & janji temu",
    desc: "Kenali jam sibuk, tren periode, pelanggan berjadwal dan yang datang langsung.",
  },
  {
    icon: icoEeAktivitas,
    title: "Aktivitas petugas & konter",
    desc: "Tinjau distribusi beban layanan serta waktu transaksi sebagai masukan pengaturan kapasitas.",
  },
  {
    icon: icoEeDistribusi,
    title: "Distribusi waktu tunggu",
    desc: "Jangan hanya melihat rata-rata. Tinjau variasi waktu tunggu pelanggan dan pencapaian target pelayanan.",
  },
  {
    icon: icoEePengalaman,
    title: "Pengalaman pelanggan",
    desc: "Analisis hasil survei bersama data kunjungan untuk meninjau kualitas pelayanan.",
  },
  {
    icon: icoEeLaporan,
    title: "Laporan manajemen",
    desc: "Tinjau laporan periodik dan kebutuhan pelaporan khusus. Ekspor data, penjadwalan laporan dan koneksi ke alat analisis internal mengikuti kapabilitas yang disepakati.",
  },
];

const ENTERPRISE_FAQS = [
  {
    q: "Apa perbedaan Exaque Enterprise dan AntrePintar®?",
    a: "AntrePintar® fokus pada manajemen antrean dan laporan operasional dasar. Exaque Enterprise menangani perjalanan pelanggan lebih luas, termasuk janji temu, umpan balik serta pengukuran kinerja cabang secara lebih mendalam.",
  },
  {
    q: "Apakah Exaque Enterprise dapat digunakan pada banyak cabang?",
    a: "Ya. Exaque Enterprise dirancang untuk pengelolaan jaringan cabang. Cakupan, kapasitas dan struktur akses disesuaikan dengan kebutuhan perusahaan.",
  },
  {
    q: "Apakah pelanggan harus membuat janji temu?",
    a: "Tidak. Sistem dapat dikonfigurasi untuk mengelola pelanggan yang datang langsung maupun memiliki janji temu.",
  },
  {
    q: "Apakah bisa diintegrasikan dengan sistem yang sudah ada?",
    a: "Kebutuhan integrasi akan dievaluasi berdasarkan sistem yang digunakan, kapabilitas versi aplikasi, keamanan data dan ruang lingkup yang disepakati.",
  },
  {
    q: "Apakah Exaque Enterprise bisa dibeli secara putus?",
    a: (
      <>
        Tidak. Exaque Enterprise tersedia melalui <em>Managed Service</em>.
      </>
    ),
  },
  {
    q: "Berapa biayanya?",
    a: "Untuk informasi harga, silakan hubungi tim penjualan kami.",
  },
  {
    q: "Bagaimana menjadwalkan demo?",
    a: "Gunakan tombol Minta Demo untuk menghubungi tim penjualan Exaque dan menjadwalkan sesi demo.",
  },
];

export default function ExaqueEnterprise() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Exaque Enterprise | Exaque"
        description="Satu sistem antrean untuk jaringan cabang Anda. Kelola janji temu, kedatangan langsung, antrean, pelayanan, hingga umpan balik pelanggan dari satu platform terpusat."
        url="https://exaque.com/produk/exaque-enterprise"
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
              <span className="text-ink font-semibold">Exaque Enterprise</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Exaque Enterprise
                  <span className="text-maroon block mt-1.5">
                    Satu sistem antrean untuk jaringan cabang Anda.
                  </span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Kelola janji temu, kedatangan langsung, antrean, pelayanan,
                  hingga umpan balik pelanggan. Pantau dan evaluasi kinerja
                  seluruh cabang dari satu <em>platform</em> terpusat.
                </p>
                <div className="flex flex-wrap gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => openDemoModal("Exaque Enterprise")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href="#kemampuan"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Lihat kapabilitas
                  </a>
                </div>
                <p className="text-[13.5px] text-ink-secondary">
                  Tersedia melalui <em>Managed Service</em> Exaque.
                </p>
              </div>

              <div className="lg:col-span-6">
                <img
                  src={enterpriseEcosystemImg}
                  alt="Ekosistem cabang: kedatangan, antrean, pelayanan, umpan balik dan pemantauan kinerja"
                  className="w-full h-auto block object-contain"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* STICKY SUB-MENU SECTION (V23) */}
      <nav
        aria-label="Jelajahi kapabilitas"
        className="sticky top-[76px] lg:top-[84px] z-30 bg-white/95 backdrop-blur border-b border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 py-3 flex flex-wrap items-center gap-4 sm:gap-7 text-[13.5px] font-semibold">
          {[
            { href: "#kemampuan", label: "Perjalanan pelanggan" },
            { href: "#sebelum-kunjungan", label: "Janji temu" },
            { href: "#di-cabang", label: "Antrean & pelayanan" },
            { href: "#setelah-kunjungan", label: "Umpan balik" },
            { href: "#branch-performance", label: <em>Branch Performance</em> },
            { href: "#keandalan", label: "Keamanan & dukungan" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink-secondary hover:text-maroon transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. OVERVIEW PERJALANAN */}
      <section id="kemampuan" className="py-16 md:py-22 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Lebih dari sekadar memanggil nomor antrean.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Ketika layanan melibatkan berbagai cabang, jenis pelayanan, dan
                banyak petugas, Anda memerlukan cara untuk mengelola keseluruhan
                proses secara konsisten.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {JOURNEY_STAGES.map((item) => (
              <StaggerItem key={item.stage}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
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
                  <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                    {item.stage}
                  </p>
                  <h3 className="text-[19px] font-bold text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-5">
                    {item.desc}
                  </p>
                  <a
                    href={item.href}
                    className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-maroon hover:text-wine"
                  >
                    Lihat kapabilitas <span aria-hidden="true">→</span>
                  </a>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal>
            <div className="p-5 md:p-6 rounded-xl bg-soft-2027 border border-line-2027 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <strong className="block text-[16px] font-extrabold text-ink">
                  <em>Branch Performance</em>
                </strong>
                <span className="text-[14.5px] text-ink-secondary">
                  Ukur kinerja layanan dan jaringan cabang.
                </span>
              </div>
              <a
                href="#branch-performance"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-maroon hover:text-wine shrink-0"
              >
                Lihat bagaimana <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SEBELUM KUNJUNGAN */}
      <section
        id="sebelum-kunjungan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Sebelum kunjungan
              </p>
              <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Siapkan pelayanan sebelum pelanggan tiba.
              </h2>
              <p className="text-[15.5px] text-ink-secondary leading-[1.68] mb-7">
                Berikan pelanggan pilihan untuk merencanakan kedatangan,
                sekaligus membantu cabang mengantisipasi permintaan layanan.
              </p>

              <div className="space-y-5">
                {BEFORE_VISIT_CAPS.map((cap) => (
                  <article
                    key={cap.title}
                    className="p-5 rounded-xl bg-white border border-line-2027 flex items-start gap-4"
                  >
                    <img
                      src={cap.icon}
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-xl object-contain shrink-0 mt-0.5"
                    />
                    <div>
                      <h3 className="text-[17px] font-bold text-ink mb-1.5">
                        {cap.title}
                      </h3>
                      <p className="text-[14.5px] text-ink-secondary leading-[1.62]">
                        {cap.desc}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-4">
              <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-sm">
                <img
                  src={journeyBeforeImg}
                  alt="Pelanggan merencanakan kunjungan melalui ponsel sebelum datang ke cabang"
                  loading="lazy"
                  className="w-full h-auto block object-cover"
                />
              </div>
              <div className="p-4 rounded-xl bg-white border border-line-2027">
                <img
                  src={alurJanjiTemuImg}
                  alt="Contoh alur janji temu: Pilih layanan & jadwal, Terima konfirmasi, Check-in saat tiba"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block object-contain"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SAAT KUNJUNGAN */}
      <section id="di-cabang" className="py-16 md:py-22 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[780px] mb-10">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Saat kunjungan
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Atur antrean. Beri pelanggan kepastian.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Pelanggan yang datang langsung maupun memiliki janji temu dapat
                diarahkan menuju layanan yang tepat. Petugas mendapatkan alur
                kerja yang terstruktur, sementara pelanggan mengetahui giliran
                mereka.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Tiket antrean ponsel */}
            <StaggerItem>
              <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <div className="aspect-[4/3] w-full overflow-hidden bg-soft-2027">
                  <img
                    src={qrImg}
                    alt="Pelanggan datang langsung tanpa janji temu dan memindai kode QR untuk mengambil nomor antrean"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-[19px] font-bold text-ink mb-2">
                    Tiket antrean ponsel
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-3">
                    Ambil nomor melalui QR atau tautan <em>web</em> yang
                    tersedia. Pantau status antrean melalui ponsel tanpa harus
                    terus berada di ruang tunggu.
                  </p>
                  <p className="mt-auto text-[13px] text-ink-secondary">
                    Informasi giliran, estimasi waktu tunggu dan notifikasi
                    mengikuti konfigurasi layanan.
                  </p>
                </div>
              </article>
            </StaggerItem>

            {/* Pendaftaran mandiri */}
            <StaggerItem>
              <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <div className="aspect-[4/3] w-full overflow-hidden bg-soft-2027 border-b border-line-2027">
                  <img
                    src={pendaftaranMandiriImg}
                    alt="Pelanggan mengambil nomor melalui perangkat antrean atau melakukan check-in janji temu secara mandiri"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-[19px] font-bold text-ink mb-2">
                    Pendaftaran mandiri
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    Gunakan perangkat pendaftaran untuk mengambil tiket, memilih
                    jenis layanan atau melakukan <em>check-in</em> janji temu.
                    Perangkat dengan atau tanpa pencetak dapat disesuaikan
                    dengan lokasi.
                  </p>
                </div>
              </article>
            </StaggerItem>

            {/* Papan informasi digital */}
            <StaggerItem>
              <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <div className="aspect-[4/3] w-full overflow-hidden bg-soft-2027">
                  <img
                    src={waitingImg}
                    alt="Layar informasi digital menampilkan nomor antrean yang dipanggil dan konter pelayanan"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-[19px] font-bold text-ink mb-2">
                    Papan informasi digital (<em>media display</em>)
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    Tampilkan nomor antrean, konter tujuan, informasi layanan
                    dan konten multimedia pada layar di ruang tunggu atau area
                    pelayanan.
                  </p>
                </div>
              </article>
            </StaggerItem>

            {/* Pengumuman suara otomatis */}
            <StaggerItem>
              <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                <div className="aspect-[4/3] w-full overflow-hidden bg-soft-2027 border-b border-line-2027">
                  <img
                    src={panggilanSuaraImg}
                    alt="Pemanggilan nomor antrean melalui suara otomatis di ruang layanan"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-[19px] font-bold text-ink mb-2">
                    Pengumuman suara otomatis
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    Sampaikan panggilan nomor dan konter secara jelas. Padukan
                    informasi suara dan visual untuk membantu pelanggan
                    mengetahui giliran dan arah layanan.
                  </p>
                </div>
              </article>
            </StaggerItem>
          </StaggerGrid>

          {/* Counter card */}
          <Reveal>
            <div className="rounded-xl border border-line-2027 bg-soft-2027 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 h-full">
                <img
                  src={counterImg}
                  alt="Petugas konter melayani pelanggan menggunakan aplikasi pelayanan"
                  loading="lazy"
                  className="w-full h-full min-h-[240px] object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 md:p-8">
                <h3 className="text-[21px] font-bold text-ink mb-2.5">
                  Pengelolaan pelayanan di konter
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68] mb-3">
                  Petugas memanggil pelanggan, mengelola urutan pelayanan dan
                  mencatat penyelesaian kunjungan. <em>Supervisor</em> dapat
                  meninjau kondisi antrean dan menyesuaikan pengaturan layanan
                  sesuai kewenangannya.
                </p>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Informasi perkembangan antrean juga dapat disampaikan kepada
                  pelanggan melalui pesan otomatis sesuai pengaturan kanal.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SETELAH KUNJUNGAN */}
      <section
        id="setelah-kunjungan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-sm">
                <img
                  src={journeyAfterImg}
                  alt="Pelanggan menggunakan ponsel setelah menyelesaikan pelayanan di cabang"
                  loading="lazy"
                  className="w-full h-auto block object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Setelah kunjungan
              </p>
              <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Ketahui bagaimana pelanggan merasakan layanan Anda.
              </h2>
              <p className="text-[15.5px] text-ink-secondary leading-[1.68] mb-7">
                Waktu pelayanan yang cepat tidak selalu mencerminkan kepuasan
                pelanggan. Umpan balik memberikan sudut pandang pelanggan untuk
                melengkapi data operasional.
              </p>

              <div className="space-y-5">
                <article className="p-5 rounded-xl bg-white border border-line-2027 flex items-start gap-4">
                  <img
                    src={icoEeSurvei}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-contain shrink-0 mt-0.5"
                  />
                  <div>
                    <h3 className="text-[17px] font-bold text-ink mb-1.5">
                      Survei umpan balik pelanggan
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.62]">
                      Undangan survei akan dikirimkan melalui email/WhatsApp/SMS
                      setelah pelayanan.
                    </p>
                  </div>
                </article>
                <article className="p-5 rounded-xl bg-white border border-line-2027 flex items-start gap-4">
                  <img
                    src={icoEeHubungkan}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-contain shrink-0 mt-0.5"
                  />
                  <div>
                    <h3 className="text-[17px] font-bold text-ink mb-1.5">
                      Hubungkan umpan balik dengan kunjungan
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.62]">
                      Tinjau hasil berdasarkan cabang, layanan, dan periode.
                      Bila data tersedia dan dikonfigurasi, hubungkan penilaian
                      pelanggan dengan data antrean untuk menentukan area
                      perbaikan.
                    </p>
                  </div>
                </article>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. BRANCH PERFORMANCE */}
      <section id="branch-performance" className="py-16 md:py-22 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[780px] mb-10">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                <em>Measured</em> · <em>Branch Performance</em>
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Ketahui apa yang terjadi di seluruh cabang Anda.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Exaque Enterprise memberikan perspektif manajemen: kondisi
                antrean saat ini, pola kunjungan sepanjang waktu, dan perbedaan
                kinerja antarcabang.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <Reveal className="lg:col-span-7">
              <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-sm">
                <img
                  src={dashboardImg}
                  alt="Dasbor kinerja cabang dengan metrik jumlah kunjungan, waktu tunggu, tingkat layanan dan perbandingan antarcabang"
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <h3 className="text-[21px] font-bold text-ink mb-2.5">
                Dasbor pemantauan operasional
              </h3>
              <p className="text-[15px] text-ink-secondary leading-[1.68] mb-5">
                Lihat kondisi layanan yang sedang berlangsung untuk menentukan
                cabang atau layanan yang memerlukan perhatian.
              </p>
              <div className="flex flex-wrap gap-2">
                {METRIC_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-2 rounded-lg text-[13.5px] font-semibold bg-soft-2027 border border-line-2027 text-ink hover:bg-maroon hover:text-white hover:border-maroon transition-colors duration-200 cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ANALYSIS_CARDS.map((card) => (
              <StaggerItem key={card.title}>
                <article className="group h-full p-5 rounded-xl border border-line-2027 bg-soft-2027 hover:bg-maroon hover:border-maroon transition-colors duration-200">
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-xl object-contain mb-3.5 block"
                  />
                  <h3 className="text-[17px] font-bold text-ink group-hover:text-white mb-1.5 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary group-hover:text-white/90 leading-[1.62] transition-colors">
                    {card.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Aktivitas petugas bukan ukuran tunggal produktivitas atau kualitas
            pelayanan. Indikator, definisi dan akses data mengikuti konfigurasi
            sistem.
          </p>
        </div>
      </section>

      {/* 7. KEAMANAN & MANAGED SERVICE */}
      <section
        id="keandalan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[780px] mb-10">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                <em>Managed</em> · Keamanan &amp; kesinambungan sistem
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dirancang untuk dikelola dalam skala organisasi.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Kebutuhan perusahaan bukan hanya kelengkapan aplikasi. Keamanan,
                kesinambungan pelayanan dan tanggung jawab pengelolaan juga
                harus dipertimbangkan sejak awal.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col">
                <img
                  src={icoEeKeamanan}
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-xl object-contain mb-4 block"
                />
                <h3 className="text-[20px] font-bold text-ink mb-2">
                  Keamanan sistem
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-4">
                  Sesuaikan penerapan sistem dengan kebutuhan keamanan,
                  pengendalian akses dan kebijakan TI institusi Anda.
                </p>
                <ul className="space-y-2.5 text-[14px] text-ink-secondary">
                  {[
                    "Hak akses berdasarkan peran dan tanggung jawab pengguna.",
                    "Perlindungan data serta komunikasi sesuai rancangan keamanan yang disepakati.",
                    "Arsitektur terpusat yang mempertimbangkan kebutuhan skala dan keandalan cabang.",
                    "Penilaian kebutuhan autentikasi dan persyaratan keamanan institusi sebelum implementasi.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-maroon font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col">
                <img
                  src={icoEeDukungan}
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 rounded-xl object-contain mb-4 block"
                />
                <h3 className="text-[20px] font-bold text-ink mb-2">
                  Dukungan perangkat lunak &amp; <em>Managed Service</em>
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-4">
                  Exaque Enterprise tersedia melalui <em>Managed Service</em>.
                  Exaque membantu menjaga kelangsungan sistem sesuai cakupan
                  kontrak.
                </p>
                <ul className="space-y-2.5 text-[14px] text-ink-secondary mb-5">
                  {[
                    "Hosting dan pengelolaan aplikasi sesuai rancangan solusi.",
                    "Pemantauan sistem dan tindak lanjut gangguan.",
                    "Dukungan teknis, pemeliharaan dan pembaruan yang disepakati.",
                    "Waktu respons serta penanganan berdasarkan kesepakatan tingkat layanan (SLA).",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-maroon font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/solusi/managed-services"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Pelajari <em>Managed Service</em>{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>
          </StaggerGrid>

          <Reveal>
            <div className="p-6 md:p-7 rounded-xl bg-white border border-line-2027 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-[740px]">
                <h3 className="text-[18.5px] font-bold text-ink mb-2">
                  Sesuaikan cakupan dengan kebutuhan perusahaan.
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                  Penjadwalan sumber daya lanjutan, pertemuan virtual,
                  sinkronisasi kalender, SMS, laporan khusus, integrasi sistem
                  atau alat analisis, serta persyaratan keamanan khusus akan
                  dievaluasi bersama Exaque berdasarkan kebutuhan, versi
                  aplikasi dan konfigurasi yang tersedia.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openDemoModal("Exaque Enterprise")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-maroon border border-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
              >
                Minta Demo <span aria-hidden="true">→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. PILIHAN PRODUK */}
      <section id="pilihan-produk" className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Apakah Exaque Enterprise tepat untuk Anda?
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Pilih berdasarkan kompleksitas proses pelayanan, bukan sekadar
                jumlah konter.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col">
                <img
                  src={iconAntrePintar}
                  alt=""
                  aria-hidden="true"
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-12 object-contain mb-4 block"
                />
                <h3 className="text-[21px] font-bold text-ink mb-2">
                  AntrePintar<sup className="text-[0.6em] ml-0.5">®</sup>
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-5">
                  Untuk kebutuhan manajemen antrean yang praktis, dengan pilihan
                  perangkat fleksibel dan tiga laporan operasional.
                </p>
                <ul className="space-y-2 text-[14px] text-ink-secondary mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Pengambilan nomor, pemanggilan dan pelayanan.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Pemantauan dan laporan dasar.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-maroon font-bold">✓</span>
                    <span>
                      <em>Managed Service</em> atau <em>stand-alone</em> (beli
                      putus).
                    </span>
                  </li>
                </ul>
                <Link
                  to="/produk/antrepintar"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Lihat AntrePintar<sup className="text-[0.6em]">®</sup>{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full p-7 rounded-xl border-2 border-maroon bg-soft-2027 flex flex-col">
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
                <h3 className="text-[21px] font-bold text-ink mb-2">
                  Exaque Enterprise
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-5">
                  Untuk organisasi yang memerlukan pengelolaan perjalanan
                  pelanggan secara menyeluruh dan evaluasi kinerja jaringan
                  cabang.
                </p>
                <ul className="space-y-2 text-[14px] text-ink-secondary mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Janji temu, antrean, pelayanan dan umpan balik.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-maroon font-bold">✓</span>
                    <span>Pengelolaan serta analisis lintas cabang.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-maroon font-bold">✓</span>
                    <span>
                      <em>Managed Service</em> dengan cakupan sesuai kebutuhan.
                    </span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => openDemoModal("Exaque Enterprise")}
                  className="mt-auto self-start inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all cursor-pointer"
                >
                  Minta Demo <span aria-hidden="true">→</span>
                </button>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 9. FAQ */}
      <FaqAccordion2027
        id="faq-enterprise"
        title="Pertanyaan yang sering diajukan"
        items={ENTERPRISE_FAQS}
      />

      {/* 10. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Lihat bagaimana Exaque Enterprise bekerja.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali alur pelayanan dan cara memantau kinerja cabang melalui
              demonstrasi produk.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Exaque Enterprise")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
