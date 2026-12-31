import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import FaqAccordion2027 from "../../../components/v2027/FaqAccordion2027";
import { useDemoModal } from "../../../components/v2027/DemoModalContext";
import {
  HeroReveal,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../../../components/v2027/Motion2027";
import heroMppImg from "../../../assets/v2027/v23-hero-mpp.png";
import journeyBeforeImg from "../../../assets/v2027/v19r-ee-sebelum-kunjungan.webp";
import journeyAtImg from "../../../assets/v2027/v19r-ee-pelayanan-konter.webp";
import journeyAfterImg from "../../../assets/v2027/v23-after-visit-4star.png";
import enterprise3BranchImg from "../../../assets/v2027/v23-mpp-enterprise-3branch.webp";
import icoMppJanjiTemu from "../../../assets/v2027/icons/mpp/manajemen-janji-temu.png";
import icoMppSumberDaya from "../../../assets/v2027/icons/mpp/perencanaan-sumber-daya-1.png";
import icoMppPesan from "../../../assets/v2027/icons/mpp/pesan-otomatis.png";
import icoMppPendaftaran from "../../../assets/v2027/icons/mpp/pendaftaran.png";
import icoMppGiliran from "../../../assets/v2027/icons/mpp/informasi-giliran.png";
import icoMppAntrean from "../../../assets/v2027/icons/mpp/manajemen-antrean.png";
import icoMppUmpanBalik from "../../../assets/v2027/icons/mpp/umpan-balik.png";
import icoMppBranchPerf from "../../../assets/v2027/icons/mpp/branch-performance.png";
import icoMppPerbandingan from "../../../assets/v2027/icons/mpp/perbandingan-cabang-1.png";
import icoMppPolaKunjungan from "../../../assets/v2027/icons/mpp/pola-kunjungan.png";
import icoMppPemanfaatan from "../../../assets/v2027/icons/mpp/asset-54.png";
import icoMppTren from "../../../assets/v2027/icons/mpp/tren-dan-tingkat-layanan.png";
import icoMppData from "../../../assets/v2027/icons/mpp/data-1.png";
import icoMppWawasan from "../../../assets/v2027/icons/mpp/pola.png";
import icoMppPrioritas from "../../../assets/v2027/icons/mpp/prioritas.png";
import icoMppEvaluasi from "../../../assets/v2027/icons/mpp/evaluasi-1.png";

const JOURNEY_PHASES = [
  {
    title: "Sebelum pelayanan",
    img: journeyBeforeImg,
    alt: "Pelanggan membuat janji temu di ponsel sebelum datang ke cabang.",
    desc: "Berikan pilihan dan kejelasan sebelum pelanggan datang.",
    bullets: [
      "Penjadwalan janji temu.",
      "Konfirmasi dan pengingat jadwal sesuai kanal yang tersedia.",
    ],
    dataText: "Preferensi waktu kunjungan, volume janji temu, dan kehadiran.",
  },
  {
    title: "Saat pelayanan",
    img: journeyAtImg,
    alt: "Petugas melayani pelanggan menggunakan aplikasi Exaque Counter.",
    desc: "Arahkan pelanggan ke layanan sesuai kebutuhannya.",
    bullets: [
      <>
        <em>Check-in</em>, manajemen antrean dan pemanggilan.
      </>,
      "Alur layanan dan perpindahan antar layanan sesuai konfigurasi.",
    ],
    dataText: "Waktu tunggu, waktu pelayanan, volume dan alur pelayanan.",
  },
  {
    title: "Setelah pelayanan",
    img: journeyAfterImg,
    alt: "Pelanggan memberikan penilaian empat dari lima bintang setelah pelayanan.",
    desc: "Pahami hasil pelayanan dan masukan pelanggan.",
    bullets: [
      "Penyelesaian dan pencatatan hasil pelayanan.",
      "Umpan balik pelanggan sesuai modul yang tersedia.",
    ],
    dataText: "Hasil pelayanan dan masukan pelanggan yang tersedia.",
  },
];

const MODULE_GROUPS = [
  {
    stage: "Sebelum pelayanan",
    modules: [
      {
        icon: icoMppJanjiTemu,
        title: "Manajemen janji temu",
        desc: "Pelanggan memilih cabang, jenis layanan dan jadwal yang tersedia sebelum datang. Cabang dapat mempersiapkan pelayanan lebih awal.",
      },
      {
        icon: icoMppSumberDaya,
        title: "Perencanaan sumber daya",
        desc: "Atur ketersediaan petugas dan kapasitas layanan berdasarkan jadwal serta kebutuhan kunjungan.",
      },
      {
        icon: icoMppPesan,
        title: "Pesan otomatis",
        desc: "Kirim konfirmasi, pengingat janji temu dan informasi pelayanan melalui kanal pesan yang diaktifkan.",
      },
    ],
  },
  {
    stage: "Saat pelayanan",
    modules: [
      {
        icon: icoMppPendaftaran,
        title: "Pendaftaran & tiket antrean",
        desc: "Pelanggan yang datang langsung atau memiliki janji temu dapat mendaftar dan mengambil nomor melalui ponsel atau perangkat pendaftaran mandiri.",
      },
      {
        icon: icoMppGiliran,
        title: "Informasi giliran & panggilan suara",
        desc: "Tampilkan nomor antrean dan konter tujuan pada layar informasi serta sampaikan panggilan melalui pengumuman suara otomatis.",
      },
      {
        icon: icoMppAntrean,
        title: "Manajemen antrean & pelayanan",
        desc: "Petugas mengatur urutan antrean, memanggil pelanggan, mengarahkan ke layanan yang diperlukan dan mencatat penyelesaian pelayanan.",
      },
    ],
  },
];

const BRANCH_BARS = [
  { name: "Cabang A", width: "41.667%", label: "5 mnt", attention: false },
  { name: "Cabang B", width: "91.667%", label: "11 mnt", attention: true },
  { name: "Cabang C", width: "50%", label: "6 mnt", attention: false },
  { name: "Cabang D", width: "66.667%", label: "8 mnt", attention: false },
];

const PERF_FEATURES = [
  {
    icon: icoMppPerbandingan,
    title: "Kinerja jaringan cabang",
    desc: "Bandingkan indikator pelayanan antarcabang dengan definisi yang konsisten.",
  },
  {
    icon: icoMppPolaKunjungan,
    title: "Pola kunjungan dan kebutuhan",
    desc: "Pahami kapan pelanggan datang dan jenis layanan yang dibutuhkan.",
  },
  {
    icon: icoMppPemanfaatan,
    title: "Pemanfaatan sumber daya",
    desc: "Tinjau distribusi aktivitas petugas dan penggunaan konter.",
  },
  {
    icon: icoMppTren,
    title: "Tren dan tingkat layanan",
    desc: "Evaluasi perubahan indikator dari waktu ke waktu terhadap target yang ditetapkan.",
  },
];

const BUSINESS_QUESTIONS = [
  {
    q: "Cabang mana yang membutuhkan perhatian?",
    a: "Identifikasi perbedaan waktu tunggu dan tingkat layanan untuk menentukan prioritas evaluasi.",
  },
  {
    q: "Kapan permintaan layanan berubah?",
    a: "Kenali pola kunjungan berdasarkan periode, jenis layanan dan tahapan perjalanan.",
  },
  {
    q: "Apakah kapasitas pelayanan sesuai kebutuhan?",
    a: "Tinjau hubungan antara volume kunjungan, aktivitas konter dan waktu pelayanan.",
  },
  {
    q: "Apakah perubahan operasional memberikan hasil?",
    a: "Bandingkan indikator pada periode yang sebanding sebelum dan sesudah penyesuaian.",
  },
];

const INSIGHT_LOOP = [
  {
    icon: icoMppData,
    title: "Data",
    desc: "Catat interaksi pada tahapan yang digunakan.",
  },
  {
    icon: icoMppWawasan,
    title: "Wawasan",
    desc: "Kenali pola serta indikator pelayanan.",
  },
  {
    icon: icoMppPrioritas,
    title: "Prioritas",
    desc: "Tentukan kebutuhan evaluasi.",
  },
  {
    icon: icoMppEvaluasi,
    title: "Evaluasi",
    desc: "Tinjau perubahan indikator.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Apa itu manajemen perjalanan pelanggan?",
    a: "Manajemen Perjalanan Pelanggan adalah pendekatan untuk mengelola dan mengukur interaksi pelanggan sebelum, saat, dan setelah pelayanan. Tujuannya adalah menciptakan pengalaman yang lebih konsisten dan membantu perusahaan memahami kinerja pelayanan.",
  },
  {
    q: "Apa perbedaan Manajemen Antrean dan Manajemen Perjalanan Pelanggan?",
    a: "Manajemen Antrean berfokus pada kedatangan pelanggan, waktu tunggu, pemanggilan, pelayanan di konter, dan laporan operasional. Manajemen Perjalanan Pelanggan memiliki cakupan lebih luas, termasuk janji temu, umpan balik pelanggan, dan pengukuran kinerja sepanjang perjalanan pelanggan.",
  },
  {
    q: "Apakah semua pelanggan harus membuat janji temu?",
    a: "Tidak. Perusahaan dapat melayani pelanggan yang membuat janji temu maupun pelanggan yang datang langsung dalam alur pelayanan yang disesuaikan dengan kebutuhan cabang.",
  },
  {
    q: "Apakah semua modul harus diaktifkan?",
    a: (
      <>
        Tidak. Perusahaan dapat memilih modul sesuai kebutuhan operasional,
        misalnya memulai dari manajemen antrean dan pengukuran kinerja, lalu
        menambahkan janji temu atau umpan balik pelanggan sesuai konfigurasi
        yang disepakati.{" "}
        <a
          href="#modul"
          className="text-maroon font-bold underline underline-offset-2 hover:text-wine"
        >
          Lihat daftar modul.
        </a>
      </>
    ),
  },
  {
    q: "Apakah solusi ini dapat digunakan untuk mengelola banyak cabang?",
    a: "Ya. Kantor pusat dapat meninjau data pelayanan dari berbagai cabang, membandingkan kinerja, dan menentukan cabang yang memerlukan perhatian berdasarkan indikator serta hak akses yang disepakati.",
  },
  {
    q: "Bagaimana cara mengukur keberhasilan pelayanan?",
    a: (
      <>
        Melalui <em>Branch Performance</em>, perusahaan dapat memantau indikator
        seperti jumlah kunjungan, rata-rata waktu tunggu, waktu pelayanan,
        pencapaian target layanan, serta pola aktivitas petugas. Indikator
        disesuaikan dengan tujuan dan data yang tersedia.{" "}
        <a
          href="#branch-performance"
          className="text-maroon font-bold underline underline-offset-2 hover:text-wine"
        >
          Pelajari <em>Branch Performance</em>.
        </a>
      </>
    ),
  },
  {
    q: "Bagaimana mengetahui pengalaman pelanggan setelah pelayanan?",
    a: "Perusahaan dapat mengumpulkan penilaian dan komentar melalui survei umpan balik setelah pelayanan. Hasilnya dapat ditinjau bersama data kunjungan dan waktu tunggu, sesuai konfigurasi, untuk mengidentifikasi peluang perbaikan pelayanan.",
  },
];

export default function SolusiManajemenPerjalanan() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="Manajemen Perjalanan Pelanggan | Exaque"
        description="Setiap interaksi berarti. Setiap perjalanan dapat diukur. Hubungkan pengalaman pelanggan sebelum, saat, dan setelah pelayanan serta pantau Branch Performance."
        url="https://exaque.com/solusi/manajemen-perjalanan-pelanggan"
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
              <span>Solusi</span>
              <span>/</span>
              <span className="text-ink font-semibold">
                Manajemen Perjalanan Pelanggan
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-3">
                  <em>Measured</em> · Manajemen Perjalanan Pelanggan
                </p>
                <h1 className="text-[34px] sm:text-[42px] lg:text-[46px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Setiap interaksi berarti.{" "}
                  <span className="text-maroon block mt-1">
                    Setiap perjalanan dapat diukur.
                  </span>
                </h1>
                <p className="text-[15.5px] md:text-[16.5px] text-ink-secondary leading-[1.68] mb-7">
                  Hubungkan pengalaman pelanggan sebelum, saat dan setelah
                  pelayanan. Pahami kinerja perjalanan pelanggan serta performa
                  jaringan cabang melalui data yang relevan.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDemoModal("Manajemen Perjalanan Pelanggan")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href="#branch-performance"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Lihat <em>Branch Performance</em>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)] aspect-[4/3]">
                  <img
                    src={heroMppImg}
                    alt="Tiga tahap perjalanan pelanggan: sebelum pelayanan, saat pelayanan, dan setelah pelayanan."
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. ROADMAP 3 TAHAPAN */}
      <section id="cara-kerja" className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Kelola perjalanan pelanggan secara menyeluruh.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Sistem antrean adalah bagian dari perjalanan pelanggan.
                Manajemen Perjalanan Pelanggan menghubungkan tahapan yang lebih
                luas agar pengalaman dan kinerja pelayanan dapat dipahami secara
                utuh.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNEY_PHASES.map((phase) => (
              <StaggerItem key={phase.title}>
                <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <div className="px-5 py-3.5 bg-soft-2027 border-b border-line-2027">
                    <h3 className="text-[17px] font-bold text-ink">
                      {phase.title}
                    </h3>
                  </div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-soft-2027 border-b border-line-2027">
                    <img
                      src={phase.img}
                      alt={phase.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[14.5px] text-ink-secondary leading-[1.62] mb-3.5">
                      {phase.desc}
                    </p>
                    <ul className="space-y-1.5 text-[14px] text-ink-secondary mb-5">
                      {phase.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-maroon mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                      <p className="text-[12px] font-bold uppercase tracking-[0.04em] text-maroon mb-1">
                        Data yang dapat dipahami
                      </p>
                      <p className="text-[13.5px] text-ink-secondary leading-[1.55]">
                        {phase.dataText}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Pilihan fungsi pada setiap tahapan dijelaskan dalam modul berikut.
          </p>
        </div>
      </section>

      {/* 3. MODUL MANAJEMEN PERJALANAN PELANGGAN */}
      <section
        id="modul"
        className="py-16 md:py-22 border-t border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[780px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Modul Manajemen Perjalanan Pelanggan
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Pilih fungsi yang sesuai dengan proses pelayanan perusahaan
                Anda. Modul dapat saling terhubung untuk mendukung perjalanan
                pelanggan, mulai dari perencanaan kunjungan hingga evaluasi
                hasil pelayanan.
              </p>
            </div>
          </Reveal>

          <div className="space-y-8">
            {MODULE_GROUPS.map((group) => (
              <div key={group.stage}>
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.06em] text-maroon mb-4">
                  {group.stage}
                </h3>
                <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {group.modules.map((mod) => (
                    <StaggerItem key={mod.title}>
                      <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                        <img
                          src={mod.icon}
                          alt=""
                          aria-hidden="true"
                          width={44}
                          height={44}
                          loading="lazy"
                          decoding="async"
                          className="w-11 h-11 rounded-xl object-contain mb-3.5 block"
                        />
                        <h4 className="text-[17px] font-bold text-ink mb-2">
                          {mod.title}
                        </h4>
                        <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                          {mod.desc}
                        </p>
                      </article>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            ))}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.06em] text-maroon mb-4">
                  Setelah pelayanan
                </h3>
                <Reveal>
                  <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                    <img
                      src={icoMppUmpanBalik}
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-xl object-contain mb-3.5 block"
                    />
                    <h4 className="text-[17px] font-bold text-ink mb-2">
                      Umpan balik pelanggan
                    </h4>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                      Kumpulkan penilaian atau komentar setelah pelayanan untuk
                      memahami pengalaman pelanggan dan melengkapi data
                      operasional.
                    </p>
                  </article>
                </Reveal>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.06em] text-maroon mb-4">
                  Sepanjang perjalanan pelanggan
                </h3>
                <Reveal delay={0.08}>
                  <article className="h-full p-6 rounded-xl border border-maroon/30 bg-rose-2027/35 hover:border-maroon/50 hover:shadow-md transition-all flex flex-col">
                    <img
                      src={icoMppBranchPerf}
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-xl object-contain mb-3.5 block"
                    />
                    <h4 className="text-[17px] font-bold text-ink mb-2">
                      <em>Branch Performance</em>
                    </h4>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-4">
                      Pantau volume kunjungan, waktu tunggu, waktu pelayanan,
                      tingkat layanan dan pola kinerja antarcabang melalui
                      dasbor dan laporan yang tersedia.
                    </p>
                    <a
                      href="#branch-performance"
                      className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-bold text-maroon hover:text-wine"
                    >
                      Lihat pengukuran kinerja cabang{" "}
                      <span aria-hidden="true">→</span>
                    </a>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>

          <p className="mt-8 text-[13px] text-ink-secondary">
            Modul di atas dikelompokkan berdasarkan fungsi pelayanan, bukan
            paket berlangganan yang terpisah. Cakupan fungsi, kanal komunikasi,
            dan indikator data disesuaikan dengan kebutuhan serta konfigurasi
            Exaque Enterprise yang disepakati.
          </p>
        </div>
      </section>

      {/* 4. BRANCH PERFORMANCE */}
      <section
        id="branch-performance"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Manajemen Perjalanan Pelanggan · <em>Branch Performance</em>
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dari data perjalanan pelanggan menjadi keputusan bisnis.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                <em>Branch Performance</em> membantu kantor pusat dan pengelola
                cabang memahami perbedaan kinerja, pola permintaan layanan,
                serta indikator yang perlu mendapat perhatian.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Board Simulasi */}
            <Reveal className="lg:col-span-7">
              <div className="p-6 md:p-7 rounded-xl border border-line-2027 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-1">
                  <h3 className="text-[18px] font-bold text-ink">
                    Ringkasan kinerja cabang
                  </h3>
                  <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-rose-2027 text-maroon">
                    Data ilustratif
                  </span>
                </div>
                <p className="text-[12.5px] text-ink-secondary mb-5">
                  Contoh indikator untuk satu periode · contoh target waktu
                  tunggu ≤ 8 menit
                </p>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                    <small className="block text-[12px] text-ink-secondary mb-1">
                      Volume kunjungan
                    </small>
                    <b className="text-[20px] md:text-[22px] font-extrabold text-ink">
                      1.200
                    </b>
                  </div>
                  <div className="p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                    <small className="block text-[12px] text-ink-secondary mb-1">
                      Rata-rata waktu tunggu
                    </small>
                    <b className="text-[20px] md:text-[22px] font-extrabold text-ink">
                      7,5 mnt
                    </b>
                  </div>
                  <div className="p-3.5 rounded-lg bg-soft-2027 border border-line-2027">
                    <small className="block text-[12px] text-ink-secondary mb-1">
                      Dalam target tunggu
                    </small>
                    <b className="text-[20px] md:text-[22px] font-extrabold text-maroon">
                      84%
                    </b>
                  </div>
                </div>

                <h4 className="text-[14px] font-bold text-ink mb-3">
                  Rata-rata waktu tunggu per cabang
                </h4>
                <div className="space-y-3 mb-5">
                  {BRANCH_BARS.map((row) => (
                    <div
                      key={row.name}
                      className="grid grid-cols-[84px_1fr_54px] items-center gap-3 text-[13.5px]"
                    >
                      <span className="font-medium text-ink">{row.name}</span>
                      <div className="h-3 rounded-full bg-soft-2027 overflow-hidden">
                        <div
                          style={{ width: row.width }}
                          className={`h-full rounded-full ${
                            row.attention ? "bg-maroon" : "bg-maroon/45"
                          }`}
                        />
                      </div>
                      <b
                        className={`text-right ${
                          row.attention ? "text-maroon" : "text-ink"
                        }`}
                      >
                        {row.label}
                      </b>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-lg bg-rose-2027/60 border border-maroon/15">
                  <strong className="block text-[13px] font-bold text-maroon mb-1">
                    Contoh interpretasi
                  </strong>
                  <p className="text-[13.5px] text-ink leading-[1.55]">
                    Cabang B perlu ditinjau lebih lanjut terhadap target waktu
                    tunggu yang disepakati.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Feature list */}
            <StaggerGrid className="lg:col-span-5 space-y-4">
              {PERF_FEATURES.map((f) => (
                <StaggerItem key={f.title}>
                  <div className="p-5 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 transition-colors flex items-start gap-4">
                    <img
                      src={f.icon}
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
                        {f.title}
                      </h3>
                      <p className="text-[14.5px] text-ink-secondary leading-[1.6]">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. PERTANYAAN BISNIS */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-8">
              Pertanyaan bisnis yang dapat dijawab melalui data.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUSINESS_QUESTIONS.map((item) => (
              <StaggerItem key={item.q}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                  <h3 className="text-[18.5px] font-bold text-ink mb-2">
                    {item.q}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    {item.a}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Indikator dan analisis mengikuti ketersediaan serta kualitas data.
            Hasil operasional juga dipengaruhi oleh keputusan institusi.
          </p>
        </div>
      </section>

      {/* 6. DARI WAWASAN MENUJU TINDAKAN */}
      <section className="py-16 md:py-22 border-t border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dari wawasan menuju tindakan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                <em>Measured</em> menyediakan informasi untuk memahami kinerja.
                Bila institusi membutuhkan dukungan dalam menelaah temuan dan
                mengawal tindak lanjut, <em>Business Support</em> dapat
                disepakati melalui <em>Managed Service</em>.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
            {INSIGHT_LOOP.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="h-full p-5 rounded-xl border border-line-2027 bg-soft-2027">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block text-[12px] font-extrabold text-maroon">
                      0{idx + 1}
                    </span>
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 rounded-lg object-contain"
                    />
                  </div>
                  <h3 className="text-[17px] font-bold text-ink mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Link
            to="/solusi/managed-services"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-maroon hover:text-wine"
          >
            Pelajari <em>Managed Service</em> <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* 7. EXAQUE ENTERPRISE */}
      <section
        id="exaque-enterprise"
        className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Exaque Enterprise
                </p>
                <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                  Dirancang untuk kebutuhan jaringan cabang yang lebih kompleks.
                </h2>
                <p className="text-[16px] text-ink-secondary leading-[1.68] mb-7">
                  Kelola alur perjalanan pelanggan dan analisis{" "}
                  <em>Branch Performance</em> dalam <em>platform</em> yang
                  tersedia melalui <em>Managed Service</em>.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/produk/exaque-enterprise"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Lihat Exaque Enterprise <span aria-hidden="true">→</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => openDemoModal("Manajemen Perjalanan Pelanggan")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_14px_34px_-22px_rgba(35,10,20,0.2)] aspect-[4/3]">
                  <img
                    src={enterprise3BranchImg}
                    alt="Ilustrasi tiga cabang layanan dengan skala berbeda yang terhubung ke satu tampilan analitik Branch Performance."
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FAQ */}
      <FaqAccordion2027
        id="faq"
        title="Pertanyaan yang sering diajukan"
        items={FAQ_ITEMS}
      />

      {/* 9. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Lihat perjalanan pelanggan secara menyeluruh.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali alur layanan dan data <em>Branch Performance</em> melalui
              demonstrasi Exaque Enterprise.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Manajemen Perjalanan Pelanggan")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
