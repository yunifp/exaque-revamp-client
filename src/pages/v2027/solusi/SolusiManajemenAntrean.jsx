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
import queueHeroImg from "../../../assets/v2027/queue-hero-v9.webp";
import queueWorkflowImg from "../../../assets/v2027/queue-workflow.webp";
import flowAmbilNomorImg from "../../../assets/v2027/v19u-flow-ambil-nomor.webp";
import flowMenungguImg from "../../../assets/v2027/v19u-flow-menunggu.webp";
import flowDilayaniImg from "../../../assets/v2027/v19u-flow-dilayani.webp";
import reportRingkasanImg from "../../../assets/v2027/v19u-report-ringkasan.webp";
import reportPolaWaktuImg from "../../../assets/v2027/v19u-report-pola-waktu.webp";
import reportAktivitasStafImg from "../../../assets/v2027/v19u-report-aktivitas-staf.webp";
import iconAntrePintar from "../../../assets/v2027/v17b-index-5.png";
import iconEnterprise from "../../../assets/v2027/v17b-index-6.png";

const WORKFLOW_STEPS = [
  {
    eyebrow: "Pelanggan datang",
    title: "Ambil nomor dengan mudah.",
    desc: "Pelanggan memilih layanan dan mendapatkan nomor antrean sesuai cara yang tersedia.",
    bullets: [
      "Tiket virtual melalui ponsel, misalnya dengan memindai QR.",
      "Tiket kertas melalui perangkat cetak atau dibantu petugas.",
    ],
    alt: "Pelanggan memindai QR dan mengambil alternatif tiket kertas",
    img: flowAmbilNomorImg,
  },
  {
    eyebrow: "Menunggu",
    title: "Menunggu dengan kepastian.",
    desc: "Pelanggan memperoleh informasi yang diperlukan tanpa terus-menerus bertanya kepada petugas.",
    bullets: [
      "Media display menunjukkan nomor yang dipanggil dan konter tujuan.",
      "Panggilan suara membantu pelanggan mengenali giliran.",
    ],
    alt: "Ruang tunggu dengan media display dan pengeras suara",
    img: flowMenungguImg,
  },
  {
    eyebrow: "Dipanggil dan dilayani",
    title: "Giliran yang tepat. Layanan yang tertata.",
    desc: "Petugas memanggil pelanggan sesuai layanan dan pengaturan antrean.",
    bullets: [
      "Pemanggilan nomor ke konter yang sesuai.",
      "Penyelesaian pelayanan dan pencatatan durasi layanan.",
    ],
    alt: "Petugas konter melayani pelanggan sesuai giliran",
    img: flowDilayaniImg,
  },
  {
    eyebrow: "Laporan berkala",
    title: "Pahami kondisi antrean Anda.",
    desc: "Pengelola cabang dapat meninjau volume layanan, waktu tunggu dan aktivitas yang tercatat secara berkala.",
    bullets: [
      "Kenali pola kunjungan dan distribusi pekerjaan.",
      "Gunakan laporan sebagai masukan evaluasi operasional.",
    ],
    alt: "Supervisor melihat contoh laporan antrean berkala",
    posClass: "bottom-0 right-0",
  },
];

const FAQ_ITEMS = [
  {
    q: "Apakah pelanggan wajib mencetak tiket?",
    a: "Tidak. Pilihan tiket virtual dan tiket kertas disesuaikan dengan kebutuhan layanan.",
  },
  {
    q: (
      <>
        Apakah <em>media display</em> dan panggilan suara dapat digunakan
        bersamaan?
      </>
    ),
    a: "Ya, sesuai perangkat dan konfigurasi yang disepakati.",
  },
  {
    q: "Apakah sistem menjamin waktu tunggu tertentu?",
    a: "Tidak. Waktu tunggu dipengaruhi oleh jumlah pelanggan, kapasitas petugas dan proses pelayanan. Sistem membantu mengatur giliran dan menyediakan informasi untuk evaluasi.",
  },
  {
    q: "Apakah perangkat yang sudah ada dapat dipertahankan?",
    a: "Perangkat dapat dipertahankan apabila kondisinya baik dan sesuai dengan spesifikasi yang direkomendasikan Exaque.",
  },
  {
    q: "Apa perbedaan dengan Manajemen Perjalanan Pelanggan?",
    a: (
      <>
        Manajemen Antrean berfokus pada kedatangan, menunggu, pemanggilan,
        pelayanan dan laporan berkala. Manajemen Perjalanan Pelanggan mencakup
        tahapan yang lebih luas serta pengukuran <em>Branch Performance</em>.
      </>
    ),
  },
];

export default function SolusiManajemenAntrean() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="Manajemen Antrean | Exaque"
        description="Waktu tunggu lebih terkendali. Pelayanan lebih tertata. Bantu pelanggan memperoleh nomor antrean, informasi giliran, dan pantau aktivitas pelayanan melalui laporan berkala."
        url="https://exaque.com/solusi/manajemen-antrean"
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
              <span className="text-ink font-semibold">Manajemen Antrean</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-3">
                  <em>Connected</em> · Manajemen Antrean
                </p>
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Waktu tunggu lebih terkendali.{" "}
                  <span className="text-maroon block mt-1">
                    Pelayanan lebih tertata.
                  </span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Bantu pelanggan memperoleh nomor antrean, mendapatkan informasi
                  giliran dan menuju konter yang tepat. Pantau aktivitas
                  pelayanan melalui laporan antrean secara berkala.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDemoModal("Manajemen Antrean")}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Minta Demo <span aria-hidden="true">→</span>
                  </button>
                  <a
                    href="#cara-kerja"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-white text-ink border border-line-2027 hover:border-maroon hover:text-maroon transition-all"
                  >
                    Lihat cara kerja
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)] aspect-video">
                  <img
                    src={queueHeroImg}
                    alt="Ruang pelayanan tertata dengan media display, pelanggan menunggu dan konter"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. WAKTU TUNGGU */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Waktu tunggu bukan hanya soal durasi.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Pelanggan menilai pelayanan sejak masuk antrean. Mengelola waktu
                tunggu berarti memahami durasi yang tercatat sekaligus
                pengalaman selama menunggu.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Waktu tunggu aktual
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Waktu dari pelanggan masuk antrean hingga mulai dilayani. Data
                  ini membantu pengelola melihat kondisi antrean dan kebutuhan
                  kapasitas pelayanan.
                </p>
              </article>
            </StaggerItem>
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Waktu tunggu yang dirasakan
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Ketidakpastian membuat proses menunggu terasa lebih panjang.
                  Informasi giliran yang jelas, mudah dilihat dan didengar
                  membantu pelanggan menunggu lebih nyaman.
                </p>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. EMPAT RUANG LINGKUP */}
      <section
        id="cara-kerja"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-24"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Empat ruang lingkup Manajemen Antrean.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Dari kedatangan pelanggan, pengaturan giliran dan pelayanan di
                konter hingga evaluasi operasional berkala.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WORKFLOW_STEPS.map((step) => (
              <StaggerItem key={step.eyebrow}>
                <article className="h-full rounded-xl border border-line-2027 bg-white overflow-hidden flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <div className="relative aspect-video w-full overflow-hidden bg-[#faf6f7] border-b border-line-2027">
                    {step.img ? (
                      <img
                        src={step.img}
                        alt={step.alt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={queueWorkflowImg}
                        alt={step.alt}
                        loading="lazy"
                        decoding="async"
                        className={`absolute block w-[202%] h-[202%] max-w-none object-fill ${step.posClass}`}
                      />
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-1.5">
                      {step.eyebrow}
                    </p>
                    <h3 className="text-[19px] font-bold text-ink mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-3.5">
                      {step.desc}
                    </p>
                    <ul className="space-y-1.5 text-[14px] text-ink-secondary mt-auto">
                      {step.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-maroon mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Pilihan perangkat, media display, panggilan suara dan cakupan
            laporan mengikuti produk serta konfigurasi yang disepakati.
          </p>
        </div>
      </section>

      {/* 4. TIGA LAPORAN OPERASIONAL */}
      <section id="laporan" className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Tiga laporan operasional yang penting dipantau.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Informasi dasar untuk meninjau volume antrean, waktu tunggu,
                pelayanan dan aktivitas staf secara berkala.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: reportRingkasanImg,
                alt: "Ilustrasi laporan Ringkasan Antrean",
                title: "Ringkasan Antrean",
                desc: "Jumlah tiket, hasil pelayanan, rata-rata waktu tunggu dan durasi layanan.",
                question: "Berapa banyak pelanggan yang datang dan dilayani?",
              },
              {
                img: reportPolaWaktuImg,
                alt: "Ilustrasi laporan Pola Layanan per Waktu",
                title: "Pola Layanan per Waktu",
                desc: "Volume kedatangan dan waktu layanan menurut periode.",
                question: "Kapan permintaan layanan meningkat?",
              },
              {
                img: reportAktivitasStafImg,
                alt: "Ilustrasi laporan Aktivitas Pelayanan Staf",
                title: "Aktivitas Pelayanan Staf",
                desc: "Jumlah tiket yang dilayani dan durasi aktivitas pelayanan per staf.",
                question: "Bagaimana distribusi aktivitas pelayanan?",
              },
            ].map((rep) => (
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
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-[18px] font-bold text-ink mb-2">
                      {rep.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.62] mb-4">
                      {rep.desc}
                    </p>
                    <p className="mt-auto text-[13.5px] font-semibold text-maroon pt-3 border-t border-line-2027">
                      {rep.question}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Aktivitas yang tercatat bukan ukuran tunggal kualitas atau
            produktivitas staf. Cakupan indikator mengikuti konfigurasi produk.
          </p>
        </div>
      </section>

      {/* 5. PILIH SISTEM ANTREAN */}
      <section className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Pilih sistem antrean sesuai kebutuhan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Mulai dari alur sederhana hingga kebutuhan layanan yang lebih
                kompleks.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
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
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  AntrePintar®
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68] mb-5">
                  Sistem antrean praktis, tiket virtual atau cetak dengan
                  perangkat fleksibel, serta tiga laporan standar.
                </p>
                <Link
                  to="/produk/antrepintar"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Lihat AntrePintar® <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>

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
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Exaque Enterprise
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68] mb-5">
                  Untuk institusi yang memerlukan pengelolaan perjalanan
                  pelanggan dan analisis kinerja jaringan cabang yang lebih
                  luas.
                </p>
                <Link
                  to="/produk/exaque-enterprise"
                  className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Lihat Exaque Enterprise <span aria-hidden="true">→</span>
                </Link>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 6. FAQ */}
      <FaqAccordion2027
        id="faq"
        title="Pertanyaan yang sering diajukan"
        items={FAQ_ITEMS}
      />

      {/* 7. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Lihat langsung bagaimana antrean dikelola.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali cara pengambilan nomor, media display, pemanggilan,
              pengelolaan konter dan laporan dalam satu demonstrasi.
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
