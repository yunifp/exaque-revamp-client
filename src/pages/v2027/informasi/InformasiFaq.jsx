import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import { useDemoModal } from "../../../components/v2027/DemoModalContext";
import { HeroReveal, Reveal } from "../../../components/v2027/Motion2027";
import faqHeroImg from "../../../assets/v2027/v17b-faq-1.png";

const FAQ_GROUPS = [
  {
    id: "umum",
    label: "Tentang Exaque",
    items: [
      {
        q: "Apa itu Exaque?",
        a: (
          <>
            Exaque (PT Exaque Mandiri Makmur) adalah perusahaan yang menyediakan
            solusi manajemen antrean, manajemen perjalanan pelanggan, dan{" "}
            <em>Managed Service</em> untuk mendukung operasional pelayanan
            cabang.
          </>
        ),
      },
      {
        q: "Mengapa menggunakan Exaque?",
        a: (
          <>
            Exaque membantu organisasi menghubungkan pelanggan dengan petugas (
            <em>Connected</em>), memahami kinerja pelayanan (<em>Measured</em>),
            dan menjaga kesinambungan sistem melalui pengelolaan serta dukungan
            teknis (<em>Managed</em>). Solusi disesuaikan dengan kebutuhan
            pelayanan perusahaan.
          </>
        ),
      },
      {
        q: "Siapa pendiri Exaque?",
        a: "Exaque didirikan pada tahun 2016 oleh Enrico Simatupang.",
      },
      {
        q: "Apakah Exaque Enterprise bisa dibeli secara putus?",
        a: (
          <>
            Tidak. Saat ini Exaque Enterprise hanya tersedia melalui skema{" "}
            <em>Managed Service</em>.
          </>
        ),
      },
      {
        q: "Apakah AntrePintar® bisa dibeli secara putus?",
        a: (
          <>
            Bisa. Skema <em>default</em> adalah <em>Managed Service</em>; opsi
            beli putus tersedia dengan cakupan sesuai penawaran.
          </>
        ),
      },
      {
        q: "Apa perbedaan manajemen antrean dan manajemen perjalanan pelanggan?",
        a: "Manajemen antrean mengatur giliran dan pemanggilan pelanggan. Manajemen perjalanan pelanggan mencakup tahapan sebelum, saat, dan setelah pelayanan serta pengukuran kinerja. Ruang lingkup manajemen perjalanan pelanggan lebih luas dari manajemen antrean.",
      },
      {
        q: (
          <>
            Apakah <em>printer</em> sudah termasuk paket?
          </>
        ),
        a: (
          <>
            Tidak. <em>Printer</em> dapat diperoleh melalui Exaque atau melalui{" "}
            <em>marketplace</em> secara mandiri dengan spesifikasi yang
            direkomendasikan Exaque.
          </>
        ),
      },
    ],
  },
  {
    id: "ap",
    label: "AntrePintar®",
    items: [
      {
        q: "Apa itu AntrePintar®?",
        a: "AntrePintar® adalah sistem manajemen antrean yang membantu Anda mengatur alur pelanggan, mulai dari pengambilan nomor antrean, pemanggilan, hingga pelayanan di konter. Sistem mendukung tiket virtual maupun tiket kertas serta menyediakan laporan operasional untuk meninjau aktivitas pelayanan.",
      },
      {
        q: "Berapa biayanya?",
        a: "Untuk informasi harga, silakan hubungi tim penjualan kami.",
      },
      {
        q: "Apakah AntrePintar® bisa digunakan untuk banyak cabang?",
        a: "Bisa.",
      },
      {
        q: "Berapa jumlah konter maksimal untuk AntrePintar®?",
        a: "Paket AntrePintar® tersedia dalam 3 pilihan: Kecil (1–4 konter), Medium (5–7 konter), dan Besar (8–10 konter).",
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
            tersebut tidak wajib jika Anda menggunakan sistem antrean virtual
            dengan tiket seluler.
          </>
        ),
      },
      {
        q: (
          <>
            Apakah opsi <em>stand-alone</em> (beli putus) bisa di-
            <em>upgrade</em> ke <em>Managed Service</em>?
          </>
        ),
        a: "Bisa.",
      },
      {
        q: (
          <>
            Apakah AntrePintar® dapat disesuaikan untuk keperluan{" "}
            <em>branding</em>?
          </>
        ),
        a: (
          <>
            AntrePintar® dapat disesuaikan agar selaras dengan pencitraan merek
            (<em>branding</em>) Anda. Antarmuka pengguna pada kios, tampilan
            media, maupun aplikasi seluler dapat diatur dengan menyertakan logo
            dan warna perusahaan, sehingga menghadirkan pengalaman yang
            konsisten dengan identitas merek bagi pelanggan.
          </>
        ),
      },
      {
        q: "Bagaimana AntrePintar® berintegrasi dengan sistem yang sudah ada?",
        a: "Saat ini AntrePintar® belum mendukung integrasi dengan sistem lain.",
      },
      {
        q: "Bagaimana cara menjadwalkan sesi demo?",
        a: "Hubungi tim penjualan kami untuk menjadwalkan demo.",
      },
    ],
  },
  {
    id: "ent",
    label: "Exaque Enterprise",
    items: [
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
    ],
  },
  {
    id: "antrean",
    label: "Manajemen Antrean",
    items: [
      {
        q: "Apa itu manajemen antrean?",
        a: "Manajemen Antrean adalah cara mengatur alur pelayanan pelanggan sejak kedatangan, pengambilan nomor antrean, menunggu, hingga dipanggil dan dilayani di konter. Data pelayanan yang tercatat dapat digunakan untuk mengevaluasi kondisi antrean secara berkala.",
      },
      {
        q: "Apa manfaat Manajemen Antrean bagi perusahaan dan pelanggan?",
        a: "Bagi pelanggan, urutan pelayanan dan informasi giliran menjadi lebih jelas. Bagi perusahaan, sistem membantu petugas mengatur antrean, mengelola alur pelayanan, serta menyediakan data untuk meninjau kebutuhan operasional.",
      },
      {
        q: "Apakah pelanggan wajib mencetak tiket antrean?",
        a: "Tidak. Pelanggan dapat menggunakan tiket virtual melalui ponsel, misalnya dengan memindai QR, atau tiket kertas melalui perangkat cetak sesuai kebutuhan dan konfigurasi layanan.",
      },
      {
        q: "Bagaimana pelanggan mengetahui giliran mereka?",
        a: "Nomor antrean dan konter tujuan dapat ditampilkan pada layar informasi di ruang tunggu. Panggilan suara otomatis dapat digunakan bersamaan agar informasi giliran lebih mudah diketahui.",
      },
      {
        q: "Apakah Manajemen Antrean dapat membantu mengurangi waktu tunggu?",
        a: "Ya, dengan membantu pengaturan giliran dan menyediakan data untuk evaluasi kapasitas pelayanan. Namun, sistem tidak menjamin waktu tunggu tertentu karena jumlah pelanggan, ketersediaan petugas, dan proses pelayanan juga memengaruhi waktu tunggu.",
      },
      {
        q: "Laporan apa saja yang penting dipantau?",
        a: (
          <>
            Ringkasan Antrean, Pola Layanan per Waktu, dan Aktivitas Pelayanan
            Staf membantu pengelola memahami volume kunjungan, waktu tunggu,
            waktu pelayanan, serta distribusi aktivitas petugas.{" "}
            <Link
              to="/solusi/manajemen-antrean#laporan"
              className="text-maroon font-bold underline underline-offset-2 hover:text-wine"
            >
              Lihat tiga laporan operasional.
            </Link>
          </>
        ),
      },
      {
        q: "Apakah perangkat yang sudah ada dapat digunakan kembali?",
        a: "Bisa, apabila perangkat masih layak digunakan dan kompatibel dengan sistem yang akan diterapkan. Kompatibilitas dan kebutuhan perangkat perlu ditinjau sebelum implementasi.",
      },
      {
        q: "Apa perbedaan Manajemen Antrean dan Manajemen Perjalanan Pelanggan?",
        a: (
          <>
            Manajemen Antrean berfokus pada kedatangan, menunggu, pemanggilan,
            pelayanan di konter, serta laporan operasional. Manajemen Perjalanan
            Pelanggan mencakup tahapan yang lebih luas, termasuk janji temu,
            umpan balik, serta pengukuran kinerja sepanjang perjalanan
            pelanggan.{" "}
            <Link
              to="/solusi/manajemen-perjalanan-pelanggan"
              className="text-maroon font-bold underline underline-offset-2 hover:text-wine"
            >
              Pelajari Manajemen Perjalanan Pelanggan.
            </Link>
          </>
        ),
      },
    ],
  },
  {
    id: "perjalanan",
    label: "Manajemen Perjalanan Pelanggan",
    items: [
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
            <Link
              to="/solusi/manajemen-perjalanan-pelanggan#modul"
              className="text-maroon font-bold underline underline-offset-2 hover:text-wine"
            >
              Lihat daftar modul.
            </Link>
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
            Melalui <em>Branch Performance</em>, perusahaan dapat memantau
            indikator seperti jumlah kunjungan, rata-rata waktu tunggu, waktu
            pelayanan, pencapaian target layanan, serta pola aktivitas petugas.
            Indikator disesuaikan dengan tujuan dan data yang tersedia.{" "}
            <Link
              to="/solusi/manajemen-perjalanan-pelanggan#branch-performance"
              className="text-maroon font-bold underline underline-offset-2 hover:text-wine"
            >
              Pelajari <em>Branch Performance</em>.
            </Link>
          </>
        ),
      },
      {
        q: "Bagaimana mengetahui pengalaman pelanggan setelah pelayanan?",
        a: "Perusahaan dapat mengumpulkan penilaian dan komentar melalui survei umpan balik setelah pelayanan. Hasilnya dapat ditinjau bersama data kunjungan dan waktu tunggu, sesuai konfigurasi, untuk mengidentifikasi peluang perbaikan pelayanan.",
      },
    ],
  },
  {
    id: "ms",
    label: <em>Managed Service</em>,
    items: [
      {
        q: (
          <>
            Apa itu <em>Managed Service</em>?
          </>
        ),
        a: (
          <>
            <em>Managed Service</em> adalah layanan pengelolaan sistem antrean
            oleh Exaque, yang mencakup <em>hosting</em>, pengelolaan dan
            pemeliharaan aplikasi, serta dukungan teknis sesuai perjanjian.
            Perusahaan dapat lebih fokus pada pelayanan pelanggan tanpa harus
            mengelola seluruh sistem sendiri.
          </>
        ),
      },
      {
        q: (
          <>
            Apa manfaat <em>Managed Service</em> bagi perusahaan?
          </>
        ),
        a: "Perusahaan dapat mengurangi beban pengelolaan sistem, merencanakan biaya layanan dengan lebih mudah, dan memperoleh dukungan teknis sesuai kesepakatan.",
      },
      {
        q: "Apakah sistem antrean yang sudah ada harus diganti?",
        a: "Tidak selalu. Exaque akan meninjau kondisi sistem dan perangkat yang digunakan untuk menentukan apakah masih dapat dimanfaatkan atau perlu disesuaikan.",
      },
      {
        q: "Apakah pemantauan dilakukan setiap hari?",
        a: (
          <>
            <p>Layanan standar tersedia setiap hari dengan jam layanan berikut:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Senin–Jumat: pukul 08:00–19:00 WIB.</li>
              <li>Sabtu &amp; Minggu: pukul 10:00–22:00 WIB.</li>
            </ul>
            <p>
              Waktu respons dan penanganan mengikuti kesepakatan tingkat layanan
              (SLA).
            </p>
          </>
        ),
      },
      {
        q: "Apakah perusahaan perlu menyediakan server sendiri?",
        a: (
          <>
            Tidak, apabila <em>hosting</em> Exaque termasuk dalam cakupan
            layanan yang disepakati. Exaque menyediakan dan mengelola server
            untuk kebutuhan sistem antrean perusahaan.
          </>
        ),
      },
      {
        q: (
          <>
            Apakah <em>Managed Service</em> menjamin kinerja pelayanan cabang?
          </>
        ),
        a: "Exaque memberikan komitmen pengelolaan sistem sesuai SLA. Waktu tunggu dan kinerja pelayanan juga dipengaruhi oleh jumlah pelanggan, kapasitas petugas, dan kebijakan operasional perusahaan.",
      },
      {
        q: (
          <>
            Bagaimana biaya <em>Managed Service</em> ditentukan?
          </>
        ),
        a: "Biaya disesuaikan dengan jumlah cabang, periode perjanjian, cakupan layanan dan kebutuhan sistem. Rincian biaya disampaikan melalui penawaran sesuai kebutuhan perusahaan.",
      },
    ],
  },
];

export default function InformasiFaq() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta antialiased">
      <SEOMeta
        title="FAQ | Exaque"
        description="Temukan jawaban atas pertanyaan seputar produk dan solusi Exaque: Tentang Exaque, AntrePintar®, Exaque Enterprise, Manajemen Antrean, Manajemen Perjalanan Pelanggan, dan Managed Service."
        url="https://exaque.com/informasi/faq"
        exactTitle={true}
      />

      {/* 1. HERO */}
      <section className="bg-white border-b border-line-2027 py-14 md:py-20">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6">
          <HeroReveal>
            <nav className="text-[13px] text-ink-secondary mb-6 flex flex-wrap items-center gap-1.5">
              <Link to="/" className="hover:text-maroon transition-colors">
                Beranda
              </Link>
              <span>/</span>
              <span>Sumber Daya</span>
              <span>/</span>
              <span className="text-ink font-semibold">FAQ</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
                  Pertanyaan yang{" "}
                  <span className="text-maroon">sering diajukan</span>
                </h1>
                <p className="text-[16px] md:text-[17.5px] text-ink-secondary leading-[1.68] mb-7">
                  Temukan jawaban atas pertanyaan seputar produk dan solusi
                  Exaque.
                </p>

                <div className="flex flex-wrap gap-2">
                  {FAQ_GROUPS.map((group) => (
                    <a
                      key={group.id}
                      href={`#${group.id}`}
                      className="px-3.5 py-1.5 rounded-full text-[13px] font-semibold bg-soft-2027 border border-line-2027 text-ink hover:border-maroon hover:text-maroon transition-colors"
                    >
                      {group.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-line-2027 bg-soft-2027 shadow-[0_18px_42px_-24px_rgba(35,10,20,0.2)]">
                  <img
                    src={faqHeroImg}
                    alt="Konsultasi antara pelanggan dan petugas mengenai solusi layanan Exaque"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. FAQ GROUPS */}
      <section className="py-16 md:py-22 bg-soft-2027">
        <div className="max-w-[900px] mx-auto px-5 md:px-6 space-y-12">
          {FAQ_GROUPS.map((group) => (
            <Reveal key={group.id}>
              <div
                id={group.id}
                className="scroll-mt-24 p-6 sm:p-8 rounded-xl bg-white border border-line-2027"
              >
                <h2 className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.02em] text-ink mb-5">
                  {group.label}
                </h2>
                <div className="divide-y divide-line-2027 border-t border-line-2027">
                  {group.items.map((item, idx) => (
                    <details key={idx} className="group py-4 sm:py-5">
                      <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[15.5px] sm:text-[16px] font-bold text-ink hover:text-maroon transition-colors">
                        <span>{item.q}</span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 w-6 h-6 rounded-full border border-line-2027 grid place-items-center text-maroon text-[16px] leading-none transition-transform duration-200 group-open:rotate-45 group-open:bg-rose-2027"
                        >
                          +
                        </span>
                      </summary>
                      <div className="mt-3 text-[15px] text-ink-secondary leading-[1.68] space-y-2">
                        {item.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. CTA */}
      <section className="py-14 md:py-16 bg-wine-dark text-white">
        <div className="max-w-[1140px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="text-[26px] md:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.18] mb-2">
              Belum menemukan jawaban yang Anda cari?
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Diskusikan kebutuhan pelayanan cabang Anda bersama tim Exaque,
              atau lihat langsung solusi melalui sesi demo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemoModal("")}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[9px] text-[15px] font-semibold bg-white text-maroon hover:bg-rose-2027 transition-all shrink-0 cursor-pointer"
          >
            Minta Demo <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}
