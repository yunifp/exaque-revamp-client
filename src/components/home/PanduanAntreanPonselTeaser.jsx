import React, { useState } from "react";
import { Link } from "react-router-dom";
import panduanThumb from "../../assets/panduan-antrean-ponsel-video-thumb.jpg";

function PanduanAntreanPonselTeaser() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="panduan-keandalan-antrean-ponsel"
      aria-labelledby="guide-title"
      className="scroll-mt-[88px]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] gap-6 sm:gap-[30px] lg:gap-16 items-center">
        {/* YouTube Video Player (Click-to-Play Facade) */}
        <div className="relative w-full aspect-video overflow-hidden rounded-[18px] bg-[#161616] shadow-[0_9px_22px_rgba(16,24,40,0.14)] max-w-[680px] lg:max-w-none">
          {isPlaying ? (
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
              onClick={() => setIsPlaying(true)}
              aria-label="Putar video YouTube: Solusi kemudahan perjalanan pelanggan di cabang"
              className="group relative block w-full h-full p-0 border-0 bg-[#161616] cursor-pointer focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#d583a4] focus-visible:ring-offset-4"
            >
              <img
                src={panduanThumb}
                width={1280}
                height={720}
                alt="Video Exaque: Solusi kemudahan perjalanan pelanggan di cabang"
                loading="lazy"
                className="w-full h-full object-cover block transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/[0.05] to-black/[0.25] group-hover:bg-black/[0.12] transition-colors duration-200 pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="grid place-items-center absolute z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent group-hover:bg-accent-hover text-white w-[64px] h-[48px] sm:w-[76px] sm:h-[55px] rounded-[14px] sm:rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.42)] transition-all duration-200 group-hover:scale-[1.08]"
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

        {/* Copy & CTA */}
        <div className="max-w-[680px] lg:max-w-none">
          <h2
            id="guide-title"
            className="text-[30px] sm:text-[36px] lg:text-[clamp(32px,3.3vw,52px)] leading-[1.13] tracking-[-0.025em] font-bold text-[#1f2937] mb-3.5 sm:mb-5"
          >
            Panduan Keandalan Antrean Ponsel
          </h2>
          <p className="text-[18px] sm:text-[20px] font-semibold text-[#1f2937] leading-[1.45] mb-[15px]">
            Antrean sudah di ponsel. Apakah pelayanannya bisa diandalkan?
          </p>
          <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#4b5563] mb-[15px]">
            Kenali lima area yang perlu diuji, mulai dari status antrean hingga
            dukungan operasional. Saksikan ilustrasi alur pelanggan dan gunakan
            panduan ini untuk membantu mengevaluasi solusi di cabang Anda.
          </p>
          <Link
            to="/panduan-keandalan-antrean-ponsel"
            className="group inline-flex items-center justify-center gap-3 text-white bg-accent hover:bg-accent-hover rounded-full shadow-[0_7px_18px_rgba(169,2,58,0.21)] hover:shadow-[0_9px_24px_rgba(169,2,58,0.25)] px-6 py-3 sm:px-[26px] sm:py-[13px] text-[14px] sm:text-[15px] font-bold mt-[9px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[#d583a4] focus-visible:ring-offset-4"
          >
            <span>Baca Panduan</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PanduanAntreanPonselTeaser;
