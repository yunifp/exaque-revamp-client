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
import managedHeroImg from "../../../assets/v2027/managed-hero-v11.png";
import managedSupportImg from "../../../assets/v2027/managed-support-v9.webp";
import indosatLogo from "../../../assets/v2027/indosat.png";
import iconAntrePintar from "../../../assets/v2027/v17b-index-5.png";
import iconEnterprise from "../../../assets/v2027/v17b-index-6.png";

const CHALLENGES = [
  {
    title: "Temuan belum tertangani",
    desc: "Penyimpangan waktu tunggu dan aktivitas layanan tidak selalu ditinjau secara konsisten.",
  },
  {
    title: "Prioritas tim pusat",
    desc: "Menelaah data banyak lokasi dan berkoordinasi dengan PIC membutuhkan waktu dan sumber daya.",
  },
  {
    title: "Kesinambungan teknologi",
    desc: "Platform, perangkat, pemeliharaan dan dukungan teknis perlu dikelola secara terencana.",
  },
];

const SCOPES = [
  {
    title: "Platform & Technical Support",
    desc: "Menjaga fondasi teknologi yang mendukung layanan cabang.",
    bullets: [
      "Hosting sesuai arsitektur.",
      "Pengelolaan aplikasi dan pemeliharaan.",
      "Dukungan teknis dan eskalasi sesuai SLA.",
    ],
  },
  {
    title: "Business Support",
    desc: "Membantu kantor pusat memahami temuan dan mengawal tindak lanjut.",
    bullets: [
      "Penelaahan indikator pelayanan.",
      "Koordinasi dengan PIC terkait.",
      "Rekomendasi dan peninjauan tindak lanjut.",
    ],
  },
  {
    title: "Pelaporan & Review",
    desc: "Memberikan konteks atas data operasional untuk bahan evaluasi.",
    bullets: [
      "Ringkasan kinerja dan tren cabang.",
      "Prioritas temuan serta status tindak lanjut.",
      "Peninjauan berkala sesuai kesepakatan.",
    ],
  },
];

const BUSINESS_SUPPORT_STEPS = [
  {
    num: "01",
    title: "Pantau",
    desc: "Kenali penyimpangan terhadap indikator yang disepakati.",
  },
  {
    num: "02",
    title: "Telusuri",
    desc: "Tinjau temuan dan konfirmasi konteks bersama PIC.",
  },
  {
    num: "03",
    title: "Tindak Lanjut",
    desc: "Sepakati rekomendasi dan penanggung jawab tindakan.",
  },
  {
    num: "04",
    title: "Tinjau",
    desc: "Periksa perkembangan pada periode berikutnya.",
  },
];

const TRANSITION_STEPS = [
  {
    num: "01",
    title: "Assessment",
    desc: "Tinjau sistem, perangkat, skala cabang dan kebutuhan layanan.",
  },
  {
    num: "02",
    title: "Rancangan",
    desc: "Sepakati cakupan, arsitektur, SLA, peran dan estimasi biaya.",
  },
  {
    num: "03",
    title: "Pilot",
    desc: "Validasi kesiapan teknis dan operasional bila diperlukan.",
  },
  {
    num: "04",
    title: "Penerapan & review",
    desc: "Perluas sesuai evaluasi, kesiapan lokasi dan anggaran.",
  },
];

const COST_ROWS = [
  {
    komponen: "Layanan berulang",
    cakupan:
      "Pengelolaan platform, technical support, Business Support dan review sesuai cakupan.",
    dasar:
      "Jumlah cabang aktif, periode, ruang lingkup dan frekuensi layanan.",
  },
  {
    komponen: "Infrastruktur & perangkat",
    cakupan:
      "Hosting, perangkat, konektivitas, lisensi atau penggantian perangkat sesuai rancangan.",
    dasar:
      "Dirinci berdasarkan arsitektur dan kebutuhan; tidak semuanya otomatis termasuk.",
  },
  {
    komponen: "Implementasi",
    cakupan: "Konfigurasi, pelatihan, pilot dan penerapan bertahap.",
    dasar: "Ruang lingkup pekerjaan yang disepakati.",
  },
];

const SECURITY_CARDS = [
  {
    title: "Konektivitas independen",
    desc: "Arsitektur jaringan terpisah dapat dibahas sesuai kebutuhan, termasuk penerapan SecureBranch bila relevan.",
  },
  {
    title: "Perangkat dan akses",
    desc: "Pembatasan akses, konfigurasi perangkat dan hak pengguna sesuai arsitektur yang disepakati.",
  },
  {
    title: "Data dan hosting",
    desc: "Lokasi hosting, kepemilikan data, hak akses dan retensi ditetapkan bersama institusi.",
  },
  {
    title: "Kesinambungan layanan",
    desc: "Backup, eskalasi gangguan serta dokumen evaluasi teknis sesuai cakupan layanan.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Apakah Managed Service sama dengan membeli sistem antrean?",
    a: "Tidak. Managed Service merupakan layanan pengelolaan sistem dengan komitmen yang disepakati, bukan sekadar pembelian perangkat.",
  },
  {
    q: "Apakah sistem lama harus diganti?",
    a: "Tidak otomatis. Kondisi sistem, lisensi serta perangkat ditinjau terlebih dahulu berdasarkan spesifikasi yang direkomendasikan Exaque.",
  },
  {
    q: "Apakah pemantauan dilakukan setiap hari?",
    a: "Jam layanan, frekuensi pemantauan, indikator dan waktu respons ditentukan dalam perjanjian layanan.",
  },
  {
    q: "Apakah performa cabang dijamin?",
    a: "Exaque berkomitmen pada SLA layanan yang disepakati. Performa cabang dipengaruhi staf, kebijakan, permintaan layanan dan pelaksanaan tindakan.",
  },
  {
    q: "Apakah perangkat dan lisensi termasuk?",
    a: "Komponen yang termasuk atau di luar layanan dirinci sesuai produk, arsitektur dan proposal.",
  },
  {
    q: "Bagaimana biaya ditentukan?",
    a: "Penawaran mempertimbangkan cabang aktif, periode, cakupan layanan, infrastruktur dan pekerjaan implementasi.",
  },
];

export default function SolusiManagedServices() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="Managed Service | Exaque"
        description="Sistem terkelola. Temuan operasional ditindaklanjuti. Exaque mengelola platform dan mendukung kelancaran sistem layanan jaringan cabang melalui Managed Service."
        url="https://exaque.com/solusi/managed-services"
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
              <span className="text-ink font-semibold">Managed Service</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-3">
                  <em>Managed</em> · Exaque <em>Managed Service</em>
                </p>
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
                  Sistem terkelola.{" "}
                  <span className="text-maroon block mt-1">
                    Temuan operasional ditindaklanjuti.
                  </span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Exaque mengelola platform dan mendukung kelancaran sistem
                  layanan jaringan cabang. Melalui Business Support yang
                  disepakati, kami membantu kantor pusat menelaah temuan
                  operasional dan mengoordinasikan tindak lanjut bersama PIC
                  Anda.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openDemoModal("Managed Service")}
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
                    src={managedHeroImg}
                    alt="Pengelola cabang fokus pada pelayanan pelanggan dalam suasana operasional tertata"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. TANTANGAN */}
      <section className="py-16 md:py-22">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Data tersedia. Siapa yang mengawal tindak lanjutnya?
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Mengelola jaringan cabang bukan hanya tentang menjaga aplikasi
                tetap berjalan. Kantor pusat juga perlu memahami penyimpangan
                layanan dan memastikan tindak lanjutnya mendapat perhatian.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHALLENGES.map((item) => (
              <StaggerItem key={item.title}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                  <h3 className="text-[18.5px] font-bold text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    {item.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. CAKUPAN LAYANAN */}
      <section
        id="cakupan-layanan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Teknologi terjaga. Operasional mendapat perhatian.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Cakupan layanan ditentukan berdasarkan sistem, kebutuhan cabang,
                dan kebijakan institusi.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCOPES.map((s) => (
              <StaggerItem key={s.title}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white flex flex-col hover:border-maroon/40 hover:shadow-md transition-all">
                  <h3 className="text-[19px] font-bold text-ink mb-2">
                    {s.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.62] mb-4">
                    {s.desc}
                  </p>
                  <ul className="space-y-2 text-[14px] text-ink-secondary mt-auto">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-maroon mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="mt-6 text-[13px] text-ink-secondary">
            Business Support dan review operasional mengikuti cakupan yang
            disepakati; bukan otomatis termasuk dalam seluruh paket Managed
            Service.
          </p>
        </div>
      </section>

      {/* 4. BUSINESS SUPPORT DALAM PRAKTIK */}
      <section id="cara-kerja" className="py-16 md:py-22 scroll-mt-24">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                <em>Business Support</em> dalam praktik
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Dari temuan di cabang ke tindak lanjut yang jelas.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Exaque membantu menelaah temuan dan bekerja bersama PIC yang
                ditunjuk. Frekuensi, indikator dan alur eskalasi ditetapkan
                dalam kesepakatan layanan.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {BUSINESS_SUPPORT_STEPS.map((step) => (
              <StaggerItem key={step.num}>
                <article className="h-full p-5 rounded-xl border border-line-2027 bg-soft-2027">
                  <span className="inline-block text-[13px] font-extrabold text-maroon mb-2">
                    {step.num}
                  </span>
                  <h3 className="text-[17.5px] font-bold text-ink mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">
                    {step.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 rounded-xl overflow-hidden border border-line-2027 bg-soft-2027 aspect-[16/10]">
                <img
                  src={managedSupportImg}
                  alt="Kolaborasi tim dukungan dengan PIC cabang"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <h3 className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.02em] text-ink mb-3">
                  Contoh: waktu tunggu meningkat pada salah satu cabang.
                </h3>
                <p className="text-[15.5px] text-ink-secondary leading-[1.68] mb-4">
                  Temuan ini ditinjau bersama PIC untuk menentukan hal yang
                  perlu diperiksa dan tindakan yang sesuai. Perkembangannya
                  kemudian menjadi bahan review berikutnya.
                </p>
                <p className="text-[13px] text-ink-secondary">
                  Contoh ilustratif; rincian metode dan indikator disesuaikan
                  dengan ruang lingkup layanan.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. CONTOH LAPORAN TINDAK LANJUT */}
      <section className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Laporan yang membantu menentukan langkah berikutnya.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Kantor pusat memperoleh konteks ringkas mengenai kondisi
                layanan, temuan yang perlu perhatian dan status tindak lanjut
                sesuai kesepakatan.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-7">
              <div className="p-6 md:p-7 rounded-xl border border-line-2027 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-line-2027">
                  <h3 className="text-[17.5px] font-bold text-ink">
                    Ringkasan tindak lanjut cabang
                  </h3>
                  <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-rose-2027 text-maroon">
                    Contoh ilustratif
                  </span>
                </div>
                <dl className="divide-y divide-line-2027 text-[14.5px]">
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">
                      Prioritas perhatian
                    </dt>
                    <dd className="font-semibold text-ink">
                      Cabang A — waktu tunggu meningkat
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">Temuan</dt>
                    <dd className="text-ink">
                      Penyimpangan pada periode tertentu
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">PIC</dt>
                    <dd className="text-ink">
                      Tim operasional institusi dan Exaque
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 items-center">
                    <dt className="font-semibold text-ink-secondary">Status</dt>
                    <dd>
                      <span className="inline-block px-2.5 py-1 rounded-full text-[12.5px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                        Dalam peninjauan
                      </span>
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1">
                    <dt className="font-semibold text-ink-secondary">
                      Review berikutnya
                    </dt>
                    <dd className="text-ink">
                      Konfirmasi temuan serta perkembangan tindakan
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <StaggerGrid className="lg:col-span-5 space-y-4">
              {[
                {
                  title: "Prioritas",
                  desc: "Cabang atau indikator mana yang membutuhkan perhatian?",
                },
                {
                  title: "Konteks",
                  desc: "Temuan apa yang sudah diketahui dan perlu dikonfirmasi?",
                },
                {
                  title: "Tindak lanjut",
                  desc: "Siapa yang menangani dan bagaimana perkembangannya?",
                },
              ].map((f) => (
                <StaggerItem key={f.title}>
                  <div className="p-5 rounded-xl border border-line-2027 bg-white">
                    <h3 className="text-[17px] font-bold text-ink mb-1">
                      {f.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-secondary leading-[1.6]">
                      {f.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 6. PENGALAMAN NASIONAL (INDOSAT) */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-8">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Pengalaman pada jaringan layanan nasional.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Kesinambungan pelayanan di banyak lokasi membutuhkan sistem yang
                andal serta pengelolaan yang konsisten.
              </p>
            </div>

            <div className="p-6 md:p-8 rounded-xl border border-line-2027 bg-soft-2027 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
              <img
                src={indosatLogo}
                alt="Indosat Ooredoo Hutchison"
                className="h-12 md:h-14 w-auto object-contain shrink-0"
              />
              <div>
                <h3 className="text-[20px] font-bold text-ink mb-2">
                  Mobile Ticket di jaringan gerai Indosat.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.65] mb-3.5">
                  Pelajari pengalaman penerapan antrean ponsel pada jaringan
                  gerai nasional dan pentingnya menjaga kelancaran pelayanan di
                  banyak lokasi.
                </p>
                <Link
                  to="/informasi/studi-kasus"
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-maroon hover:text-wine"
                >
                  Baca studi kasus <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. SLA VS TARGET CABANG */}
      <section className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Komitmen layanan Exaque. Target performa cabang Anda.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Keduanya perlu dibedakan agar tanggung jawab setiap pihak jelas.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  SLA layanan Exaque
                </p>
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Komitmen yang kami kelola.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Ketersediaan platform sesuai arsitektur, respons dukungan,
                  proses eskalasi dan jadwal pelaporan sesuai perjanjian
                  layanan.
                </p>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="h-full p-7 rounded-xl border border-line-2027 bg-white">
                <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                  Indikator operasional cabang
                </p>
                <h3 className="text-[20px] font-bold text-ink mb-2.5">
                  Target yang dipantau bersama.
                </h3>
                <p className="text-[15px] text-ink-secondary leading-[1.68]">
                  Waktu tunggu, durasi layanan dan indikator lain sesuai modul,
                  data, dan target yang disepakati.
                </p>
              </article>
            </StaggerItem>
          </StaggerGrid>

          <div className="p-5 rounded-xl bg-white border-l-4 border-maroon text-[14.5px] text-ink-secondary leading-[1.65]">
            Exaque membantu pengelolaan sistem, analisis dan koordinasi.
            Penempatan staf, kebijakan pelayanan, pengambilan keputusan dan
            pelaksanaan operasional tetap menjadi kewenangan institusi.
          </div>
        </div>
      </section>

      {/* 8. TRANSISI BERTAHAP */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Transisi sesuai kondisi dan anggaran institusi.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Tidak semua sistem atau perangkat harus diganti sekaligus.
                Penilaian awal menjadi dasar pemilihan langkah implementasi.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRANSITION_STEPS.map((step) => (
              <StaggerItem key={step.num}>
                <article className="h-full p-5 rounded-xl border border-line-2027 bg-soft-2027">
                  <span className="inline-block text-[13px] font-extrabold text-maroon mb-2">
                    {step.num}
                  </span>
                  <h3 className="text-[17.5px] font-bold text-ink mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">
                    {step.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. MODEL BIAYA */}
      <section
        id="model-biaya"
        className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-8">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Cakupan jelas. Anggaran lebih mudah direncanakan.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Penawaran memisahkan komponen biaya agar institusi dapat menilai
                kebutuhan setiap fase.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-line-2027 bg-white">
              <table className="w-full text-left border-collapse text-[14.5px]">
                <thead>
                  <tr className="bg-soft-2027 border-b border-line-2027 text-ink">
                    <th className="py-3.5 px-5 font-bold">Komponen</th>
                    <th className="py-3.5 px-5 font-bold">Cakupan</th>
                    <th className="py-3.5 px-5 font-bold">Dasar penawaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-2027">
                  {COST_ROWS.map((r) => (
                    <tr key={r.komponen}>
                      <td className="py-4 px-5 font-semibold text-ink align-top whitespace-nowrap">
                        {r.komponen}
                      </td>
                      <td className="py-4 px-5 text-ink-secondary align-top">
                        {r.cakupan}
                      </td>
                      <td className="py-4 px-5 text-ink-secondary align-top">
                        {r.dasar}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[13px] text-ink-secondary">
              Komponen yang termasuk dan di luar biaya layanan serta estimasi
              implementasi dijelaskan dalam proposal.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 10. KEAMANAN & TATA KELOLA */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Keamanan dan tata kelola sejak awal.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Rancangan solusi dan kebutuhan keamanan disesuaikan dengan
                kebijakan tim TI institusi sebelum implementasi.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECURITY_CARDS.map((card) => (
              <StaggerItem key={card.title}>
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 transition-colors">
                  <h3 className="text-[18.5px] font-bold text-ink mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                    {card.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 11. PILIHAN PRODUK */}
      <section className="py-16 md:py-20 bg-soft-2027 border-y border-line-2027">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[740px] mb-10">
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Pilihan produk untuk sistem yang terkelola.
              </h2>
              <p className="text-[16px] text-ink-secondary leading-[1.68]">
                Cakupan Managed Service mengikuti produk, kebutuhan, dan
                perjanjian layanan.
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
                  Managed Service standar meliputi hosting, pengelolaan aplikasi
                  dan dukungan teknis, dengan perangkat serta modul sesuai
                  cakupan produk.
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
                  Platform manajemen perjalanan pelanggan melalui Managed
                  Service; kebutuhan Business Support dan pelaporan lanjutan
                  disepakati sesuai institusi.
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

      {/* 12. FAQ */}
      <FaqAccordion2027
        id="faq"
        title="Pertanyaan yang sering diajukan"
        items={FAQ_ITEMS}
      />

      {/* 13. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Lihat bagaimana jaringan cabang Anda dapat dikelola.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali platform, cakupan pengelolaan dan contoh hasil layanan
              melalui demonstrasi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("Managed Service")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
