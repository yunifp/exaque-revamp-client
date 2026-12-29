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

const TOC_LINKS = [
  { href: "#hasil", label: "Hasil" },
  { href: "#konteks", label: "Konteks" },
  { href: "#penerapan", label: "Solusi" },
  { href: "#keandalan", label: "Keandalan" },
  { href: "#pengelolaan", label: "Pengelolaan" },
  { href: "#pelajaran", label: "Pelajaran" },
];

const CASE_METRICS = [
  {
    value: "0",
    unit: "insiden",
    title: "Insiden bersumber dari aplikasi",
    desc: "Sejak April 2023 hingga periode laporan November 2026.",
    primary: true,
  },
  {
    value: "220",
    unit: "gerai",
    title: "Skala implementasi",
    desc: "Perluasan penerapan dilakukan dalam waktu kurang dari empat bulan.",
    primary: false,
  },
  {
    value: "1,6 juta+",
    unit: "",
    title: "Tiket layanan",
    desc: "Tiket yang tercatat sejak 2024 hingga periode laporan.",
    primary: false,
  },
];

const MOBILE_TICKET_FLOW = [
  {
    img: qrImg,
    alt: "Pelanggan memperoleh tiket antrean ponsel",
    title: "1. Ambil nomor antrean",
    desc: "Pelanggan mengakses tiket melalui ponsel, memilih layanan yang dibutuhkan, lalu memperoleh nomor antrean digital.",
  },
  {
    img: apTiketImg,
    alt: "Tampilan tiket digital di ponsel",
    title: "2. Pantau giliran",
    desc: "Nomor dan informasi antrean tersedia melalui perangkat pelanggan, sehingga menunggu lebih fleksibel.",
  },
  {
    img: apDilayaniImg,
    alt: "Pelayanan pelanggan di konter",
    title: "3. Dilayani di konter",
    desc: "Petugas memanggil dan melayani pelanggan melalui sistem yang terintegrasi. Aktivitas pelayanan tercatat secara terpusat.",
  },
];

const SECURITY_STEPS = [
  { title: "Pengujian penetrasi", desc: "Identifikasi temuan keamanan." },
  { title: "Remediasi", desc: "Perbaikan sistem dan pengamanan tambahan." },
  {
    title: "Pengujian ulang",
    desc: "Sistem berhasil melewati pengujian dan memperoleh sertifikat hasil pengujian.",
  },
];

const OPERATIONS_CARDS = [
  {
    title: "Penerapan lokasi baru",
    desc: "Mendukung implementasi dan perubahan konfigurasi saat gerai dibuka, ditutup, atau kebutuhan layanan berubah.",
  },
  {
    title: "Pemeliharaan aplikasi",
    desc: "Menjaga aplikasi dan integrasi yang diperlukan, termasuk tindak lanjut atas temuan keamanan.",
  },
  {
    title: "Penanganan gangguan",
    desc: (
      <>
        Menangani gangguan operasional. Gangguan yang tercatat berkaitan dengan
        jaringan atau infrastruktur operator, bukan berasal dari aplikasi{" "}
        <em>Mobile Ticket</em>.
      </>
    ),
  },
];

const KEY_LESSONS = [
  {
    title: "Mulai dari ponsel pelanggan",
    desc: "Kurangi ketergantungan pada kios fisik untuk pengambilan nomor.",
  },
  {
    title: "Data layanan terpusat",
    desc: "Pencatatan kunjungan dan pelayanan yang konsisten mendukung pengelolaan jaringan.",
  },
  {
    title: "Keandalan dan keamanan",
    desc: "Evaluasi arsitektur, pengujian keamanan, pemeliharaan, dan dukungan operasional secara menyeluruh.",
  },
];

export default function InformasiStudiKasus() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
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
                      <em>Mobile Ticket</em> Indosat
                    </p>
                  </div>
                </div>

                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Tiga tahun tanpa{" "}
                  <span className="text-maroon">insiden aplikasi.</span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Transformasi pengambilan nomor antrean di jaringan gerai
                  Indosat, dari kios fisik menjadi tiket ponsel berbasis{" "}
                  <em>web</em> yang terintegrasi dengan Orchestra.
                </p>
                <a
                  href="#hasil"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5"
                >
                  Lihat hasil penerapan <span aria-hidden="true">↓</span>
                </a>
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

      {/* STICKY SUB-NAV */}
      <nav
        aria-label="Navigasi studi kasus"
        className="sticky top-[76px] lg:top-[84px] z-30 bg-white/95 backdrop-blur border-b border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-ink-secondary">
            Jelajahi studi kasus
          </span>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13.5px] font-semibold">
            {TOC_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-ink-secondary hover:text-maroon transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* 2. HASIL PENERAPAN */}
      <section id="hasil" className="py-16 md:py-20 scroll-mt-32">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-2.5">
                Hasil penerapan hingga November 2026.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Skala implementasi dan keandalan aplikasi di jaringan layanan
                yang terus berkembang.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {CASE_METRICS.map((m) => (
              <StaggerItem key={m.title}>
                <div
                  className={`h-full p-7 rounded-xl border ${
                    m.primary
                      ? "border-maroon bg-rose-2027/50"
                      : "border-line-2027 bg-soft-2027"
                  }`}
                >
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

          <Reveal>
            <div className="p-5 md:p-6 rounded-xl bg-soft-2027 border border-line-2027 mb-4">
              <strong className="block text-[15.5px] font-bold text-ink mb-1.5">
                Seluruh gerai aktif dalam lingkup implementasi
              </strong>
              <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                Hingga November 2026, tiket ponsel menjadi satu-satunya kanal
                pengambilan nomor antrean pada jaringan gerai yang telah
                mengimplementasikannya, dengan dukungan terhadap ratusan konter
                pelayanan.
              </p>
            </div>
            <p className="text-[13px] text-ink-secondary">
              Sumber: materi pendukung studi kasus Exaque, November 2026, dan
              catatan angka studi kasus Exaque tanggal 19 November 2026. Nol
              insiden mengacu pada aplikasi <em>Mobile Ticket</em>; gangguan
              terkait jaringan atau infrastruktur operator tetap pernah terjadi.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. KESAKSIAN PELANGGAN */}
      <section id="kesaksian" className="py-16 md:py-20 border-t border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
              Perspektif pelanggan
            </p>
            <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] text-ink mb-7">
              Kesaksian pelanggan.
            </h2>
            <figure className="bg-[#faf0f3] border-l-4 border-maroon rounded-r-xl p-6 sm:p-9">
              <blockquote className="text-[18px] sm:text-[22px] leading-[1.7] italic text-[#4b5058]">
                “Mobile Ticket membuat seluruh gerai kami melayani dengan
                standar yang sama. Laporan berkala dari Exaque membantu kami
                melihat gerai mana yang perlu perhatian, sehingga keputusan
                diambil berdasarkan data.”
              </blockquote>
              <figcaption className="mt-5 font-bold text-[#4b5058] text-[15px] sm:text-[17px]">
                — Pimpinan Retail Planning &amp; Development, operator
                telekomunikasi nasional
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 4. KONTEKS & TANTANGAN */}
      <section
        id="konteks"
        className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027 scroll-mt-32"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Konteks dan tantangan
                </p>
                <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3.5">
                  Dari kios fisik ke ponsel pelanggan.
                </h2>
                <p className="text-[15.5px] text-ink-secondary leading-[1.7]">
                  Pada 2023, Indosat mulai mengubah proses pengambilan nomor
                  antrean dengan beralih dari kios fisik ke{" "}
                  <em>Mobile Ticket</em> berbasis <em>web</em>. Pelanggan tidak
                  lagi bergantung pada kios pengambilan nomor di gerai yang
                  menerapkan sistem tersebut.
                </p>
              </div>
              <div className="lg:col-span-6 p-6 md:p-7 rounded-xl bg-white border border-line-2027">
                <h3 className="text-[19px] font-bold text-ink mb-3">
                  Menjaga konsistensi di banyak lokasi
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.68] mb-3.5">
                  Transformasi ini perlu berjalan pada jaringan gerai nasional
                  dengan karakteristik operasional yang berbeda, termasuk lokasi
                  baru, penutupan gerai serta perubahan kebutuhan pelayanan.
                </p>
                <p className="text-[14.5px] text-ink-secondary leading-[1.68]">
                  Penerapan yang awalnya mencakup jaringan gerai milik operator
                  kemudian diperluas ke jaringan waralaba dan format gerai lain.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SOLUSI */}
      <section id="penerapan" className="py-16 md:py-22 scroll-mt-32">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[780px] mb-10">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Solusi
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Tiket ponsel yang terintegrasi dengan Orchestra.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Exaque mengimplementasikan <em>Mobile Ticket</em> berbasis{" "}
                <em>web</em>, terhubung dengan Orchestra sebagai sistem
                pengelolaan antrean utama. Pemanggilan di konter, pelayanan,
                serta data kunjungan dan aktivitas layanan tetap dikelola secara
                terpusat.
              </p>
            </div>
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
                    <h3 className="text-[17.5px] font-bold text-ink mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.62]">
                      {step.desc}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. KEANDALAN & KEAMANAN */}
      <section
        id="keandalan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-32"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[780px] mb-10">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Arsitektur dan keamanan
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dirancang untuk menjaga kelangsungan layanan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Keandalan tidak hanya bergantung pada antarmuka pelanggan.
                Arsitektur aplikasi dan pengelolaan keamanan menopang sistem
                yang digunakan di banyak gerai.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Arsitektur HA */}
            <Reveal>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col">
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Arsitektur <em>High Availability</em>
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-6">
                  <em>Mobile Ticket</em> menggunakan dua <em>server</em>{" "}
                  aplikasi. Jika salah satunya mengalami gangguan,{" "}
                  <em>server</em> lainnya tetap dapat melayani pelanggan.
                  Orchestra juga menggunakan arsitektur klaster{" "}
                  <em>High Availability</em>. Akses pelanggan melalui{" "}
                  <em>Web Application Firewall</em> (WAF) yang juga berfungsi
                  sebagai pembagi beban.
                </p>

                <div className="mt-auto p-5 rounded-xl bg-soft-2027 border border-line-2027 text-center space-y-2.5">
                  <div className="py-2 px-4 rounded-lg bg-white border border-line-2027 text-[13.5px] font-semibold text-ink">
                    Pelanggan mengakses tiket
                  </div>
                  <div aria-hidden="true" className="text-maroon font-bold">
                    ↓
                  </div>
                  <div className="py-2 px-4 rounded-lg bg-white border border-line-2027 text-[13.5px] font-semibold text-ink">
                    WAF (pembagi beban)
                  </div>
                  <div aria-hidden="true" className="text-maroon font-bold">
                    ↓
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-white border border-maroon/30">
                      <strong className="block text-[13px] text-ink">
                        <em>Server</em> aplikasi 1
                      </strong>
                      <small className="text-[11px] text-ink-secondary">
                        <em>Middleware</em> · <em>API Gateway</em>
                      </small>
                    </div>
                    <div className="p-3 rounded-lg bg-white border border-maroon/30">
                      <strong className="block text-[13px] text-ink">
                        <em>Server</em> aplikasi 2
                      </strong>
                      <small className="text-[11px] text-ink-secondary">
                        <em>Middleware</em> · <em>API Gateway</em>
                      </small>
                    </div>
                  </div>
                  <div aria-hidden="true" className="text-maroon font-bold">
                    ↓
                  </div>
                  <div className="py-2.5 px-4 rounded-lg bg-maroon text-white">
                    <strong className="block text-[14px]">Orchestra</strong>
                    <small className="text-[11.5px] text-white/85">
                      Klaster <em>High Availability</em>
                    </small>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Pengujian keamanan 2025 */}
            <Reveal delay={0.1}>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white flex flex-col">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-maroon mb-2">
                  2025
                </p>
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Pengujian keamanan dan tindak lanjut.
                </h3>
                <p className="text-[14.5px] text-ink-secondary leading-[1.65] mb-6">
                  Pengujian penetrasi pada 2025 menemukan sejumlah kerentanan.
                  Exaque memperbaiki sistem dan menerapkan <em>middleware</em>{" "}
                  sebagai lapisan integrasi serta pengamanan tambahan.
                </p>

                <ol className="space-y-3 mb-6">
                  {SECURITY_STEPS.map((st, idx) => (
                    <li
                      key={st.title}
                      className="p-4 rounded-lg bg-soft-2027 border border-line-2027 flex items-start gap-3.5"
                    >
                      <span className="w-7 h-7 rounded-full bg-maroon text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <strong className="block text-[14.5px] font-bold text-ink">
                          {st.title}
                        </strong>
                        <span className="text-[13.5px] text-ink-secondary">
                          {st.desc}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>

                <p className="mt-auto text-[12.5px] text-ink-secondary">
                  Hasil pengujian tersebut tidak berarti sistem bebas dari
                  seluruh risiko keamanan.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. PENGELOLAAN BERKELANJUTAN */}
      <section id="pengelolaan" className="py-16 md:py-22 scroll-mt-32">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Pengelolaan berkelanjutan
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Implementasi bukan akhir pekerjaan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Tim Exaque mendampingi sistem seiring perubahan jaringan gerai
                dan kebutuhan operasional.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-7">
            {OPERATIONS_CARDS.map((card) => (
              <StaggerItem key={card.title}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white">
                  <h3 className="text-[18px] font-bold text-ink mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    {card.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="p-5 md:p-6 rounded-xl bg-soft-2027 border border-line-2027">
            <strong className="block text-[15.5px] font-bold text-ink mb-1.5">
              Arah pengembangan dukungan
            </strong>
            <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
              Materi November 2026 menyebut rencana untuk berkembang dari
              penanganan insiden dan pemeliharaan menuju pengelolaan yang lebih
              proaktif melalui pemantauan, deteksi dini, dan analisis
              operasional. Ini merupakan rencana, bukan klaim bahwa seluruh
              kemampuan tersebut sudah berjalan.
            </p>
          </div>
        </div>
      </section>

      {/* 8. PELAJARAN */}
      <section
        id="pelajaran"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027 scroll-mt-32"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Pelajaran bagi perbankan dan pembiayaan
              </p>
              <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3.5">
                Digitalisasi tidak selalu berarti menambah perangkat fisik.
              </h2>
              <p className="text-[15.5px] text-ink-secondary leading-[1.68]">
                Bagi institusi dengan jaringan cabang yang luas, pengalaman ini
                menunjukkan pentingnya menyatukan pengalaman pelanggan,
                pencatatan layanan, arsitektur yang andal, keamanan, dan
                pengelolaan operasional.
              </p>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 space-y-4">
              {KEY_LESSONS.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="p-5 rounded-xl border border-line-2027 bg-white">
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

      {/* 9. PANDUAN TERKAIT */}
      <section className="py-14 md:py-16">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="p-7 md:p-9 rounded-xl border border-line-2027 bg-soft-2027 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-[680px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-maroon mb-2">
                  Panduan antrean ponsel
                </p>
                <h2 className="text-[24px] md:text-[30px] font-extrabold tracking-[-0.02em] text-ink mb-2">
                  4 cara memilih antrean ponsel yang andal.
                </h2>
                <p className="text-[15px] text-ink-secondary leading-[1.65]">
                  Panduan praktis bagi tim operasional, CX, dan IT untuk memilih
                  sistem antrean ponsel yang andal.
                </p>
              </div>
              <Link
                to="/panduan-keandalan-antrean-ponsel"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all shrink-0"
              >
                Baca panduan <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. KISAH PELANGGAN CMS (LIVE BACKEND API) */}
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

      {/* 11. CTA */}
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
