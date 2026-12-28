import React from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../../../components/common/SEOMeta";
import { useDemoModal } from "../../../components/v2027/DemoModalContext";
import { HeroReveal, Reveal } from "../../../components/v2027/Motion2027";

const FAQ_GROUPS = [
  {
    id: "ap",
    label: "AntrePintar®",
    items: [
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
    ],
  },
  {
    id: "ent",
    label: "Exaque Enterprise",
    items: [
      {
        q: "Apakah Exaque Enterprise bisa dibeli secara putus?",
        a: "Tidak. Saat ini Exaque Enterprise hanya tersedia melalui skema Managed Service.",
      },
      {
        q: "Apa perbedaan Exaque Enterprise dan AntrePintar®?",
        a: "AntrePintar® berfokus pada manajemen antrean yang praktis, termasuk laporan standar. Exaque Enterprise dirancang untuk manajemen perjalanan pelanggan yang lebih kompleks dan analisis kinerja jaringan cabang.",
      },
      {
        q: "Apakah dapat digunakan pada banyak cabang?",
        a: "Exaque Enterprise dirancang untuk kebutuhan jaringan cabang; cakupan dan konfigurasi disesuaikan dengan institusi.",
      },
    ],
  },
  {
    id: "sol",
    label: "Manajemen Antrean & Perjalanan Pelanggan",
    items: [
      {
        q: "Apa perbedaan manajemen antrean dan manajemen perjalanan pelanggan?",
        a: "Manajemen antrean mengatur giliran dan pemanggilan. Manajemen perjalanan pelanggan mencakup tahapan sebelum, saat, dan setelah pelayanan serta pengukuran kinerja.",
      },
      {
        q: "Apakah sistem lama harus diganti seluruhnya?",
        a: "Belum tentu. Perangkat dan lingkungan yang ada perlu ditinjau untuk menentukan kompatibilitas dan kebutuhan pembaruan.",
      },
      {
        q: "Apakah antrean ponsel menggantikan tiket cetak?",
        a: "Tidak harus. Kedua cara dapat digunakan sesuai kebutuhan dan konfigurasi.",
      },
    ],
  },
  {
    id: "ms",
    label: "Managed Service",
    items: [
      {
        q: "Apa saja yang dikelola Exaque?",
        a: "Hosting, pengelolaan aplikasi, dan dukungan teknis sesuai produk, konfigurasi, serta perjanjian layanan.",
      },
      {
        q: "Bagaimana komitmen dukungan dan keamanan?",
        a: "Lingkup dukungan, layanan, tata kelola akses, penempatan data dan SLA disepakati dalam kontrak berdasarkan kebutuhan institusi.",
      },
      {
        q: "Apakah Managed Service dapat berkembang mengikuti cabang?",
        a: "Konfigurasi dan kapasitas dapat direncanakan sesuai skala jaringan serta kebutuhan layanan.",
      },
    ],
  },
];

export default function InformasiFaq() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="bg-white text-ink font-jakarta">
      <SEOMeta
        title="FAQ | Exaque"
        description="Temukan jawaban berdasarkan produk dan solusi Exaque: AntrePintar®, Exaque Enterprise, Manajemen Antrean, Manajemen Perjalanan Pelanggan, dan Managed Service."
        url="https://exaque.com/informasi/faq"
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
              <span className="text-ink font-semibold">FAQ</span>
            </nav>

            <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
              Pertanyaan yang sering diajukan
            </h1>
            <p className="text-[16px] md:text-[17.5px] text-ink-secondary leading-[1.68] mb-7 max-w-[680px]">
              Temukan jawaban berdasarkan produk dan solusi.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {FAQ_GROUPS.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="px-4 py-2 rounded-full text-[13.5px] font-semibold bg-white border border-line-2027 text-ink hover:border-maroon hover:text-maroon transition-colors"
                >
                  {group.label}
                </a>
              ))}
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* 2. FAQ GROUPS */}
      <section className="py-16 md:py-22">
        <div className="max-w-[860px] mx-auto px-5 md:px-6 space-y-14">
          {FAQ_GROUPS.map((group) => (
            <Reveal key={group.id}>
              <div id={group.id} className="scroll-mt-24">
                <h2 className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.02em] text-ink mb-5">
                  {group.label}
                </h2>
                <div className="divide-y divide-line-2027 border-y border-line-2027">
                  {group.items.map((item) => (
                    <details key={item.q} className="group py-5">
                      <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-[16px] font-bold text-ink hover:text-maroon transition-colors">
                        <span>{item.q}</span>
                        <span
                    aria-hidden="true"
                    className="shrink-0 w-6 h-6 rounded-full border border-line-2027 grid place-items-center text-maroon text-[16px] leading-none transition-transform duration-200 group-open:rotate-45 group-open:bg-rose-2027"
                  >
                    +
                  </span>
                      </summary>
                      <p className="mt-3 text-[15px] text-ink-secondary leading-[1.68]">
                        {item.a}
                      </p>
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
              Lihat langsung bagaimana solusi Exaque bekerja.
            </h2>
            <p className="text-[15.5px] text-white/80 leading-[1.6]">
              Kenali produk dan cara penerapannya di lingkungan pelayanan Anda.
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
