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
import indosatLogo from "../../../assets/v2027/indosat.png";
import indosatHeroImg from "../../../assets/v2027/v17b-studi-kasus-1.webp";
import qrImg from "../../../assets/v2027/v23-studi-kasus-step1.png";
import apTiketImg from "../../../assets/v2027/v19u-flow-menunggu.webp";
import apDilayaniImg from "../../../assets/v2027/v19u-flow-dilayani.webp";
import icoSkKios from "../../../assets/v2027/icons/studi-kasus/pengadaan-dan-pemeliharaan-kios.png";
import icoSkKertas from "../../../assets/v2027/icons/studi-kasus/stok-kertas.png";
import icoSkGangguan from "../../../assets/v2027/icons/studi-kasus/gangguan.png";
import icoSkLokasiBaru from "../../../assets/v2027/icons/studi-kasus/lokasi-baru.png";
import icoSkPemeliharaan from "../../../assets/v2027/icons/studi-kasus/pemeliharaan-aplikasi.png";
import icoSkPenanganan from "../../../assets/v2027/icons/studi-kasus/penanganan-gangguan.png";
import icoSkArah from "../../../assets/v2027/icons/studi-kasus/arah-pengembangan.png";
import icoSkPonsel from "../../../assets/v2027/icons/studi-kasus/mulai-dari-ponsel.png";
import icoSkData from "../../../assets/v2027/icons/studi-kasus/data-layanan-terpusat.png";
import icoSkKeandalan from "../../../assets/v2027/icons/studi-kasus/keandalan.png";

const CHALLENGES = [
  {
    icon: icoSkKios,
    title: "Pengadaan dan pemeliharaan kios",
    desc: "Ratusan perangkat harus dibeli, dikirim, dipasang, dirawat, dan diperbaiki ketika rusak.",
  },
  {
    icon: icoSkKertas,
    title: "Ketersediaan kertas tiket",
    desc: "Setiap gerai harus menjaga stok rol kertas, sementara distribusi ke ratusan lokasi menimbulkan biaya dan pekerjaan rutin.",
  },
  {
    icon: icoSkGangguan,
    title: "Gangguan pada alur pelayanan",
    desc: "Saat kios rusak atau kehabisan kertas, gerai kembali ke antrean manual. Urutan layanan menjadi tidak jelas dan data kunjungan hari itu terputus.",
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

const OPERATIONS_CARDS = [
  {
    icon: icoSkLokasiBaru,
    title: "Penerapan lokasi baru",
    desc: "Mendukung implementasi dan perubahan konfigurasi saat gerai dibuka, ditutup, atau kebutuhan layanan berubah.",
  },
  {
    icon: icoSkPemeliharaan,
    title: "Pemeliharaan aplikasi",
    desc: "Menjaga aplikasi dan integrasi yang diperlukan, termasuk tindak lanjut atas temuan keamanan.",
  },
  {
    icon: icoSkPenanganan,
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

const KEY_LESSONS = [
  {
    icon: icoSkPonsel,
    title: "Mulai dari ponsel pelanggan",
    desc: "Kurangi ketergantungan pada kios fisik untuk pengambilan nomor.",
  },
  {
    icon: icoSkData,
    title: "Data layanan terpusat",
    desc: "Pencatatan kunjungan dan pelayanan yang konsisten mendukung pengelolaan jaringan.",
  },
  {
    icon: icoSkKeandalan,
    title: "Keandalan sistem",
    desc: "Evaluasi keandalan antrean ponsel, pemeliharaan, dan dukungan operasional secara menyeluruh.",
  },
];

export default function InformasiStudiKasus() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="Studi Kasus Mobile Ticket Indosat | Exaque"
        description="Ratusan gerai Indosat sebelumnya bergantung pada kios dan pasokan kertas tiket. Exaque membantu Indosat beralih ke antrean ponsel, yang selama tiga tahun berjalan tanpa insiden aplikasi."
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
                  Tiga tahun{" "}
                  <span className="text-maroon">tanpa insiden aplikasi.</span>
                </h1>
                <p className="text-[16px] md:text-[17px] text-ink-secondary leading-[1.68] mb-7">
                  Ratusan gerai Indosat sebelumnya bergantung pada kios dan
                  pasokan kertas tiket. Exaque membantu Indosat beralih ke
                  antrean ponsel, yang selama tiga tahun berjalan tanpa insiden
                  aplikasi.
                </p>
                <a
                  href="#hasil"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] text-[14.5px] font-semibold bg-maroon hover:bg-wine text-white transition-all hover:-translate-y-0.5"
                >
                  Lihat hasil penerapan <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-white shadow-[0_18px_42px_-24px_rgba(35,10,20,0.22)] aspect-[4/3]">
                  <img
                    src={indosatHeroImg}
                    alt="Pelanggan memindai kode QR di gerai IM3"
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. KONTEKS & TANTANGAN */}
      <section
        id="konteks"
        className="py-16 md:py-22 bg-soft-2027 border-b border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-6">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Konteks dan tantangan
              </p>
              <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-4">
                Ratusan gerai, ratusan perangkat yang harus dikelola.
              </h2>
              <div className="space-y-4 text-[15px] text-ink-secondary leading-[1.72]">
                <p>
                  Indosat melayani pelanggan melalui ratusan gerai, dari pusat
                  perbelanjaan di kota besar hingga kota-kota regional. Jaringan
                  ini mencakup gerai milik operator, waralaba, dan format
                  lainnya.
                </p>
                <p>
                  Sejak 2016, sistem antrean Orchestra diterapkan dan dikelola
                  oleh Exaque, dengan kios fisik sebagai tempat pelanggan
                  mengambil nomor antrean.
                </p>
                <p>
                  Seiring pembukaan dan penutupan gerai serta perbedaan
                  kebutuhan tiap format, Indosat membutuhkan cara pengambilan
                  nomor yang tidak bergantung pada kios fisik, dengan standar
                  layanan yang sama di seluruh jaringan.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="p-6 md:p-7 rounded-xl bg-white border border-line-2027">
                <h3 className="text-[19px] font-extrabold text-ink mb-5">
                  Tantangan operasional yang dihadapi.
                </h3>
                <div className="space-y-5 divide-y divide-line-2027">
                  {CHALLENGES.map((c, idx) => (
                    <div
                      key={c.title}
                      className={`${idx > 0 ? "pt-4" : ""} flex items-start gap-4`}
                    >
                      <img
                        src={c.icon}
                        alt=""
                        aria-hidden="true"
                        width={44}
                        height={44}
                        loading="lazy"
                        decoding="async"
                        className="w-11 h-11 rounded-xl object-contain shrink-0 mt-0.5"
                      />
                      <div>
                        <h4 className="text-[16px] font-bold text-ink mb-1">
                          {c.title}
                        </h4>
                        <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                          {c.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SOLUSI */}
      <section id="penerapan" className="py-16 md:py-22">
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
                Pada 2023, Exaque mengimplementasikan <em>Mobile Ticket</em>{" "}
                berbasis <em>web</em>, terhubung dengan Orchestra sebagai sistem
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

      {/* 4. PENGELOLAAN BERKELANJUTAN */}
      <section
        id="pengelolaan"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <Reveal>
            <div className="max-w-[760px] mb-10">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Pengelolaan berkelanjutan
              </p>
              <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3">
                Sistem tetap dikelola setelah penerapan.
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
                <article className="h-full p-6 rounded-xl border border-line-2027 bg-white hover:border-maroon/40 hover:shadow-md transition-all">
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 rounded-xl object-contain mb-4 block"
                  />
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

          <div className="p-5 md:p-6 rounded-xl bg-white border border-line-2027 flex items-start gap-4">
            <img
              src={icoSkArah}
              alt=""
              aria-hidden="true"
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
              className="w-11 h-11 rounded-xl object-contain shrink-0 mt-0.5"
            />
            <div>
              <strong className="block text-[15.5px] font-bold text-ink mb-1.5">
                Arah pengembangan dukungan
              </strong>
              <p className="text-[14.5px] text-ink-secondary leading-[1.65]">
                Materi November 2026 menyebut rencana untuk berkembang dari
                penanganan insiden dan pemeliharaan menuju pengelolaan yang
                lebih proaktif melalui pemantauan, deteksi dini, dan analisis
                operasional. Ini merupakan rencana, bukan klaim bahwa seluruh
                kemampuan tersebut sudah berjalan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HASIL PENERAPAN + KESAKSIAN PELANGGAN */}
      <section id="hasil" className="py-16 md:py-22 scroll-mt-24">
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
            <p className="text-[13px] text-ink-secondary mb-12">
              Sumber: materi pendukung studi kasus Exaque, November 2026, dan
              catatan angka studi kasus Exaque tanggal 19 November 2026. Nol
              insiden mengacu pada aplikasi <em>Mobile Ticket</em>; gangguan
              terkait jaringan atau infrastruktur operator tetap pernah terjadi.
            </p>

            {/* Kesaksian Pelanggan */}
            <div id="kesaksian">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Perspektif pelanggan
              </p>
              <h3 className="text-[24px] md:text-[28px] font-extrabold tracking-[-0.025em] text-ink mb-6">
                Kesaksian pelanggan.
              </h3>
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
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. PELAJARAN */}
      <section
        id="pelajaran"
        className="py-16 md:py-22 bg-soft-2027 border-y border-line-2027"
      >
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-maroon mb-2">
                Pelajaran bagi bank dan multifinance
              </p>
              <h2 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-ink mb-3.5">
                Digitalisasi tidak selalu berarti menambah perangkat fisik.
              </h2>
              <p className="text-[15.5px] text-ink-secondary leading-[1.68]">
                Bank dan perusahaan pembiayaan yang memiliki banyak cabang dapat
                menghadapi tantangan serupa: ketergantungan pada perangkat
                fisik, kebutuhan akan data layanan yang konsisten, dan
                keberlangsungan operasional.
              </p>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 space-y-4">
              {KEY_LESSONS.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="p-5 rounded-xl border border-line-2027 bg-white flex items-start gap-4 hover:border-maroon/40 transition-colors">
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-11 rounded-xl object-contain shrink-0 mt-0.5"
                    />
                    <div>
                      <h3 className="text-[17.5px] font-bold text-ink mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] text-ink-secondary leading-[1.62]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 7. PANDUAN TERKAIT */}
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
                  Kenali cara menilai keandalan sistem antrean ponsel sebelum
                  menerapkannya pada jaringan cabang Anda.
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

      {/* 8. CTA */}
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
