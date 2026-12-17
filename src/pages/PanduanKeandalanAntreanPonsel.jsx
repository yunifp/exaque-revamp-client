import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SEOMeta from "../components/common/SEOMeta";
import heroMobileTicketImg from "../assets/hero-panduan-antrean-ponsel.webp";
import videoThumbImg from "../assets/panduan-antrean-ponsel-video-thumb.jpg";
import ctaTeamImg from "../assets/panduan-antrean-ponsel-cta.webp";

const TOC_ITEMS = [
  { id: "ilustrasi-alur", label: "Ilustrasi alur pelanggan" },
  { id: "uji-1", label: "Status antrean" },
  { id: "uji-2", label: "Pemanggilan" },
  { id: "uji-3", label: "Gangguan koneksi" },
  { id: "uji-4", label: "Alur petugas" },
  { id: "uji-5", label: "Dukungan operasional" },
  { id: "evaluasi", label: "Catat hasil evaluasi" },
];

const EVALUATION_AREAS = [
  {
    id: "uji-1",
    number: "1.",
    title: "Status antrean sesuai kondisi pelayanan",
    intro:
      "Pelanggan perlu mengetahui perkembangan antreannya. Informasi yang tertinggal dapat membuat pelanggan tetap menunggu ketika gilirannya sudah dipanggil.",
    tests: [
      "Ambil nomor melalui ponsel, lalu lakukan pemanggilan dari aplikasi petugas.",
      "Bandingkan nomor, status, dan konter tujuan pada kedua sisi.",
      "Periksa apakah pembaruan berjalan otomatis dan apakah gangguan koneksi terlihat jelas.",
    ],
    warning:
      "Pelanggan harus berulang kali menyegarkan halaman atau tidak dapat mengetahui apakah informasi yang dilihat masih berlaku.",
  },
  {
    id: "uji-2",
    number: "2.",
    title: "Pemanggilan tersampaikan dengan jelas",
    intro:
      "Tombol panggil perlu diikuti informasi yang membantu pelanggan mengetahui gilirannya dan ke mana ia harus menuju.",
    tests: [
      "Uji pemanggilan, panggil ulang, dan penanganan pelanggan yang belum hadir.",
      "Periksa kesesuaian informasi pada ponsel, layar, atau kanal pemanggilan yang digunakan.",
      "Uji saat halaman berada di latar belakang dan layar ponsel terkunci; catat batasan serta alternatif pemberitahuannya.",
    ],
    warning:
      "Notifikasi dijanjikan tanpa penjelasan tentang izin, perangkat, browser, dan kondisi yang diperlukan.",
  },
  {
    id: "uji-3",
    number: "3.",
    title: "Alur dapat dipulihkan setelah gangguan koneksi",
    intro:
      "Koneksi dapat terganggu. Evaluasi perlu mencakup kejelasan status, konsistensi data, dan prosedur agar pelayanan dapat dilanjutkan.",
    tests: [
      "Putuskan koneksi ponsel pelanggan, lalu sambungkan kembali.",
      "Simulasikan gangguan koneksi perangkat petugas di lingkungan pengujian.",
      "Periksa apakah tiket tetap dikenali, status kembali sesuai, dan tidak terjadi pencatatan ganda.",
    ],
    warning:
      "Tampilan tetap seolah normal saat koneksi terputus, tiket terduplikasi, atau petugas tidak memiliki prosedur pelayanan sementara.",
  },
  {
    id: "uji-4",
    number: "4.",
    title: "Petugas dapat menangani pengecualian",
    intro:
      "Pelanggan bisa terlambat, salah memilih layanan, atau tidak dapat menggunakan ponselnya. Alur pelayanan perlu mengakomodasi kondisi tersebut.",
    tests: [
      "Jalankan skenario pelanggan tidak hadir, datang kembali, dan perlu dialihkan ke layanan lain.",
      "Periksa apakah petugas dapat mengetahui status terakhir dan langkah yang harus dilakukan.",
      "Tinjau alternatif bagi pelanggan yang tidak memiliki ponsel atau membutuhkan bantuan.",
    ],
    warning:
      "Petugas harus membuat catatan terpisah atau jalan pintas yang menyebabkan status sistem berbeda dari kondisi pelayanan.",
  },
  {
    id: "uji-5",
    number: "5.",
    title: "Dukungan operasional memiliki tanggung jawab yang jelas",
    intro:
      "Setelah implementasi, organisasi membutuhkan jalur penanganan masalah yang dapat digunakan oleh tim cabang maupun kantor pusat.",
    tests: [
      "Minta penjelasan cakupan dan jam dukungan, target respons, serta jalur eskalasi.",
      "Periksa catatan kejadian yang tersedia untuk menelusuri masalah.",
      "Tinjau bagaimana masalah berulang dievaluasi dan tindakan perbaikannya ditindaklanjuti.",
    ],
    warning:
      "Dukungan hanya dijelaskan sebagai “hubungi kami jika ada masalah”, tanpa proses dan penanggung jawab yang jelas.",
  },
];

const STATUS_CARDS = [
  {
    key: "pass",
    title: "Terbukti berjalan",
    description: "Hasil memenuhi kriteria pada kondisi yang diuji.",
    borderColor: "border-t-emerald-500",
    dotColor: "bg-emerald-500",
  },
  {
    key: "conditional",
    title: "Berjalan dengan syarat",
    description: "Ada ketergantungan atau batasan yang perlu dipenuhi.",
    borderColor: "border-t-amber-500",
    dotColor: "bg-amber-500",
  },
  {
    key: "unknown",
    title: "Belum terbukti",
    description: "Hasil belum memenuhi kriteria atau belum diuji.",
    borderColor: "border-t-accent",
    dotColor: "bg-accent",
  },
];

function PanduanKeandalanAntreanPonsel() {
  const [activeId, setActiveId] = useState("ilustrasi-alur");
  const [tocOpen, setTocOpen] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Sync TOC open state on mobile vs desktop
  useEffect(() => {
    const syncToc = () => {
      if (window.innerWidth < 768) {
        setTocOpen(false);
      } else {
        setTocOpen(true);
      }
    };
    syncToc();
    window.addEventListener("resize", syncToc);
    return () => window.removeEventListener("resize", syncToc);
  }, []);

  // Scroll-spy for TOC active highlight
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const sectionIds = TOC_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-100px 0px -55% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleTocClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const offset = window.innerWidth < 768 ? 84 : 100;
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      setActiveId(id);
      if (window.innerWidth < 768) {
        setTocOpen(false);
      }
    }
  };

  const pageUrl = "https://exaque.com/panduan-keandalan-antrean-ponsel";
  const ogImageUrl = "https://exaque.com/og-panduan-antrean-ponsel.jpg";

  const structuredSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Antrean Sudah di Ponsel. Apakah Pelayanannya Bisa Diandalkan?",
      alternativeHeadline: "5 Cara Menguji Keandalan Antrean Ponsel",
      description:
        "Evaluasi keandalan antrean ponsel melalui lima pengujian: status, pemanggilan, koneksi, alur petugas, dan dukungan operasional.",
      image: [ogImageUrl],
      inLanguage: "id-ID",
      datePublished: "2026-12-17",
      dateModified: "2026-12-17",
      author: {
        "@type": "Organization",
        name: "PT Exaque Mandiri Makmur",
        url: "https://exaque.com",
      },
      publisher: {
        "@type": "Organization",
        name: "PT Exaque Mandiri Makmur",
        url: "https://exaque.com",
        logo: {
          "@type": "ImageObject",
          url: "https://exaque.com/logo.png",
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "5 Cara Menguji Keandalan Antrean Ponsel (Mobile Ticket)",
      description:
        "Lima area evaluasi untuk menilai keandalan sistem antrean ponsel sebelum diterapkan di cabang.",
      image: ogImageUrl,
      inLanguage: "id-ID",
      step: EVALUATION_AREAS.map((area, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: area.title,
        text: `${area.intro} ${area.tests.join(" ")}`,
        url: `${pageUrl}#${area.id}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: "https://exaque.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Panduan Keandalan Antrean Ponsel",
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: "Solusi Kemudahan Perjalanan Pelanggan di Cabang — Exaque",
      description:
        "Ilustrasi pengalaman pelanggan saat menggunakan antrean ponsel (mobile ticket), dari mengambil nomor hingga kembali untuk dilayani.",
      thumbnailUrl: [
        "https://img.youtube.com/vi/XJt0elOdlis/maxresdefault.jpg",
        ogImageUrl,
      ],
      uploadDate: "2026-12-17T00:00:00+07:00",
      embedUrl: "https://www.youtube-nocookie.com/embed/XJt0elOdlis",
      contentUrl: "https://www.youtube.com/watch?v=XJt0elOdlis",
      publisher: {
        "@type": "Organization",
        name: "PT Exaque Mandiri Makmur",
        url: "https://exaque.com",
      },
    },
  ];

  return (
    <div className="bg-white text-[#364152] min-h-screen antialiased">
      <SEOMeta
        title="5 Cara Menguji Keandalan Antrean Ponsel | Exaque"
        description="Evaluasi keandalan antrean ponsel melalui lima pengujian: status, pemanggilan, koneksi, alur petugas, dan dukungan operasional. Baca panduan Exaque."
        url={pageUrl}
        type="article"
        image={ogImageUrl}
        exactTitle={true}
        schemas={structuredSchemas}
      />

      {/* Hero Section */}
      <section
        aria-labelledby="hero-title"
        className="relative min-h-[430px] md:min-h-[600px] flex items-center justify-center rounded-b-2xl overflow-hidden text-white bg-[#383636] bg-cover bg-[62%_center] md:bg-center print:min-h-0 print:bg-white print:text-[#111]"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.60), rgba(0, 0, 0, 0.60)), url(${heroMobileTicketImg})`,
        }}
      >
        <div className="w-full max-w-[1536px] mx-auto px-5 md:px-6 text-center pt-[94px] pb-[54px] md:pt-[100px] md:pb-20 print:py-4">
          <h1
            id="hero-title"
            className="text-[30px] md:text-[36px] xl:text-[44px] font-bold leading-[1.22] md:leading-[1.25] tracking-[-0.3px] max-w-[1100px] mx-auto mb-5 md:mb-6"
          >
            Antrean sudah di ponsel.
            <br className="hidden md:inline" /> Apakah pelayanannya bisa
            diandalkan?
          </h1>
          <p className="text-[17px] md:text-[20px] leading-[1.5] max-w-[970px] mx-auto mb-4 md:mb-[18px] text-white/95">
            Nomor antrean digital baru langkah awal. Uji apakah informasi
            pelanggan, pemanggilan petugas, dan kondisi pelayanan berjalan
            selaras.
          </p>
          <p className="text-[14px] md:text-[15px] leading-[1.5] text-gray-100 m-0">
            5 area evaluasi untuk tim operasional, CX, dan IT
          </p>
        </div>
      </section>

      {/* Main Content + Sticky TOC Layout */}
      <div className="w-full max-w-[1280px] mx-auto px-5 md:px-6 pt-[26px] pb-9 md:pt-12 md:pb-[58px] block md:grid md:grid-cols-[minmax(185px,0.85fr)_minmax(0,2.65fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] items-start md:gap-8 xl:gap-12">
        {/* Table of Contents */}
        <nav
          aria-label="Daftar Isi"
          className="mb-[30px] md:mb-0 md:sticky md:top-[100px] bg-[#f9fafb] border border-[#f3f4f6] rounded-xl md:rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.055)] px-[18px] py-4 md:p-5 xl:p-6 print:hidden"
        >
          <button
            type="button"
            onClick={() => setTocOpen((prev) => !prev)}
            aria-expanded={tocOpen}
            className="w-full flex items-center justify-between gap-3 text-left text-[17px] md:text-[18px] font-bold text-[#101828] leading-[1.4] md:pb-2.5 md:border-b md:border-[#d1d5db] md:mb-3.5 md:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#d583a4] focus-visible:ring-offset-4 rounded"
          >
            <span>Daftar Isi</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={`md:hidden transition-transform duration-150 ${
                tocOpen ? "rotate-180" : ""
              }`}
            >
              <path d="m4 6 4 4 4-4" />
            </svg>
          </button>

          <div
            className={`${
              tocOpen
                ? "grid border-t border-[#e5e7eb] mt-3 pt-3.5 md:border-t-0 md:mt-0 md:pt-0"
                : "hidden md:grid"
            } gap-3`}
          >
            {TOC_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleTocClick(e, item.id)}
                  className={`text-[14px] leading-[1.4] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#d583a4] focus-visible:ring-offset-4 rounded ${
                    isActive
                      ? "text-accent font-semibold"
                      : "text-[#4b5563] hover:text-accent"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Article Column */}
        <article id="panduan" className="min-w-0">
          {/* Pendahuluan */}
          <section id="pendahuluan" className="mb-[34px] md:mb-12 scroll-mt-[84px] md:scroll-mt-[100px]">
            <h2 className="text-[25px] md:text-[30px] leading-[1.25] md:leading-[1.2] font-bold tracking-[-0.2px] text-[#101828] mb-4 md:mb-[22px]">
              Cara Mengevaluasi Keandalan Antrean Ponsel
            </h2>
            <p className="text-[16px] leading-[1.625] mb-4">
              Pelanggan telah mengambil nomor melalui ponsel. Petugas melakukan
              pemanggilan. Namun, apakah pelanggan mengetahui bahwa gilirannya
              telah tiba—dan ke konter mana ia harus menuju?
            </p>
            <p className="text-[16px] leading-[1.625] mb-4">
              Skenario sederhana ini perlu masuk dalam evaluasi sistem antrean
              ponsel atau <em>mobile ticket</em>. Sebelum memilih solusi,
              mintalah demonstrasi yang mengikuti kondisi pelayanan cabang Anda,
              termasuk ketika alur tidak berjalan sesuai rencana.
            </p>
            <blockquote className="mt-6 px-[18px] py-4 md:px-6 md:py-[21px] border-l-4 border-accent bg-[#f9fafb] rounded-[10px] text-[#101828] font-semibold text-[16px] md:text-[17px] leading-[1.55]">
              Keandalan perlu dibuktikan dari saat nomor diambil hingga
              pelanggan mulai dilayani.
            </blockquote>
          </section>

          {/* Video Ilustrasi Alur */}
          <section
            id="ilustrasi-alur"
            aria-labelledby="video-heading"
            className="mb-[34px] md:mb-12 scroll-mt-[84px] md:scroll-mt-[100px]"
          >
            <h2
              id="video-heading"
              className="text-[25px] md:text-[30px] leading-[1.25] md:leading-[1.2] font-bold tracking-[-0.2px] text-[#101828] mb-4 md:mb-[22px]"
            >
              Dari mengambil nomor hingga kembali untuk dilayani
            </h2>

            <figure className="mb-[19px]">
              <div className="relative w-full aspect-video bg-[#171717] overflow-hidden rounded-[10px] md:rounded-[14px] shadow-[0_3px_13px_rgba(17,24,39,0.1)] print:shadow-none">
                {isVideoPlaying ? (
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/XJt0elOdlis?autoplay=1&rel=0&playsinline=1"
                    title="Solusi kemudahan perjalanan pelanggan di cabang — Exaque"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsVideoPlaying(true)}
                    aria-label="Putar video Solusi kemudahan perjalanan pelanggan di cabang"
                    className="group relative block w-full h-full p-0 border-0 bg-[#161616] text-white cursor-pointer focus-visible:outline-[3px] focus-visible:outline-white focus-visible:-outline-offset-[7px]"
                  >
                    <img
                      src={videoThumbImg}
                      width={1280}
                      height={720}
                      alt="Thumbnail video Exaque: Seamless Customer Journey"
                      className="w-full h-full object-cover block"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-black/[0.03] to-black/[0.16] pointer-events-none"
                    />
                    <span
                      aria-hidden="true"
                      className="grid place-items-center absolute z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent group-hover:bg-accent-hover text-white w-[63px] h-[48px] md:w-[76px] md:h-[55px] rounded-[13px] md:rounded-2xl shadow-[0_5px_24px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:scale-[1.06] print:hidden"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="30"
                        height="30"
                        fill="currentColor"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                )}
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[12px] md:text-[13px] leading-[1.5] text-[#4b5563] pt-2.5">
                <span>
                  Solusi kemudahan perjalanan pelanggan di cabang · Exaque
                </span>
                <a
                  href="https://www.youtube.com/watch?v=XJt0elOdlis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-semibold hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#d583a4] focus-visible:ring-offset-4 rounded"
                >
                  Tonton di YouTube ↗
                </a>
              </figcaption>
            </figure>

            <p className="text-[16px] leading-[1.625] mb-4">
              Video ini merupakan ilustrasi pengalaman pelanggan saat
              menggunakan antrean ponsel, dari mengambil nomor hingga kembali
              untuk dilayani.
            </p>
            <div className="px-4 py-[15px] md:px-5 md:py-4 rounded-[10px] bg-[#f9fafb] border-l-4 border-accent text-[15px] leading-[1.6] text-[#364152]">
              <strong className="text-[#101828]">
                Ilustrasi, bukan hasil pengujian.
              </strong>{" "}
              Kelima area di bawah tetap perlu diperiksa secara terpisah dalam
              demonstrasi dan kondisi cabang Anda.
            </div>
          </section>

          {/* 5 Area Pengujian */}
          {EVALUATION_AREAS.map((area) => (
            <section
              key={area.id}
              id={area.id}
              className="mb-[34px] md:mb-12 scroll-mt-[84px] md:scroll-mt-[100px] break-inside-avoid"
            >
              <h2 className="text-[25px] md:text-[30px] leading-[1.25] md:leading-[1.2] font-bold tracking-[-0.2px] text-[#101828] mb-4 md:mb-[22px]">
                <span className="text-accent">{area.number}</span> {area.title}
              </h2>
              <p className="text-[16px] leading-[1.625] mb-4">{area.intro}</p>

              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-3.5 lg:gap-5 mt-5 items-stretch">
                {/* Yang perlu diuji */}
                <div className="border border-[#e5e7eb] rounded-xl md:rounded-2xl px-[18px] py-[19px] md:px-[23px] md:py-6 shadow-[0_1px_3px_rgba(0,0,0,0.047)] min-w-0 bg-white">
                  <h3 className="flex items-center gap-2.5 text-[16px] md:text-[17px] leading-[1.35] font-bold text-[#101828] mb-3.5">
                    <span
                      aria-hidden="true"
                      className="grid place-items-center w-[30px] h-[30px] shrink-0 rounded-[9px] text-accent bg-[#fce7ef] text-[18px] font-semibold"
                    >
                      ✓
                    </span>
                    <span>Yang perlu Anda uji atau tanyakan</span>
                  </h3>
                  <ul className="list-none m-0 p-0 grid gap-[13px] text-[15px] leading-[1.6]">
                    {area.tests.map((item, idx) => (
                      <li key={idx} className="relative pl-[23px]">
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[1px] text-accent font-semibold"
                        >
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Perlu dicermati */}
                <aside className="bg-[#fff5f6] border border-[#f8d6df] rounded-xl md:rounded-2xl px-[18px] py-[19px] md:px-[23px] md:py-6 min-w-0">
                  <h3 className="flex items-center gap-2.5 text-[16px] md:text-[17px] leading-[1.35] font-bold text-[#101828] mb-3.5">
                    <span
                      aria-hidden="true"
                      className="grid place-items-center w-[30px] h-[30px] shrink-0 rounded-full text-[15px] font-semibold border border-[#f4c1ce] text-accent bg-white"
                    >
                      !
                    </span>
                    <span>Perlu dicermati</span>
                  </h3>
                  <p className="text-[15px] leading-[1.6] m-0 text-[#364152]">
                    {area.warning}
                  </p>
                </aside>
              </div>
            </section>
          ))}

          {/* Catat Hasil Evaluasi */}
          <section
            id="evaluasi"
            className="mb-0 scroll-mt-[84px] md:scroll-mt-[100px] break-inside-avoid"
          >
            <h2 className="text-[25px] md:text-[30px] leading-[1.25] md:leading-[1.2] font-bold tracking-[-0.2px] text-[#101828] mb-4 md:mb-[22px]">
              Catat hasilnya. Sepakati kriterianya.
            </h2>
            <p className="text-[16px] leading-[1.625] mb-4">
              Gunakan perangkat, browser, jaringan, dan skenario yang mewakili
              kondisi cabang. Sertakan simulasi jam sibuk dengan volume yang
              disepakati. Tentukan batas waktu pembaruan status dan kriteria
              keberhasilan sebelum pengujian.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-4 my-6">
              {STATUS_CARDS.map((card) => (
                <div
                  key={card.key}
                  className={`flex flex-col gap-[5px] lg:gap-2 bg-white border border-[#e5e7eb] border-t-4 ${card.borderColor} rounded-xl p-4 lg:p-5 shadow-[0_2px_6px_rgba(16,24,40,0.045)] text-[14px] leading-[1.55]`}
                >
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block w-[13px] h-[13px] rounded-full ${card.dotColor}`}
                  />
                  <strong className="block text-[16px] leading-[1.35] text-[#101828]">
                    {card.title}
                  </strong>
                  <span>{card.description}</span>
                </div>
              ))}
            </div>

            <p className="text-[16px] leading-[1.625] mb-4">
              Catat bukti, kondisi pengujian, keterbatasan, dan tindak
              lanjutnya. Keberhasilan satu skenario belum membuktikan keandalan
              di seluruh kondisi operasional.
            </p>

            <div className="bg-[#f9fafb] border-l-4 border-[#d1d5db] rounded-lg px-5 py-4 mt-5">
              <p className="text-[14px] text-[#4b5563] leading-[1.6] m-0">
                Panduan ini berfokus pada alur operasional. Evaluasi keamanan,
                privasi, aksesibilitas, dan integrasi perlu dilakukan sesuai
                kebutuhan organisasi.
              </p>
            </div>
          </section>
        </article>
      </div>

      {/* CTA Section */}
      <section
        id="diskusi"
        className="bg-[#dee1e3] pt-[38px] pb-6 md:py-16 print:bg-white print:py-5"
      >
        <div className="w-full max-w-[1536px] sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1280px] 2xl:max-w-[1536px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 lg:gap-[30px] xl:gap-12">
          <div className="w-full md:w-[65%] max-w-[870px] min-w-0">
            <p className="text-[16px] md:text-[18px] text-[#4b5563] mb-3 md:mb-[18px]">
              Pendekatan Exaque
            </p>
            <h2 className="text-[32px] md:text-[36px] xl:text-[48px] leading-[1.25] font-bold text-[#1f2937] mb-4 md:mb-5 max-w-[800px] tracking-[-0.5px]">
              Mulai dari kondisi cabang Anda.
            </h2>
            <p className="text-[16px] leading-[1.625] max-w-[740px] mb-[15px] text-[#364152]">
              Bagi Exaque, evaluasi antrean ponsel perlu mencakup pengalaman
              pelanggan, kemudahan kerja petugas, dan dukungan operasional.
              Ketiganya menjadi dasar untuk membahas solusi yang sesuai dengan
              kebutuhan pelayanan.
            </p>
            <p className="text-[16px] leading-[1.625] max-w-[740px] mb-[15px] text-[#364152]">
              Ceritakan alur pelayanan dan kendala yang ingin Anda atasi.
              Diskusikan kebutuhan sistem manajemen antrean dan customer journey
              management bersama tim Exaque.
            </p>
            <Link
              to="/kontak"
              className="inline-flex justify-center items-center bg-accent hover:bg-accent-hover text-white px-5 md:px-[30px] py-3 rounded-2xl shadow-[0_3px_8px_rgba(0,0,0,0.13)] font-semibold leading-[1.4] mt-1.5 mb-[15px] transition-colors duration-150 max-w-full focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#d583a4] focus-visible:ring-offset-4 print:hidden"
            >
              Konsultasi Sekarang
            </Link>
            <p className="text-[14px] m-0 text-[#4b5563]">
              Hubungi tim Exaque melalui halaman kontak atau email{" "}
              <a
                href="mailto:info@exaque.com"
                className="font-medium text-[#1f2937] hover:text-accent underline underline-offset-2"
              >
                info@exaque.com
              </a>
              .
            </p>
          </div>

          <div className="self-center md:self-auto w-[min(100%,290px)] md:flex-[0_1_395px] flex justify-center print:hidden">
            <img
              src={ctaTeamImg}
              width={395}
              height={434}
              alt="Tim Exaque siap membantu mendiskusikan kebutuhan layanan Anda"
              loading="lazy"
              className="block max-w-full h-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default PanduanKeandalanAntreanPonsel;
